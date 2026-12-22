/* Firebase Auth & Real-Time Cloud Sync for Codev Grid (shared account with Codev Note) */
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

  function readLocalState() {
    return {
      sheets: safeParse("tablehub_sheets_v2", null),
      activeSheetId: localStorage.getItem("tablehub_active_sheet_v2") || null,
      theme: localStorage.getItem("table_hub_theme") || "dark",
      lang: localStorage.getItem("table_hub_lang") || "en",
      updatedAt: Number(localStorage.getItem("tablehub_state_updated_at") || 0) || Date.now(),
      deviceId: getDeviceId()
    };
  }

  function applyRemoteState(remote) {
    if (!remote || typeof remote !== "object") return;
    const remoteTs = Number(remote.updatedAt || 0);
    const localTs = Number(localStorage.getItem("tablehub_state_updated_at") || 0);
    const lastRemoteTs = Number(localStorage.getItem("tablehub_last_remote_ts") || 0);
    const fromOther = remote.deviceId && remote.deviceId !== getDeviceId();

    if (!remoteTs || (remoteTs <= localTs && !(fromOther && remoteTs !== lastRemoteTs))) {
      return;
    }

    isApplyingRemote = true;
    try {
      localStorage.setItem("tablehub_last_remote_ts", String(remoteTs));
      localStorage.setItem("tablehub_state_updated_at", String(Math.max(localTs, remoteTs)));
      if (Array.isArray(remote.sheets)) {
        localStorage.setItem("tablehub_sheets_v2", JSON.stringify(remote.sheets));
      }
      if (remote.activeSheetId !== undefined) {
        if (remote.activeSheetId) localStorage.setItem("tablehub_active_sheet_v2", String(remote.activeSheetId));
        else localStorage.removeItem("tablehub_active_sheet_v2");
      }
      if (remote.theme) localStorage.setItem("table_hub_theme", String(remote.theme));
      if (remote.lang) localStorage.setItem("table_hub_lang", String(remote.lang));
      window.dispatchEvent(new CustomEvent("tablehub:cloud-updated", { detail: remote }));
    } finally {
      isApplyingRemote = false;
    }
  }

  async function pushStateNow() {
    if (!currentUser || isApplyingRemote) return;
    const now = Date.now();
    localStorage.setItem("tablehub_state_updated_at", String(now));
    const state = readLocalState();
    state.updatedAt = now;
    try {
      await tableDocRef(currentUser.uid).set({
        ...state,
        serverTime: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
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

  function startWatch(uid) {
    if (watchUnsub) {
      try { watchUnsub(); } catch {}
      watchUnsub = null;
    }
    watchUnsub = tableDocRef(uid).onSnapshot(
      snap => {
        if (snap.exists) {
          const data = snap.data() || {};
          if (!snap.metadata.fromCache && !snap.metadata.hasPendingWrites) {
            applyRemoteState(data);
            const localTs = Number(localStorage.getItem("tablehub_state_updated_at") || 0);
            const remoteTs = Number(data.updatedAt || 0);
            if (localTs > remoteTs) pushStateNow();
          }
        } else {
          const local = readLocalState();
          if (Array.isArray(local.sheets) && local.sheets.length) pushStateNow();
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

  // Handle redirect return if user authenticated via signInWithRedirect
  auth.getRedirectResult().catch(() => {});

  auth.onAuthStateChanged(user => {
    currentUser = user || null;
    if (watchUnsub) {
      try { watchUnsub(); } catch {}
      watchUnsub = null;
    }
    if (currentUser) startWatch(currentUser.uid);
    window.dispatchEvent(new CustomEvent("tablehub:auth-changed", { detail: { user: currentUser } }));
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
