(() => {
  "use strict";

  const SHEETS_KEY = "tablehub_sheets_v2";
  const ACTIVE_KEY = "tablehub_active_sheet_v2";
  const VIEW_KEY = "tablehub_view_mode";
  const THEME_KEY = "table_hub_theme";
  const LANG_KEY = "table_hub_lang";
  const COLLAPSED_KEY = "tablehub_sidebar_collapsed";
  const WIDTH_KEY = "tablehub_sidebar_width";
  const UPDATED_AT_KEY = "tablehub_state_updated_at";

  const api = () => window.CodevApi;
  const DEVICE_ID = api()?.DEVICE_ID || ("dev_" + Math.random().toString(36).slice(2, 10));

  let pushTimer = null;
  let lastPhoneNumber = "";
  let unsubEvent = null;

  function emitSyncStatus(status, detail = "") {
    const user = api()?.getUser?.() || null;
    const connected = Boolean(user) && status !== "error";
    window.dispatchEvent(new CustomEvent("tablehub:sync-status", { detail: { status, detail, user, connected } }));
  }

  function safeJsonParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
  }

  function readLocalState() {
    const sheets = safeJsonParse(localStorage.getItem(SHEETS_KEY), []);
    return {
      sheets: Array.isArray(sheets) ? sheets : [],
      activeSheetId: localStorage.getItem(ACTIVE_KEY) || (sheets[0]?.id || ""),
      viewMode: localStorage.getItem(VIEW_KEY) || "editor",
      theme: localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark",
      lang: localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en",
      sidebarCollapsed: localStorage.getItem(COLLAPSED_KEY) === "true",
      sidebarWidth: Number(localStorage.getItem(WIDTH_KEY)) || 260,
      updatedAt: Number(localStorage.getItem(UPDATED_AT_KEY)) || 0,
      deviceId: DEVICE_ID
    };
  }

  function writeLocalState(state) {
    localStorage.setItem(SHEETS_KEY, JSON.stringify(Array.isArray(state.sheets) ? state.sheets : []));
    localStorage.setItem(ACTIVE_KEY, String(state.activeSheetId || state.sheets?.[0]?.id || ""));
    localStorage.setItem(VIEW_KEY, state.viewMode || "editor");
    localStorage.setItem(THEME_KEY, state.theme === "light" ? "light" : "dark");
    localStorage.setItem(LANG_KEY, state.lang === "ar" ? "ar" : "en");
    localStorage.setItem(COLLAPSED_KEY, String(Boolean(state.sidebarCollapsed)));
    localStorage.setItem(WIDTH_KEY, String(Number(state.sidebarWidth) || 260));
    localStorage.setItem(UPDATED_AT_KEY, String(Number(state.updatedAt) || Date.now()));
  }

  function isBlankDefaultOnly(state) {
    if (!state || !Array.isArray(state.sheets) || state.sheets.length === 0) return true;
    return false;
  }

  function applyCloudSnapshot(remote) {
    if (!remote || !Array.isArray(remote.sheets)) return;
    if (remote.deviceId && remote.deviceId === DEVICE_ID) return;

    const local = readLocalState();
    const localUpdated = Number(local?.updatedAt) || 0;
    const remoteUpdated = Number(remote.updatedAt) || 0;
    if (isBlankDefaultOnly(local) || remoteUpdated >= localUpdated) {
      writeLocalState(remote);
      window.dispatchEvent(new CustomEvent("tablehub:cloud-updated", { detail: remote }));
      emitSyncStatus("synced");
    }
  }

  async function pullStateFromCloud() {
    const u = api()?.getUser?.();
    if (!u) return;
    emitSyncStatus("syncing");
    try {
      const data = await api().request("/api/table/state");
      if (data.state) {
        applyCloudSnapshot(data.state);
      } else {
        const local = readLocalState();
        if (!isBlankDefaultOnly(local)) {
          await pushStateNow(true);
        } else {
          emitSyncStatus("synced");
        }
      }
    } catch (err) {
      emitSyncStatus("error", err?.message || "Sync failed");
    }
  }

  async function pushStateNow(force = false) {
    const user = api()?.getUser?.();
    if (!user) return;
    const state = readLocalState();
    emitSyncStatus("syncing");
    try {
      const res = await api().request("/api/table/state", {
        method: "PUT",
        body: JSON.stringify({ ...state, updatedAt: state.updatedAt || Date.now(), deviceId: DEVICE_ID, force })
      });
      if (res.conflictResolvedWithServer && res.state) {
        applyCloudSnapshot(res.state);
      } else {
        emitSyncStatus("synced");
      }
    } catch (err) {
      emitSyncStatus("error", err?.message || "Save failed");
    }
  }

  function schedulePush(delay = 500) {
    const user = api()?.getUser?.();
    if (!user) return;
    localStorage.setItem(UPDATED_AT_KEY, String(Date.now()));
    emitSyncStatus("syncing");
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => { pushStateNow(true); }, delay);
  }

  if (api()) {
    api().onAuthChange(user => {
      window.dispatchEvent(new CustomEvent("tablehub:auth-changed", { detail: { user: user || null } }));
      if (unsubEvent) { unsubEvent(); unsubEvent = null; }
      if (user) {
        unsubEvent = api().onEvent("table_updated", ev => {
          if (ev?.deviceId && ev.deviceId === DEVICE_ID) return;
          pullStateFromCloud();
        });
        pullStateFromCloud();
      } else {
        emitSyncStatus("local");
      }
    });
  }

  window.TableCloudSync = {
    get auth() {
      return {
        get currentUser() {
          return api()?.getUser?.() || null;
        }
      };
    },
    getUser: () => api()?.getUser?.() || null,
    getSavedAccounts: () => api()?.getSavedAccounts?.() || [],
    pushState: schedulePush,
    pushStateNow: () => pushStateNow(true),
    async switchAccount(uid) {
      return await api().switchAccount(uid);
    },
    async signInWithGoogle(loginHint = "") {
      return await api().signInGooglePopup(loginHint);
    },
    async signInWithEmail(email, password) {
      return await api().loginEmail(email, password);
    },
    async createEmailAccount(email, password, displayName) {
      return await api().registerEmail(email, password, displayName);
    },
    async requestPhoneVerification(phoneNumber) {
      lastPhoneNumber = String(phoneNumber || "").trim();
      return await api().requestPhoneOtp(lastPhoneNumber, false);
    },
    async verifyPhoneCode(code, phoneNumber) {
      const u = await api().verifyPhoneOtp(phoneNumber || lastPhoneNumber, code);
      lastPhoneNumber = "";
      return u;
    },
    cancelPhoneVerification() {
      lastPhoneNumber = "";
    },
    async signOut() {
      await api().signOut();
    }
  };
})();
