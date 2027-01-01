/* Firebase Auth & Real-Time Cloud Sync for Codev Grid (Firestore nested-array-safe, full state sync) */
(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyBlXhmRckcbwsAc9uX432CEnEbDRc3k7HE",
    authDomain: "table-hub-514616.firebaseapp.com",
    projectId: "table-hub-514616",
    storageBucket: "table-hub-514616.firebasestorage.app",
    messagingSenderId: "592566520210",
    appId: "1:592566520210:web:57bf5c0c38aa05c9b5194b"
  };

  if (typeof firebase === "undefined") {
    console.warn("Firebase SDK not loaded; running Codev Grid in local-only mode.");
    return;
  }

  const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig);
  const auth = app.auth();
  const db = app.firestore();

  try {
    db.settings({ experimentalAutoDetectLongPolling: true, merge: true });
  } catch {}

  auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {
    auth.setPersistence(firebase.auth.Auth.Persistence.SESSION).catch(() => {});
  });

  const tableDocRef = uid => db.collection("users").doc(uid).collection("tablehub").doc("state");

  let currentUser = null;
  let watchUnsub = null;
  let isApplyingRemote = false;
  let pushTimer = null;
  let phoneConfirmation = null;
  let phoneRecaptchaVerifier = null;

  function clearPhoneVerification() {
    phoneConfirmation = null;
    if (phoneRecaptchaVerifier) {
      try { phoneRecaptchaVerifier.clear(); } catch {}
      phoneRecaptchaVerifier = null;
    }
  }

  function getDeviceId() {
    let id = localStorage.getItem("tablehub_device_id");
    if (!id) {
      id = "tdev_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
      localStorage.setItem("tablehub_device_id", id);
    }
    return id;
  }

  function safeParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  // Firestore does NOT support nested arrays (string[][]). Encode rows as [{ c: [...] }] and decode back.
  function encodeSheetsForCloud(list) {
    if (!Array.isArray(list)) return [];
    return list.map(s => {
      const rowsArr = Array.isArray(s?.data) ? s.data : [];
      return {
        id: String(s?.id || ""),
        name: String(s?.name || "Grid 1"),
        starred: Boolean(s?.starred),
        updatedAt: Number(s?.updatedAt || Date.now()),
        cornerLabel: String(s?.cornerLabel || ""),
        colWidths: Array.isArray(s?.colWidths) ? s.colWidths.map(n => Number(n) || 165) : [],
        colHeaders: Array.isArray(s?.colHeaders) ? s.colHeaders.map(x => String(x ?? "")) : [],
        rowHeaders: Array.isArray(s?.rowHeaders) ? s.rowHeaders.map(x => String(x ?? "")) : [],
        formats: s?.formats && typeof s.formats === "object" ? JSON.parse(JSON.stringify(s.formats)) : {},
        rows: rowsArr.map(r => ({ c: Array.isArray(r) ? r.map(v => String(v ?? "")) : [] }))
      };
    });
  }

  function decodeSheetsFromCloud(list) {
    if (!Array.isArray(list)) return [];
    return list.map(s => {
      let data = [];
      if (Array.isArray(s?.data)) {
        data = s.data;
      } else if (Array.isArray(s?.rows)) {
        data = s.rows.map(r => (Array.isArray(r?.c) ? r.c.map(v => String(v ?? "")) : []));
      }
      return {
        id: s?.id,
        name: s?.name || "Grid 1",
        starred: Boolean(s?.starred),
        updatedAt: Number(s?.updatedAt || Date.now()),
        cornerLabel: typeof s?.cornerLabel === "string" ? s.cornerLabel : "",
        colWidths: Array.isArray(s?.colWidths) ? s.colWidths : undefined,
        colHeaders: Array.isArray(s?.colHeaders) ? s.colHeaders : undefined,
        rowHeaders: Array.isArray(s?.rowHeaders) ? s.rowHeaders : undefined,
        formats: s?.formats && typeof s.formats === "object" ? s.formats : {},
        data
      };
    });
  }

  function readLocalState() {
    const sheets = safeParse("tablehub_sheets_v2", []);
    return {
      sheets: Array.isArray(sheets) ? sheets : [],
      activeSheetId: localStorage.getItem("tablehub_active_sheet_v2") || "",
      viewMode: localStorage.getItem("tablehub_view_mode") || "editor",
      theme: localStorage.getItem("table_hub_theme") || "dark",
      lang: localStorage.getItem("table_hub_lang") || "en",
      sidebarCollapsed: localStorage.getItem("tablehub_sidebar_collapsed") === "true",
      sidebarWidth: Number(localStorage.getItem("tablehub_sidebar_width") || 260) || 260,
      updatedAt: Number(localStorage.getItem("tablehub_state_updated_at") || 0),
      deviceId: getDeviceId()
    };
  }

  function mergeSheetsByTimestamp(localSheets, remoteSheets) {
    const byId = new Map();
    remoteSheets.forEach(s => { if (s?.id) byId.set(s.id, s); });
    localSheets.forEach(s => {
      if (!s?.id) return;
      const existing = byId.get(s.id);
      if (!existing || Number(s.updatedAt || 0) > Number(existing.updatedAt || 0)) {
        byId.set(s.id, s);
      }
    });
    return Array.from(byId.values()).sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0));
  }

  function applyRemoteState(remote, forceApply = false) {
    if (!remote || typeof remote !== "object") return false;
    const remoteTs = Number(remote.updatedAt || 0);
    const localTs = Number(localStorage.getItem("tablehub_state_updated_at") || 0);
    const lastRemoteTs = Number(localStorage.getItem("tablehub_last_remote_ts") || 0);
    const fromOther = Boolean(remote.deviceId && remote.deviceId !== getDeviceId());

    if (!forceApply) {
      if (!remoteTs) return false;
      const newerTs = remoteTs > localTs;
      const newFromOther = fromOther && remoteTs !== lastRemoteTs && remoteTs >= localTs;
      if (!newerTs && !newFromOther) return false;
    }

    isApplyingRemote = true;
    try {
      const nextTs = Math.max(localTs, remoteTs || Date.now());
      localStorage.setItem("tablehub_last_remote_ts", String(remoteTs || nextTs));
      localStorage.setItem("tablehub_state_updated_at", String(nextTs));

      const remoteSheetsRaw = Array.isArray(remote.sheets) ? decodeSheetsFromCloud(remote.sheets) : [];
      localStorage.setItem("tablehub_sheets_v2", JSON.stringify(remoteSheetsRaw));

      if (remote.activeSheetId !== undefined) {
        if (remote.activeSheetId) localStorage.setItem("tablehub_active_sheet_v2", String(remote.activeSheetId));
        else localStorage.removeItem("tablehub_active_sheet_v2");
      }
      if (remote.viewMode) localStorage.setItem("tablehub_view_mode", String(remote.viewMode));
      if (remote.theme) localStorage.setItem("table_hub_theme", String(remote.theme));
      if (remote.lang) localStorage.setItem("table_hub_lang", String(remote.lang));
      if (typeof remote.sidebarCollapsed === "boolean") {
        localStorage.setItem("tablehub_sidebar_collapsed", String(remote.sidebarCollapsed));
      }
      if (Number.isFinite(Number(remote.sidebarWidth)) && Number(remote.sidebarWidth) >= 248) {
        localStorage.setItem("tablehub_sidebar_width", String(Number(remote.sidebarWidth)));
      }
      window.dispatchEvent(new CustomEvent("tablehub:cloud-updated", { detail: remote }));
      return true;
    } finally {
      isApplyingRemote = false;
    }
  }

  async function pushStateNow() {
    if (!currentUser || isApplyingRemote) return;
    const now = Date.now();
    localStorage.setItem("tablehub_state_updated_at", String(now));
    const local = readLocalState();
    const payload = {
      sheets: encodeSheetsForCloud(local.sheets),
      activeSheetId: local.activeSheetId,
      viewMode: local.viewMode,
      theme: local.theme,
      lang: local.lang,
      sidebarCollapsed: local.sidebarCollapsed,
      sidebarWidth: local.sidebarWidth,
      updatedAt: now,
      deviceId: local.deviceId,
      serverTime: firebase.firestore.FieldValue.serverTimestamp()
    };
    try {
      await tableDocRef(currentUser.uid).set(payload, { merge: true });
      window.dispatchEvent(new CustomEvent("tablehub:sync-status", { detail: { connected: true, user: currentUser } }));
    } catch (err) {
      console.warn("Codev Grid cloud sync write failed:", err);
      window.dispatchEvent(new CustomEvent("tablehub:sync-status", { detail: { connected: false, user: currentUser, error: err } }));
    }
  }

  function schedulePush(delay = 120) {
    if (!currentUser || isApplyingRemote) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushStateNow, delay);
  }

  async function startWatch(uid) {
    if (watchUnsub) {
      try { watchUnsub(); } catch {}
      watchUnsub = null;
    }

    // Initial server-first pull & merge on sign-in / reload
    try {
      const initialSnap = await tableDocRef(uid).get({ source: "server" });
      if (initialSnap.exists) {
        const data = initialSnap.data() || {};
        const remoteSheets = decodeSheetsFromCloud(data.sheets);
        const local = readLocalState();
        if (!local.updatedAt && remoteSheets.length) {
          applyRemoteState(data, true);
        } else if (local.sheets.length && remoteSheets.length && local.updatedAt > Number(data.updatedAt || 0)) {
          const merged = mergeSheetsByTimestamp(local.sheets, remoteSheets);
          localStorage.setItem("tablehub_sheets_v2", JSON.stringify(merged));
          window.dispatchEvent(new CustomEvent("tablehub:cloud-updated", { detail: data }));
          await pushStateNow();
        } else if (Number(data.updatedAt || 0) >= local.updatedAt) {
          applyRemoteState(data, local.sheets.length === 0);
        } else if (local.updatedAt > Number(data.updatedAt || 0)) {
          await pushStateNow();
        }
      } else {
        const local = readLocalState();
        if (local.updatedAt > 0 || local.sheets.length > 0) {
          await pushStateNow();
        }
      }
    } catch {}

    watchUnsub = tableDocRef(uid).onSnapshot(
      snap => {
        if (snap.exists) {
          const data = snap.data() || {};
          if (!snap.metadata.hasPendingWrites) {
            const applied = applyRemoteState(data, false);
            if (!applied) {
              const localTs = Number(localStorage.getItem("tablehub_state_updated_at") || 0);
              const remoteTs = Number(data.updatedAt || 0);
              if (localTs > remoteTs && data.deviceId !== getDeviceId()) {
                pushStateNow();
              }
            }
          }
        }
        window.dispatchEvent(new CustomEvent("tablehub:sync-status", { detail: { connected: !snap.metadata.fromCache, user: currentUser } }));
      },
      err => {
        console.warn("Codev Grid watch error:", err);
        watchUnsub = null;
        window.dispatchEvent(new CustomEvent("tablehub:sync-status", { detail: { connected: false, user: currentUser, error: err } }));
      }
    );
  }

  auth.getRedirectResult().catch(() => {});

  auth.onAuthStateChanged(user => {
    currentUser = user || null;
    if (currentUser && currentUser.uid) {
      try {
        localStorage.setItem("codev_sso_profile", JSON.stringify({
          uid: currentUser.uid, email: currentUser.email || "", displayName: currentUser.displayName || "", photoURL: currentUser.photoURL || "", updatedAt: Date.now()
        }));
      } catch {}
    }
    if (watchUnsub) {
      try { watchUnsub(); } catch {}
      watchUnsub = null;
    }
    if (currentUser) startWatch(currentUser.uid);
    renderTableSsoPrompt(currentUser);
    window.dispatchEvent(new CustomEvent("tablehub:auth-changed", { detail: { user: currentUser } }));
  });

  function renderTableSsoPrompt(user) {
    const existing = document.getElementById("codevMetaSsoBar");
    if (user) { existing?.remove(); return; }
    if (existing) return;
    let sso = null;
    try { sso = JSON.parse(localStorage.getItem("codev_sso_profile") || "null"); } catch {}
    if (!sso || !sso.uid || localStorage.getItem("codev_sso_dismissed_grid") === sso.uid) return;
    const isAr = (document.documentElement.lang || localStorage.getItem("table_hub_lang")) === "ar";
    const name = sso.displayName || (sso.email ? sso.email.split("@")[0] : "CODEV User");
    const esc = s => String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
    const bar = document.createElement("div");
    bar.id = "codevMetaSsoBar";
    bar.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:9500;max-width:340px;background:#13141b;color:#f4f4f5;border:1px solid rgba(255,255,255,0.12);border-radius:16px;padding:12px 14px;box-shadow:0 16px 40px rgba(0,0,0,0.55);display:flex;align-items:center;gap:10px;font-family:inherit;font-size:13px;";
    bar.innerHTML = `<div style="width:36px;height:36px;border-radius:50%;background:#e11d48;color:#fff;display:grid;place-items:center;font-weight:700;flex-shrink:0;overflow:hidden;">${sso.photoURL ? `<img src="${esc(sso.photoURL)}" alt="" style="width:100%;height:100%;object-fit:cover;">` : esc(name.charAt(0).toUpperCase())}</div><div style="min-width:0;flex:1;"><div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(isAr ? "المتابعة باسم " + name : "Continue as " + name)}</div><div style="font-size:11.5px;color:#9ca3af;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(sso.email || "")}</div></div><button type="button" data-sso-go style="border:0;background:#e11d48;color:#fff;font-weight:700;font-size:12px;padding:7px 11px;border-radius:9px;cursor:pointer;flex-shrink:0;">${isAr ? "متابعة" : "Continue"}</button><button type="button" data-sso-no aria-label="Dismiss" style="border:0;background:transparent;color:#9ca3af;font-size:15px;padding:4px 6px;cursor:pointer;flex-shrink:0;">×</button>`;
    bar.querySelector("[data-sso-go]")?.addEventListener("click", () => {
      bar.remove();
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account", ...(sso.email ? { login_hint: sso.email } : {}) });
      auth.signInWithPopup(provider).catch(() => {});
    });
    bar.querySelector("[data-sso-no]")?.addEventListener("click", () => {
      try { localStorage.setItem("codev_sso_dismissed_grid", sso.uid); } catch {}
      bar.remove();
    });
    document.body?.appendChild(bar);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { if (!auth.currentUser) renderTableSsoPrompt(null); });
  } else if (!auth.currentUser) {
    renderTableSsoPrompt(null);
  }

  let deferredInstall = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredInstall = e;
    if (window.matchMedia?.("(display-mode: standalone)")?.matches || document.getElementById("codevPwaPill")) return;
    const isAr = (document.documentElement.lang || localStorage.getItem("table_hub_lang")) === "ar";
    const pill = document.createElement("button");
    pill.id = "codevPwaPill";
    pill.type = "button";
    pill.style.cssText = "position:fixed;bottom:16px;left:16px;z-index:9400;display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(225,29,72,0.45);background:#13141b;color:#f4f4f5;border-radius:999px;padding:9px 15px;font:600 12.5px inherit;cursor:pointer;box-shadow:0 12px 28px rgba(0,0,0,0.48);";
    pill.innerHTML = `<i class="fa-solid fa-download" style="color:#fb7185;"></i><span>${isAr ? "تثبيت التطبيق" : "Install App"}</span>`;
    pill.addEventListener("click", async () => {
      if (!deferredInstall) return;
      deferredInstall.prompt();
      try { await deferredInstall.userChoice; } catch {}
      deferredInstall = null;
      pill.remove();
    });
    document.body?.appendChild(pill);
  });

  window.addEventListener("online", () => {
    if (currentUser && !watchUnsub) startWatch(currentUser.uid);
  });

  document.addEventListener("visibilitychange", () => {
    if (!currentUser) return;
    if (document.hidden) {
      if (pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
        pushStateNow();
      }
    } else if (!watchUnsub) {
      startWatch(currentUser.uid);
    } else {
      tableDocRef(currentUser.uid).get({ source: "server" }).then(snap => {
        if (snap.exists) applyRemoteState(snap.data() || {}, false);
      }).catch(() => {});
    }
  });

  window.TableCloudSync = {
    auth,
    getUser: () => currentUser,
    pushState: schedulePush,
    pushStateNow,
    async signInWithGoogle() {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      try {
        const res = await auth.signInWithPopup(provider);
        return res.user;
      } catch (err) {
        if (err && err.code === "auth/popup-blocked") {
          await auth.signInWithRedirect(provider);
          return null;
        }
        throw err;
      }
    },
    async signInWithEmail(email, password) {
      const res = await auth.signInWithEmailAndPassword(email, password);
      return res.user;
    },
    async createEmailAccount(email, password, displayName) {
      const result = await auth.createUserWithEmailAndPassword(email, password);
      if (displayName) await result.user.updateProfile({ displayName });
      return result.user;
    },
    async requestPhoneVerification(phoneNumber) {
      clearPhoneVerification();
      const container = document.getElementById("phoneRecaptchaContainer");
      if (!container) throw new Error("Phone verification container is missing.");
      phoneRecaptchaVerifier = new firebase.auth.RecaptchaVerifier(container, { size: "invisible" });
      try {
        phoneConfirmation = await auth.signInWithPhoneNumber(phoneNumber, phoneRecaptchaVerifier);
      } catch (err) {
        clearPhoneVerification();
        throw err;
      }
    },
    async verifyPhoneCode(code) {
      if (!phoneConfirmation) throw new Error("Request a phone verification code first.");
      const res = await phoneConfirmation.confirm(code);
      clearPhoneVerification();
      return res.user;
    },
    cancelPhoneVerification: clearPhoneVerification,
    async signOut() {
      await auth.signOut();
    }
  };
})();
