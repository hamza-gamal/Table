(function () {
  const I18N = {
    en: {
      newGrid: "New Grid",
      views: "Views",
      allGrids: "All Grids",
      starred: "Starred",
      recent: "Recents",
      overviewSubtitle: "Click any grid to open and edit, or create a new one.",
      starredSubtitle: "Your starred grids in one place.",
      noTablesYet: "No grids yet",
      noStarredYet: "No starred grids yet",
      createFirstDesc: "Create a clean interactive grid with formulas, formatting, and real-time sync.",
      renameGrid: "Rename grid",
      starGrid: "Star",
      unstarGrid: "Unstar",
      deleteGrid: "Delete grid",
      insertMenu: "Insert",
      deleteMenu: "Delete",
      insertRowAbove: "New row above",
      insertRowBelow: "New row below",
      insertColLeft: "New column left",
      insertColRight: "New column right",
      copyCell: "Copy",
      clearCell: "Clear cell",
      clearFormat: "Clear formatting",
      deleteRow: "Delete row",
      deleteCol: "Delete column",
      searchGrids: "Search grids",
      searchPlaceholder: "Search grids by name or cell content...",
      recentGrids: "Recent grids",
      matchingGrids: "Matching grids",
      noMatches: "No matching grids found.",
      settings: "Settings",
      settingsSub: "Customize Codev Grid the way you like.",
      appearance: "Appearance",
      themeLabel: "Theme",
      themeDesc: "Choose a comfortable look for your workspace.",
      dark: "Dark",
      light: "Light",
      langLabel: "Language",
      langDesc: "Switch between English and Arabic (auto RTL/LTR).",
      yourData: "Your Data",
      localStorageTitle: "Local Storage",
      localStorageDesc: "Your grids stay safely saved in this browser and sync automatically when signed in.",
      syncStatusTitle: "Sync Status",
      localOnlyDesc: "Sign in anytime to sync across devices",
      syncedCloudDesc: "Synced with your Google / CODEV account",
      exportCsv: "Export CSV",
      printSheet: "Print",
      backupJson: "Backup (JSON)",
      restoreJson: "Restore",
      portfolioLink: "Hamza Portfolio",
      profile: "Profile",
      googleAccount: "Google",
      emailAccount: "Email",
      localGuest: "Local guest",
      localOnly: "Saved on this device",
      signIn: "Sign in",
      syncedCloud: "Cloud synced",
      syncing: "Syncing...",
      formulaPlaceholder: "Value or =SUM(B2:B5)",
      authTitle: "Sign in to Codev Grid",
      authTitleCreate: "Create a Codev Grid account",
      authSubtitle: "Choose how you'd like to sign in or create an account.",
      continueGoogle: "Continue with Google",
      authOr: "OR",
      useEmailChoice: "Use email",
      authBack: "Back",
      authEmailHint: "If this account was created with Google, sign in with Google first, then add an email password from your profile menu.",
      nameLabel: "Full Name",
      emailLabel: "Email",
      passwordLabel: "Password",
      submitSignIn: "Sign In",
      submitCreate: "Create Account",
      noAccount: "Don't have an account?",
      hasAccount: "Already have an account?",
      createAccount: "Create an account",
      signInInstead: "Sign in",
      accountSyncTitle: "Account & Cloud Sync",
      syncNow: "Sync Now",
      signOut: "Sign Out",
      cannotDeleteLast: "Cannot delete the last remaining grid.",
      backupRestored: "Backup restored successfully.",
      invalidBackup: "Invalid backup file.",
      phoneEmailChoice: "Use phone or email",
      authEmailTab: "Email",
      authPhoneTab: "Phone",
      authPhoneHint: "Enter your number with country code, for example +201012345678.",
      authPhoneAccountHint: "To use the same grids as Google or email, sign in to that account first.",
      authPhoneLabel: "Phone number",
      authSendCode: "Send verification code",
      authResendCode: "Resend code",
      authCodeLabel: "Verification code",
      authVerifyCode: "Verify and continue",
      authPhoneInvalid: "Enter a valid phone number starting with + and country code.",
      authCodeInvalid: "Enter the verification code sent to your phone.",
      authCodeSent: "Verification code sent to your phone.",
      emptyHeroTitle: "What would you like to organize?",
      createGridBtn: "Create a Grid",
      chooseGridType: "Choose Grid Type",
      tplBlankTitle: "Blank Grid",
      tplBlankDesc: "Standard empty 6 × 4 interactive grid",
      tplCompactTitle: "Quick Grid",
      tplCompactDesc: "Focused 4 × 3 clean grid",
      tplWeeklyTitle: "Weekly Days Grid",
      tplWeeklyDesc: "Saturday to Friday with auto-highlighted today",
      tipDblRenameCorner: "Double-click to label corner",
      copied: "Copied to clipboard",
      rowRemoved: "Row deleted",
      colRemoved: "Column deleted",
      undo: "Undo",
      weeklySchedule: "Weekly Schedule",
      weeklyTitle: "Weekly Schedule",
      todayBadge: "Today",
      shortRow: "R",
      shortCol: "C",
      confirmDeleteTitle: "Delete non-empty data?",
      confirmDeleteDesc: "This row or column contains saved values. Delete it anyway?",
      cancel: "Cancel",
      confirmDeleteBtn: "Delete",
      tipSearch: "Search grids (Ctrl+K)",
      tipCollapse: "Collapse sidebar",
      tipWeekly: "New Weekly Schedule (Auto Today)",
      tipToggleRecents: "Toggle recents",
      tipAccount: "Account",
      tipResizeSidebar: "Drag to resize sidebar",
      tipOpenSidebar: "Open sidebar",
      tipOpenMenu: "Open menu",
      tipUndo: "Undo (Ctrl+Z)",
      tipRedo: "Redo (Ctrl+Y)",
      tipBold: "Bold (Ctrl+B)",
      tipItalic: "Italic (Ctrl+I)",
      tipAlignLeft: "Align Left",
      tipAlignCenter: "Align Center",
      tipAlignRight: "Align Right",
      tipTextColor: "Text Color",
      tipFillColor: "Cell Fill Color",
      tipAddRow: "Add Row",
      tipDelRow: "Remove Last Row",
      tipAddCol: "Add Column",
      tipDelCol: "Remove Last Column",
      tipFx: "Formula Bar (Excel fx)",
      tipApplyFx: "Apply formula",
      tipLiveClock: "Live Date & Time",
      tipCloseSearch: "Close search",
      tipToggleTheme: "Toggle Dark / Light mode",
      tipDblRenameCol: "Double-click to rename column",
      tipDblRenameRow: "Double-click to rename row",
      tipSortCol: "Sort column",
      tipOptions: "Options",
      fileProtoAuthErr: "Google popup sign-in requires http/https (or GitHub Pages). Use Email or open via localhost/live site.",
      aiBtnTitle: "Matrix — Smart Grid Assistant",
      aiWelcomeTitle: "Ask Matrix to build or edit tables",
      aiWelcomeDesc: "Describe any table, tracker, schedule, budget, or formula and apply it directly to your grid.",
      aiPresetTasks: "Project Tasks",
      aiPresetBudget: "Monthly Budget",
      aiPresetSchedule: "Study Schedule",
      aiPresetTotals: "+ SUM Totals",
      aiPromptPlaceholder: "e.g. Build a project task board with status & priority...",
      aiAppliedMsg: "Table updated with Matrix",
      aiThinking: "Matrix is preparing your grid...",
      scheduleCell: "Date & Alarm",
      scheduleModalTitle: "Date & Alarm Reminder",
      scheduleDateLabel: "Date (highlights Today in yellow)",
      scheduleTimeLabel: "Alarm Time (optional)",
      scheduleAlarmToggle: "Notify me with an alarm when this time arrives",
      clearSchedule: "Clear",
      saveSchedule: "Save Time & Alarm",
      scheduleSavedToast: "Date & alarm saved",
      scheduleClearedToast: "Date & alarm cleared"
    },
    ar: {
      newGrid: "New Grid",
      views: "العروض",
      allGrids: "كل الجداول",
      starred: "المميزة بنجمة",
      recent: "الأخيرة",
      overviewSubtitle: "اضغط على أي جدول لفتحه وتعديله، أو أنشئ شبكة جديدة.",
      starredSubtitle: "جداولك المميزة بنجمة في مكان واحد.",
      noTablesYet: "لا توجد جداول بعد",
      noStarredYet: "لا توجد جداول مميزة بنجمة",
      createFirstDesc: "أنشئ جدولًا تفاعليًا نظيفًا مع المعادلات والتنسيق والمزامنة الفورية.",
      renameGrid: "إعادة تسمية الجدول",
      starGrid: "إضافة نجمة",
      unstarGrid: "إزالة النجمة",
      deleteGrid: "حذف الجدول",
      insertMenu: "إدراج",
      deleteMenu: "حذف",
      insertRowAbove: "صف جديد بالأعلى",
      insertRowBelow: "صف جديد بالأسفل",
      insertColLeft: "عمود جديد لليسار",
      insertColRight: "عمود جديد لليمين",
      copyCell: "نسخ",
      clearCell: "مسح الخلية",
      clearFormat: "مسح التنسيق",
      deleteRow: "حذف الصف",
      deleteCol: "حذف العمود",
      searchGrids: "ابحث في الجداول",
      searchPlaceholder: "ابحث باسم الجدول أو محتوى الخلايا...",
      recentGrids: "الجداول الأخيرة",
      matchingGrids: "نتائج البحث",
      noMatches: "لا توجد جداول مطابقة.",
      settings: "الإعدادات",
      settingsSub: "خصص Codev Grid بالطريقة اللي تناسبك.",
      appearance: "المظهر",
      themeLabel: "السمة",
      themeDesc: "اختار المظهر المريح لمساحة عملك.",
      dark: "داكن",
      light: "فاتح",
      langLabel: "اللغة",
      langDesc: "اختر العربية أو الإنجليزية، واتجاه الواجهة هيتغير تلقائيًا.",
      yourData: "بياناتك",
      localStorageTitle: "التخزين المحلي",
      localStorageDesc: "جداولك محفوظة بأمان في المتصفح وتتم مزامنتها تلقائيًا عند تسجيل الدخول.",
      syncStatusTitle: "حالة المزامنة",
      localOnlyDesc: "سجّل الدخول للمزامنة بين أجهزتك",
      syncedCloudDesc: "متزامن مع حساب Google / CODEV",
      exportCsv: "تصدير CSV",
      printSheet: "طباعة",
      backupJson: "نسخ احتياطي (JSON)",
      restoreJson: "استعادة",
      portfolioLink: "موقع حمزة الرئيسي",
      profile: "الملف الشخصي",
      googleAccount: "Google",
      emailAccount: "Email",
      localGuest: "زائر محلي",
      localOnly: "محفوظ على هذا الجهاز",
      signIn: "تسجيل الدخول",
      syncedCloud: "متزامن سحابيًا",
      syncing: "جاري المزامنة...",
      formulaPlaceholder: "اكتب قيمة أو معادلة (مثل =SUM(B2:B5))",
      authTitle: "تسجيل الدخول إلى Codev Grid",
      authTitleCreate: "إنشاء حساب في Codev Grid",
      authSubtitle: "اختر الطريقة التي تريد تسجيل الدخول بها أو إنشاء حساب.",
      continueGoogle: "المتابعة باستخدام Google",
      authOr: "أو",
      useEmailChoice: "استخدام البريد الإلكتروني",
      authBack: "رجوع",
      authEmailHint: "لو تم إنشاء الحساب عبر Google، سجّل الدخول بـ Google أولًا ثم أضف كلمة مرور من قائمة الحساب.",
      nameLabel: "الاسم الكامل",
      emailLabel: "البريد الإلكتروني",
      passwordLabel: "كلمة المرور",
      submitSignIn: "تسجيل الدخول",
      submitCreate: "إنشاء حساب",
      noAccount: "ليس لديك حساب؟",
      hasAccount: "لديك حساب بالفعل؟",
      createAccount: "إنشاء حساب جديد",
      signInInstead: "تسجيل الدخول",
      accountSyncTitle: "الحساب والمزامنة السحابية",
      syncNow: "مزامنة الآن",
      signOut: "تسجيل الخروج",
      cannotDeleteLast: "لا يمكن حذف آخر جدول متبقي.",
      backupRestored: "تمت استعادة النسخة الاحتياطية بنجاح.",
      invalidBackup: "ملف النسخة الاحتياطية غير صالح.",
      phoneEmailChoice: "استخدام الهاتف أو البريد",
      authEmailTab: "البريد الإلكتروني",
      authPhoneTab: "الهاتف",
      authPhoneHint: "أدخل رقمك مسبوقًا بمفتاح الدولة مثل ‎+201012345678.",
      authPhoneAccountHint: "لاستخدام نفس الجداول مع Google أو البريد، سجّل الدخول بذلك الحساب أولًا.",
      authPhoneLabel: "رقم الهاتف",
      authSendCode: "إرسال رمز التحقق",
      authResendCode: "إعادة إرسال الرمز",
      authCodeLabel: "رمز التحقق",
      authVerifyCode: "تأكيد ومتابعة",
      authPhoneInvalid: "أدخل رقم هاتف صحيح يبدأ بـ + ومفتاح الدولة.",
      authCodeInvalid: "أدخل رمز التحقق المرسل لهاتفك.",
      authCodeSent: "تم إرسال رمز التحقق إلى هاتفك.",
      emptyHeroTitle: "إيه اللي تحب تنظمه؟",
      createGridBtn: "New Grid",
      chooseGridType: "اختر نوع الشبكة",
      tplBlankTitle: "شبكة فارغة",
      tplBlankDesc: "شبكة قياسية فاضية 6 × 4",
      tplCompactTitle: "شبكة سريعة",
      tplCompactDesc: "شبكة مصغّرة 4 × 3",
      tplWeeklyTitle: "جدول الأيام الأسبوعي",
      tplWeeklyDesc: "من السبت للجمعة مع تمييز اليوم تلقائيًا",
      tipDblRenameCorner: "اضغط مرتين لتسمية الزاوية",
      copied: "تم النسخ",
      rowRemoved: "تم حذف الصف",
      colRemoved: "تم حذف العمود",
      undo: "تراجع",
      weeklySchedule: "الجدول الأسبوعي",
      weeklyTitle: "جدول الأسبوع",
      todayBadge: "اليوم",
      shortRow: "ص",
      shortCol: "ع",
      confirmDeleteTitle: "حذف بيانات غير فارغة؟",
      confirmDeleteDesc: "هذا الصف أو العمود يحتوي على بيانات مكتوبة. هل تريد حذفه؟",
      cancel: "إلغاء",
      confirmDeleteBtn: "حذف",
      tipSearch: "بحث في الجداول (Ctrl+K)",
      tipCollapse: "إغلاق القائمة الجانبية",
      tipWeekly: "جدول أسبوعي جديد (يميز اليوم تلقائيًا)",
      tipToggleRecents: "إظهار / إخفاء الأخيرة",
      tipAccount: "الحساب",
      tipResizeSidebar: "اسحب لتغيير العرض",
      tipOpenSidebar: "فتح القائمة الجانبية",
      tipOpenMenu: "فتح القائمة",
      tipUndo: "تراجع (Ctrl+Z)",
      tipRedo: "إعادة (Ctrl+Y)",
      tipBold: "عريض (Ctrl+B)",
      tipItalic: "مائل (Ctrl+I)",
      tipAlignLeft: "محاذاة لليسار",
      tipAlignCenter: "توسيط",
      tipAlignRight: "محاذاة لليمين",
      tipTextColor: "لون الخط",
      tipFillColor: "لون الخلفية",
      tipAddRow: "إضافة صف",
      tipDelRow: "حذف آخر صف",
      tipAddCol: "إضافة عمود",
      tipDelCol: "حذف آخر عمود",
      tipFx: "شريط المعادلات (Excel fx)",
      tipApplyFx: "تطبيق المعادلة",
      tipLiveClock: "اليوم والوقت الحالي",
      tipCloseSearch: "إغلاق البحث",
      tipToggleTheme: "تبديل الوضع الليلي / النهاري",
      tipDblRenameCol: "اضغط مرتين لتعديل اسم العمود",
      tipDblRenameRow: "اضغط مرتين لتعديل اسم الصف",
      tipSortCol: "فرز العمود",
      tipOptions: "خيارات",
      fileProtoAuthErr: "تسجيل الدخول بـ Google يحتاج فتح الموقع عبر https/localhost (أو رابط GitHub Pages). استخدم البريد الإلكتروني أو افتحه من الرابط المباشر.",
      aiBtnTitle: "Matrix — مساعد الجداول الذكي",
      aiWelcomeTitle: "اطلب من Matrix إنشاء أو تعديل جدولك",
      aiWelcomeDesc: "صف أي جدول مهام أو ميزانية أو جدول أسبوعي أو معادلات وسيتم بناؤه وتطبيقه مباشرة.",
      aiPresetTasks: "مهام المشاريع",
      aiPresetBudget: "الميزانية الشهرية",
      aiPresetSchedule: "جدول المذاكرة",
      aiPresetTotals: "+ صف المجموع",
      aiPromptPlaceholder: "مثال: أنشئ لوحة إدارة المهام والمشاريع بالحالة والأولوية...",
      aiAppliedMsg: "تم تحديث الجدول بواسطة Matrix",
      aiThinking: "Matrix يجهز الجدول...",
      scheduleCell: "الوقت والمنبه",
      scheduleModalTitle: "ضبط التاريخ ومنبه الوقت",
      scheduleDateLabel: "التاريخ (يميز اليوم باللون الأصفر)",
      scheduleTimeLabel: "وقت المنبه (اختياري)",
      scheduleAlarmToggle: "تفعيل إشعار تنبيه عند حلول هذا الوقت",
      clearSchedule: "مسح",
      saveSchedule: "حفظ الوقت والمنبه",
      scheduleSavedToast: "تم حفظ الوقت والمنبه",
      scheduleClearedToast: "تم مسح الوقت والمنبه"
    }
  };

  let lang = localStorage.getItem("table_hub_lang") || "en";
  let theme = localStorage.getItem("table_hub_theme") || "dark";
  function t(k) { return I18N[lang]?.[k] || I18N.en[k] || k; }

  function colLabel(idx) {
    let s = "";
    let n = idx;
    while (n >= 0) {
      s = String.fromCharCode(65 + (n % 26)) + s;
      n = Math.floor(n / 26) - 1;
    }
    return s;
  }

  function parseCellRef(ref) {
    const m = /^([A-Z]+)(\d+)$/i.exec(ref.trim());
    if (!m) return null;
    let col = 0;
    const letters = m[1].toUpperCase();
    for (let i = 0; i < letters.length; i++) col = col * 26 + (letters.charCodeAt(i) - 64);
    return { r: parseInt(m[2], 10) - 1, c: col - 1 };
  }

  function makeDefaultSheet(id, name, rowsData) {
    const data = rowsData || Array.from({ length: 6 }, () => ["", "", "", ""]);
    const cols = data[0]?.length || 4;
    return {
      id: id || "sh_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      name: name || "Grid 1",
      starred: false,
      updatedAt: Date.now(),
      data,
      formats: {},
      cornerLabel: "",
      colWidths: Array.from({ length: cols }, () => 165),
      colHeaders: Array.from({ length: cols }, (_, i) => colLabel(i)),
      rowHeaders: Array.from({ length: data.length }, (_, i) => String(i + 1))
    };
  }

  function normalizeSheet(s, idx) {
    if (!s || !Array.isArray(s.data) || !s.data.length) return makeDefaultSheet(null, `Grid ${idx + 1}`);
    const cols = s.data[0]?.length || 1;
    if (!Array.isArray(s.colWidths) || s.colWidths.length !== cols) s.colWidths = Array.from({ length: cols }, (_, i) => s.colWidths?.[i] || 165);
    if (!Array.isArray(s.colHeaders) || s.colHeaders.length !== cols) s.colHeaders = Array.from({ length: cols }, (_, i) => s.colHeaders?.[i] || colLabel(i));
    if (!Array.isArray(s.rowHeaders) || s.rowHeaders.length !== s.data.length) s.rowHeaders = Array.from({ length: s.data.length }, (_, i) => s.rowHeaders?.[i] || String(i + 1));
    if (!s.formats || typeof s.formats !== "object") s.formats = {};
    if (!s.schedules || typeof s.schedules !== "object") s.schedules = {};
    if (typeof s.cornerLabel !== "string") s.cornerLabel = "";
    if (typeof s.starred !== "boolean") s.starred = false;
    if (!s.updatedAt) s.updatedAt = Date.now();
    return s;
  }

  let sheets = [];
  try {
    const rawStr = localStorage.getItem("tablehub_sheets_v2");
    if (rawStr !== null) {
      const raw = JSON.parse(rawStr);
      if (Array.isArray(raw)) sheets = raw.map(normalizeSheet);
    }
  } catch {}

  let activeSheetId = localStorage.getItem("tablehub_active_sheet_v2") || (sheets[0]?.id || "");
  if (sheets.length && !sheets.some(s => s.id === activeSheetId)) activeSheetId = sheets[0].id;
  let currentMode = localStorage.getItem("tablehub_view_mode") || "editor"; // "editor" | "all" | "starred"

  let selected = { r: 0, c: 0 };
  let selAnchor = { r: 0, c: 0 };
  let selFocus = { r: 0, c: 0 };
  let isSelectingRange = false;
  let editingCell = null;
  let undoStack = [];
  let redoStack = [];
  let sortState = { col: -1, asc: true };
  let contextTargetSheetId = null;
  let cellContextCoords = null;

  // DOM
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const sidebarResizeHandle = document.getElementById("sidebarResizeHandle");
  const sidebarSheetsList = document.getElementById("sidebarSheetsList");
  const userProfileDropdown = document.getElementById("userProfileDropdown");
  const railPopover = document.getElementById("railPopover");
  const emptyWorkspaceView = document.getElementById("emptyWorkspaceView");
  const allTablesView = document.getElementById("allTablesView");
  const tableEditorView = document.getElementById("tableEditorView");
  const tablesCardsGrid = document.getElementById("tablesCardsGrid");
  const sheetTitleInput = document.getElementById("sheetTitleInput");
  const sheetDimsBadge = document.getElementById("sheetDimsBadge");
  const formulaInput = document.getElementById("formulaInput");
  const cellRefBadge = document.getElementById("cellRefBadge");
  const sheetThead = document.getElementById("sheetThead");
  const sheetTbody = document.getElementById("sheetTbody");
  const sheetContextMenu = document.getElementById("sheetContextMenu");
  const cellContextMenu = document.getElementById("cellContextMenu");
  const searchModal = document.getElementById("searchModal");
  const searchModalInput = document.getElementById("searchModalInput");
  const searchResults = document.getElementById("searchResults");
  const searchResultsTitle = document.getElementById("searchResultsTitle");
  const toastEl = document.getElementById("toast");

  function getActiveSheet() {
    return sheets.find(s => s.id === activeSheetId) || sheets[0];
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function showToast(msg, withUndo = false) {
    if (!toastEl) return;
    const msgEl = document.getElementById("toastMessage");
    const undoBtnEl = document.getElementById("toastUndoBtn");
    if (msgEl) msgEl.textContent = msg;
    if (undoBtnEl) undoBtnEl.hidden = !withUndo;
    const dur = withUndo ? 4200 : 2400;
    toastEl.style.setProperty("--toast-dur", `${dur}ms`);
    toastEl.classList.remove("is-timing");
    toastEl.hidden = false;
    void toastEl.offsetWidth;
    toastEl.classList.add("is-timing");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => { toastEl.hidden = true; }, dur);
  }
  document.getElementById("toastUndoBtn")?.addEventListener("click", () => {
    toastEl.hidden = true;
    document.getElementById("undoBtn")?.click();
  });

  function getRange() {
    return {
      rMin: Math.min(selAnchor.r, selFocus.r),
      rMax: Math.max(selAnchor.r, selFocus.r),
      cMin: Math.min(selAnchor.c, selFocus.c),
      cMax: Math.max(selAnchor.c, selFocus.c)
    };
  }

  function setSingleSelection(r, c) {
    selected = { r, c };
    selAnchor = { r, c };
    selFocus = { r, c };
  }

  function forEachSelectedCell(fn) {
    const { rMin, rMax, cMin, cMax } = getRange();
    for (let r = rMin; r <= rMax; r++) {
      for (let c = cMin; c <= cMax; c++) fn(r, c);
    }
  }

  function snapshotSheet(s) {
    if (!s) return "";
    return JSON.stringify({
      data: s.data,
      formats: s.formats,
      colWidths: s.colWidths,
      colHeaders: s.colHeaders,
      rowHeaders: s.rowHeaders,
      cornerLabel: s.cornerLabel || "",
      name: s.name,
      selected: { ...selected },
      selAnchor: { ...selAnchor },
      selFocus: { ...selFocus }
    });
  }

  function pushUndo(customSnapshot = null) {
    const s = getActiveSheet();
    undoStack.push(customSnapshot || snapshotSheet(s));
    if (undoStack.length > 60) undoStack.shift();
    redoStack = [];
  }

  function saveState(sync = true) {
    const s = getActiveSheet();
    if (s) s.updatedAt = Date.now();
    localStorage.setItem("tablehub_sheets_v2", JSON.stringify(sheets));
    localStorage.setItem("tablehub_active_sheet_v2", activeSheetId);
    localStorage.setItem("tablehub_view_mode", currentMode);
    if (sync) {
      localStorage.setItem("tablehub_state_updated_at", String(Date.now()));
      window.TableCloudSync?.pushState();
    }
  }

  // Formula evaluation (Excel-compatible: SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, ROUND, IF)
  function evalCell(sheet, r, c, visited = new Set()) {
    const key = `${r},${c}`;
    if (visited.has(key)) return "#CYCLE!";
    const raw = String(sheet.data?.[r]?.[c] ?? "");
    if (!raw.startsWith("=")) return raw;
    const expr = raw.slice(1).trim();
    const nextVisited = new Set(visited);
    nextVisited.add(key);

    try {
      const resolveVal = tok => {
        const clean = tok.trim();
        const ref = parseCellRef(clean);
        if (ref) return evalCell(sheet, ref.r, ref.c, nextVisited);
        return clean.replace(/^["']|["']$/g, "");
      };

      const ifMatch = /^IF\(\s*([^,]+?)\s*(>=|<=|!=|<>|=|>|<)\s*([^,]+?)\s*,\s*([^,]+?)\s*,\s*([^)]+?)\s*\)$/i.exec(expr);
      if (ifMatch) {
        const left = resolveVal(ifMatch[1]);
        const op = ifMatch[2];
        const right = resolveVal(ifMatch[3]);
        const ln = parseFloat(left), rn = parseFloat(right);
        const bothNum = !Number.isNaN(ln) && !Number.isNaN(rn);
        const a = bothNum ? ln : left, b = bothNum ? rn : right;
        let cond = false;
        if (op === ">") cond = a > b;
        else if (op === "<") cond = a < b;
        else if (op === ">=") cond = a >= b;
        else if (op === "<=") cond = a <= b;
        else if (op === "=" || op === "==") cond = a == b;
        else if (op === "!=" || op === "<>") cond = a != b;
        return String(resolveVal(cond ? ifMatch[4] : ifMatch[5]));
      }

      const resolvedFn = expr.replace(/(SUM|AVERAGE|AVG|MIN|MAX|COUNTA|COUNT)\(([A-Z]+\d+):([A-Z]+\d+)\)/gi, (_, fn, a, b) => {
        const p1 = parseCellRef(a), p2 = parseCellRef(b);
        if (!p1 || !p2) return "0";
        const rMin = Math.min(p1.r, p2.r), rMax = Math.max(p1.r, p2.r);
        const cMin = Math.min(p1.c, p2.c), cMax = Math.max(p1.c, p2.c);
        const nums = [];
        let nonEmpty = 0;
        for (let rr = rMin; rr <= rMax; rr++) {
          for (let cc = cMin; cc <= cMax; cc++) {
            const rawVal = String(evalCell(sheet, rr, cc, nextVisited) ?? "").trim();
            if (rawVal !== "") nonEmpty++;
            const v = parseFloat(rawVal);
            if (!Number.isNaN(v)) nums.push(v);
          }
        }
        const f = fn.toUpperCase();
        if (f === "COUNTA") return String(nonEmpty);
        if (f === "COUNT") return String(nums.length);
        if (!nums.length) return "0";
        if (f === "SUM") return String(nums.reduce((x, y) => x + y, 0));
        if (f === "AVERAGE" || f === "AVG") return String(nums.reduce((x, y) => x + y, 0) / nums.length);
        if (f === "MIN") return String(Math.min(...nums));
        if (f === "MAX") return String(Math.max(...nums));
        return "0";
      }).replace(/ROUND\(([^,]+),\s*(\d+)\)/gi, (_, inner, d) => {
        const v = parseFloat(resolveVal(inner));
        return Number.isNaN(v) ? "0" : Number(v.toFixed(Number(d))).toString();
      });

      const resolvedRefs = resolvedFn.replace(/\b([A-Z]+\d+)\b/gi, m => {
        const p = parseCellRef(m);
        if (!p || p.r < 0 || p.c < 0 || p.r >= sheet.data.length || p.c >= (sheet.data[0]?.length || 0)) return "0";
        const v = parseFloat(evalCell(sheet, p.r, p.c, nextVisited));
        return Number.isNaN(v) ? "0" : String(v);
      });

      if (!/^[0-9+\-*/().\s]+$/.test(resolvedRefs)) return "#ERR";
      const val = Function(`"use strict"; return (${resolvedRefs});`)();
      if (typeof val === "number" && Number.isFinite(val)) {
        return Number.isInteger(val) ? String(val) : String(Number(val.toFixed(4)));
      }
      return "#ERR";
    } catch {
      return "#ERR";
    }
  }

  // Clean URL Router (/table/<id> without /g/ or /t/)
  function getGridBasePath() {
    if (window.location.protocol === "file:") return "";
    const p = window.location.pathname || "/";
    if (/^\/table(?:\/|$)/i.test(p)) return p.slice(0, 6);
    const host = window.location.hostname.toLowerCase();
    if (host.endsWith("github.io")) {
      const segs = p.split("/").filter(Boolean);
      return segs.length ? `/${segs[0]}` : "/table";
    }
    return "";
  }

  function applyInitialGridRoute() {
    try {
      const spaRedirect = sessionStorage.getItem("codev_table_spa_redirect");
      if (spaRedirect) {
        sessionStorage.removeItem("codev_table_spa_redirect");
        history.replaceState(null, "", spaRedirect);
      }
    } catch {}
    if (window.location.protocol === "file:") return;
    const base = getGridBasePath();
    let rel = window.location.pathname || "/";
    if (base && rel.toLowerCase().startsWith(base.toLowerCase())) {
      rel = rel.slice(base.length) || "/";
    }
    const clean = rel.replace(/^\/+|\/+$/g, "");
    if (!clean || ["index.html", "404.html"].includes(clean.toLowerCase())) return;
    if (clean.toLowerCase() === "all") { currentMode = "all"; return; }
    if (clean.toLowerCase() === "starred") { currentMode = "starred"; return; }
    const slug = decodeURIComponent(clean.replace(/^(?:g|t)\//i, ""));
    const match = sheets.find(s => String(s.id) === slug);
    if (match) {
      activeSheetId = match.id;
      currentMode = "editor";
    }
  }

  function syncGridRoute(push = true) {
    if (window.location.protocol === "file:") return;
    try {
      const base = getGridBasePath();
      let nextUrl = `${base}/`;
      if (currentMode === "all") nextUrl = `${base}/all`;
      else if (currentMode === "starred") nextUrl = `${base}/starred`;
      else if (currentMode === "editor" && activeSheetId) nextUrl = `${base}/${encodeURIComponent(activeSheetId)}`;
      if (window.location.pathname !== nextUrl) {
        history[push ? "pushState" : "replaceState"]({ mode: currentMode, sheetId: activeSheetId }, "", nextUrl);
      }
    } catch {}
  }

  // View switching
  function setViewMode(mode, sync = false, updateUrl = true) {
    currentMode = mode;
    localStorage.setItem("tablehub_view_mode", currentMode);
    if (sync) {
      localStorage.setItem("tablehub_state_updated_at", String(Date.now()));
      window.TableCloudSync?.pushState();
    }
    document.getElementById("navAllTablesBtn")?.classList.toggle("active", mode === "all");
    document.getElementById("navStarredBtn")?.classList.toggle("active", mode === "starred");

    if (!sheets.length && mode === "editor") {
      if (emptyWorkspaceView) emptyWorkspaceView.hidden = false;
      allTablesView.hidden = true;
      tableEditorView.hidden = true;
    } else if (mode === "all" || mode === "starred") {
      if (emptyWorkspaceView) emptyWorkspaceView.hidden = true;
      allTablesView.hidden = false;
      tableEditorView.hidden = true;
      renderAllTablesOverview();
    } else {
      if (emptyWorkspaceView) emptyWorkspaceView.hidden = true;
      allTablesView.hidden = true;
      tableEditorView.hidden = false;
      renderGrid();
    }
    if (updateUrl) syncGridRoute(Boolean(sync));
    renderSheetsNav();
  }

  function renderSheetsNav() {
    const countAllEl = document.getElementById("countAll");
    const countStarredEl = document.getElementById("countStarred");
    if (countAllEl) countAllEl.textContent = String(sheets.length);
    if (countStarredEl) countStarredEl.textContent = String(sheets.filter(s => s.starred).length);

    if (sidebarSheetsList) {
      sidebarSheetsList.innerHTML = sheets.map(s => {
        const r = s.data?.length || 0;
        const c = s.data?.[0]?.length || 0;
        return `
        <div class="sheet-nav-row ${currentMode === "editor" && s.id === activeSheetId ? "active" : ""}" data-sheet-id="${s.id}">
          <span class="sheet-nav-title">
            <img src="images/logo.svg?v=7" alt="" class="mini-grid-logo" />
            <span>${escapeHtml(s.name)}</span>
          </span>
          <span class="sheet-dims-pill">${r}×${c}</span>
          <button type="button" class="sheet-more-btn" data-more-sheet="${s.id}" title="${escapeHtml(t("tipOptions"))}" aria-label="${escapeHtml(t("tipOptions"))}">
            <i class="fa-solid fa-ellipsis"></i>
          </button>
        </div>
      `; }).join("");
    }
  }

  function renderAllTablesOverview() {
    const isStarred = currentMode === "starred";
    const overviewTitle = document.getElementById("overviewTitle");
    const overviewSub = document.getElementById("overviewSubtitle");
    if (overviewTitle) overviewTitle.textContent = isStarred ? t("starred") : t("allGrids");
    if (overviewSub) overviewSub.textContent = isStarred ? t("starredSubtitle") : t("overviewSubtitle");
    const list = isStarred ? sheets.filter(s => s.starred) : sheets;

    if (!list.length) {
      tablesCardsGrid.innerHTML = `
        <div class="empty-overview-box">
          <div class="empty-icon-box">
            <svg class="square-pen-icon" viewBox="0 0 24 24"><path d="M11 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V13"/><path d="M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z"/></svg>
          </div>
          <h3>${escapeHtml(isStarred ? t("noStarredYet") : t("noTablesYet"))}</h3>
          <p style="color:var(--text-muted);font-size:0.88rem;max-width:360px;margin:0;">${escapeHtml(t("createFirstDesc"))}</p>
          <button type="button" class="primary-cta-btn" id="emptyCreateTableBtn">
            <svg class="square-pen-icon" viewBox="0 0 24 24"><path d="M11 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V13"/><path d="M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z"/></svg>
            <span>${escapeHtml(t("newGrid"))}</span>
          </button>
        </div>`;
      document.getElementById("emptyCreateTableBtn")?.addEventListener("click", () => createNewSheet());
      return;
    }

    tablesCardsGrid.innerHTML = list.map(s => {
      const rCount = s.data.length;
      const cCount = s.data[0]?.length || 1;
      const previewRows = s.data.slice(0, 3).map((row, rIdx) =>
        `<tr>${row.slice(0, 4).map((_, cIdx) => `<td>${escapeHtml(evalCell(s, rIdx, cIdx) || "—")}</td>`).join("")}</tr>`
      ).join("");
      return `
        <div class="table-overview-card ${s.id === activeSheetId ? "is-active" : ""}" data-open-sheet="${s.id}">
          <div class="toc-head">
            <div class="toc-title-wrap">
              <span class="toc-title">${escapeHtml(s.name)}</span>
              <span class="toc-dims">${rCount} × ${cCount}</span>
            </div>
            <div class="toc-actions">
              <button type="button" class="icon-btn" data-toggle-star="${s.id}" title="${escapeHtml(s.starred ? t("unstarGrid") : t("starGrid"))}">
                <i class="${s.starred ? "fa-solid" : "fa-regular"} fa-star" style="${s.starred ? "color:#f59e0b" : ""}"></i>
              </button>
              <button type="button" class="icon-btn" data-more-sheet="${s.id}" title="${escapeHtml(t("tipOptions"))}">
                <i class="fa-solid fa-ellipsis"></i>
              </button>
            </div>
          </div>
          <table class="toc-preview-table"><tbody>${previewRows}</tbody></table>
        </div>`;
    }).join("");
  }

  function updateFormulaBarAndToolbar() {
    const s = getActiveSheet();
    if (!s) return;
    const { rMin, rMax, cMin, cMax } = getRange();
    const ref = (rMin === rMax && cMin === cMax)
      ? `${colLabel(cMin)}${rMin + 1}`
      : `${colLabel(cMin)}${rMin + 1}:${colLabel(cMax)}${rMax + 1}`;
    if (cellRefBadge) cellRefBadge.textContent = ref;
    if (formulaInput && document.activeElement !== formulaInput) {
      formulaInput.value = String(s.data?.[selected.r]?.[selected.c] ?? "");
    }
    const fmt = s.formats?.[`${selected.r},${selected.c}`] || {};
    document.getElementById("boldBtn")?.classList.toggle("active", Boolean(fmt.bold));
    document.getElementById("italicBtn")?.classList.toggle("active", Boolean(fmt.italic));
    document.querySelectorAll("[data-align]").forEach(b => b.classList.toggle("active", fmt.align === b.dataset.align));
  }

  function refreshSelectionClasses() {
    const { rMin, rMax, cMin, cMax } = getRange();
    const multi = rMin !== rMax || cMin !== cMax;
    sheetTbody.querySelectorAll("td.sheet-cell").forEach(td => {
      const r = Number(td.dataset.r), c = Number(td.dataset.c);
      const inR = r >= rMin && r <= rMax && c >= cMin && c <= cMax;
      td.classList.toggle("is-selected", !multi && r === selected.r && c === selected.c);
      td.classList.toggle("in-range", multi && inR);
      td.classList.toggle("range-top", multi && inR && r === rMin);
      td.classList.toggle("range-bottom", multi && inR && r === rMax);
      td.classList.toggle("range-left", multi && inR && c === cMin);
      td.classList.toggle("range-right", multi && inR && c === cMax);
    });
    sheetThead.querySelectorAll("th.col-header-th").forEach(th => {
      const c = Number(th.dataset.col);
      th.classList.toggle("active-col", c >= cMin && c <= cMax);
    });
    sheetTbody.querySelectorAll("td.row-header-td").forEach(td => {
      const r = Number(td.dataset.row);
      td.classList.toggle("active-row", r >= rMin && r <= rMax);
    });
    updateFormulaBarAndToolbar();
  }

  const WEEKDAY_TOKENS = [
    ["sunday", "sun", "الأحد", "الاحد"],
    ["monday", "mon", "الإثنين", "الاثنين"],
    ["tuesday", "tue", "الثلاثاء"],
    ["wednesday", "wed", "الأربعاء", "الاربعاء"],
    ["thursday", "thu", "الخميس"],
    ["friday", "fri", "الجمعة", "الجمعه"],
    ["saturday", "sat", "السبت"]
  ];

  function isTodayLabel(val) {
    const clean = String(val || "").trim().toLowerCase();
    if (!clean) return false;
    const todayIdx = new Date().getDay(); // 0=Sun..6=Sat
    return WEEKDAY_TOKENS[todayIdx].some(tok => clean === tok || clean.startsWith(tok + " "));
  }

  function renderGrid() {
    const s = getActiveSheet();
    if (!s) return;
    const rows = s.data.length;
    const cols = s.data[0]?.length || 1;
    const { rMin, rMax, cMin, cMax } = getRange();
    const multi = rMin !== rMax || cMin !== cMax;
    if (sheetTitleInput && document.activeElement !== sheetTitleInput) sheetTitleInput.value = s.name;
    if (sheetDimsBadge) sheetDimsBadge.textContent = `${rows} × ${cols}`;

    const cornerLabel = s.cornerLabel || "";
    const isNarrow = window.innerWidth <= 900;
    const maxFitCols = isNarrow ? 6 : 10;
    const fitToViewport = cols <= maxFitCols;
    const hasLongRowHdr = (s.rowHeaders || []).some(h => String(h).length > 3) || cornerLabel.length > 3;
    const cornerPx = hasLongRowHdr ? (isNarrow ? 84 : 122) : (isNarrow ? 44 : 58);
    const sheetTableEl = document.querySelector(".sheet-table");
    sheetTableEl?.classList.toggle("sheet-table-scroll", !fitToViewport);

    const totalColW = Array.from({ length: cols }, (_, c) => s.colWidths?.[c] || 165).reduce((a, b) => a + b, 0) || cols * 165;
    let thHtml = `<tr><th class="sheet-corner-th" id="sheetCornerTh" style="width:${cornerPx}px;" title="${escapeHtml(t("tipDblRenameCorner"))}">${escapeHtml(cornerLabel)}</th>`;
    for (let c = 0; c < cols; c++) {
      const w = s.colWidths?.[c] || 165;
      const hdr = s.colHeaders?.[c] ?? colLabel(c);
      const isColActive = c >= cMin && c <= cMax ? "active-col" : "";
      const isSorted = sortState.col === c;
      const sortIcon = isSorted ? (sortState.asc ? "fa-arrow-up-short-wide" : "fa-arrow-down-wide-short") : "fa-arrow-down-wide-short";
      const minW = isNarrow ? 78 : 110;
      const colStyle = fitToViewport
        ? `width:${((w / totalColW) * 100).toFixed(2)}%;`
        : `width:${Math.max(minW, w)}px;min-width:${minW}px;`;
      thHtml += `<th class="col-header-th ${isColActive}" data-col="${c}" style="${colStyle}" title="${escapeHtml(t("tipDblRenameCol"))}">
        <div class="col-header-inner">
          <span class="col-header-label">${escapeHtml(hdr)}</span>
          <button type="button" class="col-sort-btn ${isSorted ? "is-sorted" : ""}" data-sort-col="${c}" title="${escapeHtml(t("tipSortCol"))}">
            <i class="fa-solid ${sortIcon}"></i>
          </button>
        </div>
        <span class="col-resize-handle" data-resize-col="${c}"></span>
      </th>`;
    }
    thHtml += "</tr>";
    sheetThead.innerHTML = thHtml;

    let tbHtml = "";
    for (let r = 0; r < rows; r++) {
      const isRowActive = r >= rMin && r <= rMax ? "active-row" : "";
      const rHdr = s.rowHeaders?.[r] ?? String(r + 1);
      const rowIsToday = isTodayLabel(rHdr) || isTodayLabel(s.data?.[r]?.[0]);
      tbHtml += `<tr class="${rowIsToday ? "is-today-row" : ""}"><td class="row-header-td ${isRowActive}" data-row="${r}" title="${escapeHtml(t("tipDblRenameRow"))}">${escapeHtml(rHdr)}</td>`;
      for (let c = 0; c < cols; c++) {
        const displayVal = evalCell(s, r, c);
        const inR = r >= rMin && r <= rMax && c >= cMin && c <= cMax;
        const isSel = !multi && r === selected.r && c === selected.c;
        const rangeCls = multi && inR
          ? `in-range ${r === rMin ? "range-top" : ""} ${r === rMax ? "range-bottom" : ""} ${c === cMin ? "range-left" : ""} ${c === cMax ? "range-right" : ""}`
          : "";
        const fmt = s.formats?.[`${r},${c}`] || {};
        const sched = s.schedules?.[`${r},${c}`] || null;
        const todayIso = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; })();
        const isCellToday = Boolean((sched?.date && sched.date === todayIso) || isTodayLabel(displayVal));
        const styleParts = [];
        if (fmt.bold) styleParts.push("font-weight:700");
        if (fmt.italic) styleParts.push("font-style:italic");
        if (fmt.align) styleParts.push(`justify-content:${fmt.align === "center" ? "center" : (fmt.align === "right" ? "flex-end" : "flex-start")};text-align:${fmt.align}`);
        if (fmt.color) styleParts.push(`color:${fmt.color}`);
        const tdStyle = fmt.bg ? `style="background:${fmt.bg};"` : "";
        const alarmBadge = sched?.date
          ? `<span class="cell-alarm-tag" title="${escapeHtml(`${sched.date}${sched.time ? " " + sched.time : ""}`)}"><i class="fa-${sched.alarm ? "solid" : "regular"} fa-bell"></i>${sched.time ? ` ${escapeHtml(sched.time)}` : ""}</span>`
          : "";

        tbHtml += `<td class="sheet-cell ${isSel ? "is-selected" : ""} ${isCellToday ? "cell-today-alert" : ""} ${rangeCls}" data-r="${r}" data-c="${c}" ${tdStyle}>
          <div class="cell-display" style="${styleParts.join(";")}">${escapeHtml(displayVal)}${alarmBadge}</div>
        </td>`;
      }
      tbHtml += "</tr>";
    }
    sheetTbody.innerHTML = tbHtml;
    updateFormulaBarAndToolbar();
  }

  function startEditCell(r, c, initialChar = null) {
    const td = sheetTbody.querySelector(`td[data-r="${r}"][data-c="${c}"]`);
    if (!td) return;
    const s = getActiveSheet();
    editingCell = { r, c };
    const currentRaw = String(s.data[r][c] ?? "");
    const input = document.createElement("input");
    input.type = "text";
    input.className = "cell-editor-input";
    input.value = initialChar !== null ? initialChar : currentRaw;
    td.innerHTML = "";
    td.appendChild(input);
    input.focus();
    if (initialChar === null) input.select();

    const commit = (moveDir = null) => {
      if (!editingCell) return;
      const newVal = input.value;
      editingCell = null;
      if (newVal !== currentRaw) {
        pushUndo();
        s.data[r][c] = newVal;
        saveState();
      }
      if (moveDir === "down" && r + 1 < s.data.length) setSingleSelection(r + 1, c);
      else if (moveDir === "right" && c + 1 < s.data[0].length) setSingleSelection(r, c + 1);
      renderGrid();
    };

    input.addEventListener("blur", () => commit());
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); commit("down"); }
      else if (e.key === "Tab") { e.preventDefault(); commit("right"); }
      else if (e.key === "Escape") { editingCell = null; renderGrid(); }
    });
  }

  function startEditCorner() {
    const th = document.getElementById("sheetCornerTh");
    const s = getActiveSheet();
    if (!th || !s) return;
    const current = s.cornerLabel || "";
    editingCell = { corner: true };
    const input = document.createElement("input");
    input.type = "text";
    input.className = "col-header-input";
    input.value = current;
    th.innerHTML = "";
    th.appendChild(input);
    input.focus();
    input.select();

    const commit = () => {
      if (!editingCell) return;
      const nextVal = input.value.trim();
      editingCell = null;
      if (nextVal !== current) {
        pushUndo();
        s.cornerLabel = nextVal;
        saveState();
      }
      renderGrid();
    };
    input.addEventListener("blur", commit);
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); commit(); }
      else if (e.key === "Escape") { editingCell = null; renderGrid(); }
    });
  }

  function startEditColHeader(c) {
    const th = sheetThead.querySelector(`th[data-col="${c}"]`);
    if (!th) return;
    const s = getActiveSheet();
    const current = s.colHeaders?.[c] ?? colLabel(c);
    editingCell = { headerCol: c };
    const input = document.createElement("input");
    input.type = "text";
    input.className = "col-header-input";
    input.value = current;
    th.innerHTML = "";
    th.appendChild(input);
    input.focus();
    input.select();

    const commit = () => {
      if (!editingCell) return;
      const nextVal = input.value.trim() || colLabel(c);
      editingCell = null;
      if (nextVal !== current) {
        pushUndo();
        if (!Array.isArray(s.colHeaders)) s.colHeaders = Array.from({ length: s.data[0].length }, (_, i) => colLabel(i));
        s.colHeaders[c] = nextVal;
        saveState();
      }
      renderGrid();
    };
    input.addEventListener("blur", commit);
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); commit(); }
      else if (e.key === "Escape") { editingCell = null; renderGrid(); }
    });
  }

  function startEditRowHeader(r) {
    const td = sheetTbody.querySelector(`td.row-header-td[data-row="${r}"]`);
    if (!td) return;
    const s = getActiveSheet();
    const current = s.rowHeaders?.[r] ?? String(r + 1);
    editingCell = { headerRow: r };
    const input = document.createElement("input");
    input.type = "text";
    input.className = "row-header-input";
    input.value = current;
    td.innerHTML = "";
    td.appendChild(input);
    input.focus();
    input.select();

    const commit = () => {
      if (!editingCell) return;
      const nextVal = input.value.trim() || String(r + 1);
      editingCell = null;
      if (nextVal !== current) {
        pushUndo();
        if (!Array.isArray(s.rowHeaders)) s.rowHeaders = Array.from({ length: s.data.length }, (_, i) => String(i + 1));
        s.rowHeaders[r] = nextVal;
        saveState();
      }
      renderGrid();
    };
    input.addEventListener("blur", commit);
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); commit(); }
      else if (e.key === "Escape") { editingCell = null; renderGrid(); }
    });
  }

  // Cell & Header Events (including multi-cell drag selection!)
  sheetTbody.addEventListener("mousedown", e => {
    if (e.button !== 0 || editingCell) return;
    const td = e.target.closest("td.sheet-cell");
    if (!td) return;
    const r = Number(td.dataset.r), c = Number(td.dataset.c);
    if (e.shiftKey) {
      selFocus = { r, c };
    } else {
      setSingleSelection(r, c);
      isSelectingRange = true;
    }
    refreshSelectionClasses();
  });
  sheetTbody.addEventListener("mousemove", e => {
    if (!isSelectingRange) return;
    const td = e.target.closest("td.sheet-cell");
    if (!td) return;
    const r = Number(td.dataset.r), c = Number(td.dataset.c);
    if (selFocus.r !== r || selFocus.c !== c) {
      selFocus = { r, c };
      refreshSelectionClasses();
    }
  });
  window.addEventListener("mouseup", () => { isSelectingRange = false; });

  sheetTbody.addEventListener("dblclick", e => {
    const rHdr = e.target.closest("td.row-header-td");
    if (rHdr) { startEditRowHeader(Number(rHdr.dataset.row)); return; }
    const td = e.target.closest("td.sheet-cell");
    if (td) startEditCell(Number(td.dataset.r), Number(td.dataset.c));
  });
  const cellMenuMain = document.getElementById("cellMenuMain");
  const cellMenuInsert = document.getElementById("cellMenuInsert");
  const cellMenuDelete = document.getElementById("cellMenuDelete");
  function setCellMenuView(view) {
    if (!cellContextMenu) return;
    cellContextMenu.dataset.view = view;
    if (cellMenuMain) cellMenuMain.hidden = view !== "main";
    if (cellMenuInsert) cellMenuInsert.hidden = view !== "insert";
    if (cellMenuDelete) cellMenuDelete.hidden = view !== "delete";
  }

  async function copySelectionToClipboard(sheet) {
    if (!sheet) return;
    const { rMin, rMax, cMin, cMax } = getRange();
    const lines = [];
    for (let rr = rMin; rr <= rMax; rr++) {
      const colsArr = [];
      for (let cc = cMin; cc <= cMax; cc++) colsArr.push(evalCell(sheet, rr, cc));
      lines.push(colsArr.join("\t"));
    }
    const text = lines.join("\n");
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("no-clipboard");
      }
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      ta.remove();
    }
    showToast(t("copied"));
  }

  sheetTbody.addEventListener("contextmenu", e => {
    const td = e.target.closest("td.sheet-cell");
    if (!td) return;
    e.preventDefault();
    const r = Number(td.dataset.r), c = Number(td.dataset.c);
    const curRange = getRange();
    if (r < curRange.rMin || r > curRange.rMax || c < curRange.cMin || c > curRange.cMax) setSingleSelection(r, c);
    cellContextCoords = { r, c };
    refreshSelectionClasses();

    const { rMin, rMax, cMin, cMax } = getRange();
    const selCount = (rMax - rMin + 1) * (cMax - cMin + 1);
    const isMulti = selCount > 1;
    const copyLabelEl = document.getElementById("ctxCopyLabel");
    const quickClearBtn = document.getElementById("ctxQuickClearBtn");
    const quickClearLabel = document.getElementById("ctxQuickClearLabel");
    if (copyLabelEl) copyLabelEl.textContent = isMulti ? `${t("copyCell")} (${selCount})` : t("copyCell");
    if (quickClearBtn) quickClearBtn.hidden = !isMulti;
    if (quickClearLabel) quickClearLabel.textContent = isMulti ? `${t("clearCell")} (${selCount})` : t("clearCell");

    setCellMenuView("main");
    cellContextMenu.hidden = false;
    const x = Math.min(e.clientX, window.innerWidth - 225);
    const y = Math.min(e.clientY, window.innerHeight - 230);
    cellContextMenu.style.left = `${x}px`;
    cellContextMenu.style.top = `${y}px`;
  });

  cellContextMenu?.addEventListener("click", async e => {
    if (e.target.closest("#ctxOpenInsertBtn")) { e.stopPropagation(); setCellMenuView("insert"); return; }
    if (e.target.closest("#ctxOpenDeleteBtn")) { e.stopPropagation(); setCellMenuView("delete"); return; }
    const backBtn = e.target.closest("[data-ctx-back]");
    if (backBtn) { e.stopPropagation(); setCellMenuView(backBtn.dataset.ctxBack); return; }

    const btn = e.target.closest("[data-cell-act]");
    if (!btn || !cellContextCoords) return;
    const act = btn.dataset.cellAct;
    const s = getActiveSheet();
    if (!s) return;
    const { r, c } = cellContextCoords;
    const { rMin, rMax, cMin, cMax } = getRange();
    cellContextMenu.hidden = true;
    setCellMenuView("main");

    if (act === "copyCell") {
      await copySelectionToClipboard(s);
      return;
    }
    if (act === "scheduleCell") {
      openCellScheduleModal(r, c);
      return;
    }

    if (act === "deleteRow" && s.data.length > 1) {
      pushUndo();
      let delStart = rMin;
      let delCount = rMax - rMin + 1;
      if (s.data.length - delCount < 1) delCount = s.data.length - 1;
      if (delCount > 0) {
        s.data.splice(delStart, delCount);
        s.rowHeaders.splice(delStart, delCount);
        if (selected.r >= s.data.length) setSingleSelection(s.data.length - 1, selected.c);
        saveState();
        renderGrid();
        showToast(t("rowRemoved"), true);
      }
      return;
    }
    if (act === "deleteCol" && s.data[0].length > 1) {
      pushUndo();
      let delStart = cMin;
      let delCount = cMax - cMin + 1;
      if (s.data[0].length - delCount < 1) delCount = s.data[0].length - 1;
      if (delCount > 0) {
        s.data.forEach(row => row.splice(delStart, delCount));
        s.colWidths.splice(delStart, delCount);
        s.colHeaders.splice(delStart, delCount);
        if (selected.c >= s.data[0].length) setSingleSelection(selected.r, s.data[0].length - 1);
        saveState();
        renderGrid();
        showToast(t("colRemoved"), true);
      }
      return;
    }

    pushUndo();
    if (act === "clearCell") {
      forEachSelectedCell((rr, cc) => { s.data[rr][cc] = ""; });
    } else if (act === "clearFormat") {
      forEachSelectedCell((rr, cc) => { delete s.formats?.[`${rr},${cc}`]; });
    } else if (act === "insertRowAbove") {
      s.data.splice(r, 0, new Array(s.data[0].length).fill(""));
      s.rowHeaders.splice(r, 0, String(s.data.length));
    } else if (act === "insertRowBelow") {
      s.data.splice(r + 1, 0, new Array(s.data[0].length).fill(""));
      s.rowHeaders.splice(r + 1, 0, String(s.data.length));
    } else if (act === "insertColLeft") {
      s.data.forEach(row => row.splice(c, 0, ""));
      s.colWidths.splice(c, 0, 165);
      s.colHeaders.splice(c, 0, colLabel(s.data[0].length - 1));
    } else if (act === "insertColRight") {
      s.data.forEach(row => row.splice(c + 1, 0, ""));
      s.colWidths.splice(c + 1, 0, 165);
      s.colHeaders.splice(c + 1, 0, colLabel(s.data[0].length - 1));
    }
    saveState();
    renderGrid();
  });

  let resizing = null;
  sheetThead.addEventListener("dblclick", e => {
    if (e.target.closest("[data-resize-col]") || e.target.closest("[data-sort-col]")) return;
    if (e.target.closest("#sheetCornerTh")) { startEditCorner(); return; }
    const th = e.target.closest("th.col-header-th");
    if (th) startEditColHeader(Number(th.dataset.col));
  });
  sheetThead.addEventListener("mousedown", e => {
    const handle = e.target.closest("[data-resize-col]");
    if (handle) {
      e.stopPropagation();
      const col = Number(handle.dataset.resizeCol);
      const s = getActiveSheet();
      const thEl = sheetThead.querySelector(`th[data-col="${col}"]`);
      const renderedW = thEl ? thEl.getBoundingClientRect().width : (s.colWidths[col] || 165);
      resizing = { col, startX: e.clientX, startW: renderedW, preSnap: snapshotSheet(s) };
      if (!document.querySelector(".sheet-table")?.classList.contains("sheet-table-scroll")) {
        sheetThead.querySelectorAll("th.col-header-th").forEach(el => {
          s.colWidths[Number(el.dataset.col)] = Math.round(el.getBoundingClientRect().width);
        });
      }
      return;
    }
    const sortBtn = e.target.closest("[data-sort-col]");
    if (sortBtn) {
      e.stopPropagation();
      const col = Number(sortBtn.dataset.sortCol);
      const s = getActiveSheet();
      if (s.data.length <= 1) return;
      pushUndo();
      sortState.asc = sortState.col === col ? !sortState.asc : true;
      sortState.col = col;
      s.data.sort((a, b) => {
        const va = String(a[col] ?? ""), vb = String(b[col] ?? "");
        if (!va && !vb) return 0;
        if (!va) return 1;
        if (!vb) return -1;
        const na = parseFloat(va), nb = parseFloat(vb);
        if (!Number.isNaN(na) && !Number.isNaN(nb)) return sortState.asc ? na - nb : nb - na;
        return sortState.asc ? va.localeCompare(vb) : vb.localeCompare(va);
      });
      saveState();
      renderGrid();
    }
  });
  window.addEventListener("mousemove", e => {
    if (!resizing) return;
    const s = getActiveSheet();
    const diff = (document.documentElement.dir === "rtl" ? -1 : 1) * (e.clientX - resizing.startX);
    s.colWidths[resizing.col] = Math.max(70, Math.min(540, Math.round(resizing.startW + diff)));
    const tableEl = document.querySelector(".sheet-table");
    if (tableEl && !tableEl.classList.contains("sheet-table-scroll")) {
      const total = s.colWidths.reduce((a, b) => a + (b || 165), 0) || 1;
      sheetThead.querySelectorAll("th.col-header-th").forEach(el => {
        const w = s.colWidths[Number(el.dataset.col)] || 165;
        el.style.width = `${((w / total) * 100).toFixed(2)}%`;
      });
    } else {
      const th = sheetThead.querySelector(`th[data-col="${resizing.col}"]`);
      if (th) {
        th.style.width = `${s.colWidths[resizing.col]}px`;
        th.style.minWidth = `${s.colWidths[resizing.col]}px`;
      }
    }
  });
  window.addEventListener("mouseup", () => {
    if (resizing) {
      const s = getActiveSheet();
      if ((s.colWidths[resizing.col] || 165) !== resizing.startW) pushUndo(resizing.preSnap);
      resizing = null;
      saveState();
    }
  });

  // Keyboard navigation + shortcuts
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchModal();
      return;
    }
    if (e.key === "Escape") {
      if (!searchModal.hidden) closeSearchModal();
      if (!sheetContextMenu.hidden) sheetContextMenu.hidden = true;
      if (!cellContextMenu.hidden) { cellContextMenu.hidden = true; setCellMenuView("main"); }
      if (fxPopover && !fxPopover.hidden) { fxPopover.hidden = true; fxToggleBtn?.classList.remove("active"); }
      if (!railPopover.hidden) railPopover.hidden = true;
      return;
    }
    if (editingCell || currentMode !== "editor") return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (!document.getElementById("settingsModal").hidden || !document.getElementById("authModal").hidden || !searchModal.hidden) return;

    const s = getActiveSheet();
    const maxR = s.data.length - 1;
    const maxC = (s.data[0]?.length || 1) - 1;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      document.getElementById(e.shiftKey ? "redoBtn" : "undoBtn").click();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") { e.preventDefault(); document.getElementById("redoBtn").click(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") { e.preventDefault(); document.getElementById("boldBtn").click(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "i") { e.preventDefault(); document.getElementById("italicBtn").click(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "c") {
      e.preventDefault();
      copySelectionToClipboard(s);
      return;
    }

    const moveSel = (nr, nc) => {
      if (e.shiftKey) { selFocus = { r: nr, c: nc }; }
      else { setSingleSelection(nr, nc); }
      refreshSelectionClasses();
      sheetTbody.querySelector(`td.sheet-cell[data-r="${nr}"][data-c="${nc}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
    };
    const cur = e.shiftKey ? selFocus : selected;
    const isRtl = document.documentElement.dir === "rtl";

    if (e.key === "ArrowDown") { e.preventDefault(); moveSel(Math.min(maxR, cur.r + 1), cur.c); }
    else if (e.key === "ArrowUp") { e.preventDefault(); moveSel(Math.max(0, cur.r - 1), cur.c); }
    else if (e.key === "ArrowRight") { e.preventDefault(); moveSel(cur.r, Math.max(0, Math.min(maxC, cur.c + (isRtl ? -1 : 1)))); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); moveSel(cur.r, Math.max(0, Math.min(maxC, cur.c + (isRtl ? 1 : -1)))); }
    else if (e.key === "Enter") { e.preventDefault(); startEditCell(selected.r, selected.c); }
    else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      pushUndo();
      forEachSelectedCell((rr, cc) => { s.data[rr][cc] = ""; });
      saveState();
      renderGrid();
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      startEditCell(selected.r, selected.c, e.key);
    }
  });

  document.addEventListener("paste", e => {
    if (editingCell || currentMode !== "editor") return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    const text = e.clipboardData?.getData("text/plain");
    if (!text) return;
    e.preventDefault();
    const s = getActiveSheet();
    const rows = text.replace(/\r/g, "").split("\n").map(line => line.split("\t"));
    pushUndo();
    const { rMin, cMin } = getRange();
    rows.forEach((colsArr, dr) => {
      const rr = rMin + dr;
      if (rr < s.data.length) {
        colsArr.forEach((val, dc) => {
          const cc = cMin + dc;
          if (cc < s.data[0].length) s.data[rr][cc] = val;
        });
      }
    });
    saveState();
    renderGrid();
  });

  // Compact fx Popover
  const fxToggleBtn = document.getElementById("fxToggleBtn");
  const fxPopover = document.getElementById("fxPopover");
  function openFxPopover() {
    if (!fxPopover || !fxToggleBtn) return;
    fxPopover.hidden = false;
    fxToggleBtn.classList.add("active");
    const rect = fxToggleBtn.getBoundingClientRect();
    const top = Math.min(rect.bottom + 8, window.innerHeight - fxPopover.offsetHeight - 16);
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - fxPopover.offsetWidth - 12));
    fxPopover.style.top = `${top}px`;
    fxPopover.style.left = `${left}px`;
    setTimeout(() => formulaInput?.focus(), 20);
  }
  fxToggleBtn?.addEventListener("click", e => {
    e.stopPropagation();
    if (fxPopover.hidden) openFxPopover();
    else { fxPopover.hidden = true; fxToggleBtn.classList.remove("active"); }
  });
  function applyFxInput() {
    const s = getActiveSheet();
    pushUndo();
    s.data[selected.r][selected.c] = formulaInput.value;
    saveState();
    fxPopover.hidden = true;
    fxToggleBtn?.classList.remove("active");
    renderGrid();
  }
  formulaInput?.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); applyFxInput(); }
    else if (e.key === "Escape") { fxPopover.hidden = true; fxToggleBtn?.classList.remove("active"); }
  });
  document.getElementById("fxApplyBtn")?.addEventListener("click", applyFxInput);
  fxPopover?.querySelectorAll(".fx-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      formulaInput.value = chip.dataset.fx || "";
      formulaInput.focus();
      const idx = formulaInput.value.indexOf("()");
      if (idx >= 0) formulaInput.setSelectionRange(idx + 1, idx + 1);
    });
  });

  // Formatting buttons (apply across entire selected range!)
  function applyRangeFormat(mutator, recordUndo = true) {
    const s = getActiveSheet();
    if (recordUndo) pushUndo();
    if (!s.formats) s.formats = {};
    forEachSelectedCell((r, c) => {
      const key = `${r},${c}`;
      const fmt = { ...(s.formats[key] || {}) };
      mutator(fmt, r, c);
      s.formats[key] = fmt;
    });
    saveState();
    renderGrid();
  }

  document.getElementById("boldBtn")?.addEventListener("click", () => {
    const s = getActiveSheet();
    const targetBold = !(s.formats?.[`${selected.r},${selected.c}`]?.bold);
    applyRangeFormat(f => { f.bold = targetBold; });
  });
  document.getElementById("italicBtn")?.addEventListener("click", () => {
    const s = getActiveSheet();
    const targetItalic = !(s.formats?.[`${selected.r},${selected.c}`]?.italic);
    applyRangeFormat(f => { f.italic = targetItalic; });
  });
  document.querySelectorAll("[data-align]").forEach(btn => {
    btn.addEventListener("click", () => {
      const s = getActiveSheet();
      const nextAlign = s.formats?.[`${selected.r},${selected.c}`]?.align === btn.dataset.align ? "" : btn.dataset.align;
      applyRangeFormat(f => { f.align = nextAlign; });
    });
  });

  // Fix Ctrl+Z on color pickers: push ONE snapshot per color pick session, NOT on every wheel drag pixel!
  function bindColorPicker(inputId, prop) {
    const el = document.getElementById(inputId);
    if (!el) return;
    let preSnap = null;
    const capture = () => { if (!preSnap) preSnap = snapshotSheet(getActiveSheet()); };
    el.addEventListener("pointerdown", capture);
    el.addEventListener("focus", capture);
    el.addEventListener("input", e => {
      capture();
      applyRangeFormat(f => { f[prop] = e.target.value; }, false);
    });
    const commitUndo = () => {
      if (preSnap) {
        pushUndo(preSnap);
        preSnap = null;
      }
    };
    el.addEventListener("change", commitUndo);
    el.addEventListener("blur", commitUndo);
  }
  bindColorPicker("cellTextColorInput", "color");
  bindColorPicker("cellBgColorInput", "bg");

  document.getElementById("clearCellFormatBtn")?.addEventListener("click", () => {
    const s = getActiveSheet();
    pushUndo();
    forEachSelectedCell((r, c) => { delete s.formats?.[`${r},${c}`]; });
    saveState();
    renderGrid();
  });

  // Undo / Redo
  document.getElementById("undoBtn")?.addEventListener("click", () => {
    const s = getActiveSheet();
    if (!undoStack.length || !s) return;
    redoStack.push(snapshotSheet(s));
    const prev = JSON.parse(undoStack.pop());
    Object.assign(s, prev);
    if (prev.selected) selected = prev.selected;
    selAnchor = prev.selAnchor || { ...selected };
    selFocus = prev.selFocus || { ...selected };
    saveState();
    renderSheetsNav();
    renderGrid();
  });
  document.getElementById("redoBtn")?.addEventListener("click", () => {
    const s = getActiveSheet();
    if (!redoStack.length || !s) return;
    undoStack.push(snapshotSheet(s));
    const next = JSON.parse(redoStack.pop());
    Object.assign(s, next);
    if (next.selected) selected = next.selected;
    selAnchor = next.selAnchor || { ...selected };
    selFocus = next.selFocus || { ...selected };
    saveState();
    renderSheetsNav();
    renderGrid();
  });

  // Add/Remove Rows & Cols
  document.getElementById("addRowBtn")?.addEventListener("click", () => {
    const s = getActiveSheet();
    if (!s) return;
    pushUndo();
    s.data.push(new Array(s.data[0].length).fill(""));
    s.rowHeaders.push(String(s.data.length));
    saveState();
    renderGrid();
  });
  document.getElementById("delRowBtn")?.addEventListener("click", () => {
    const s = getActiveSheet();
    if (!s || s.data.length <= 1) return;
    const removedRow = s.data.length - 1;
    pushUndo();
    s.data.pop();
    s.rowHeaders.pop();
    Object.keys(s.formats || {}).forEach(k => { if (Number(k.split(",")[0]) >= removedRow) delete s.formats[k]; });
    if (selected.r >= s.data.length) setSingleSelection(s.data.length - 1, selected.c);
    saveState();
    renderGrid();
    showToast(t("rowRemoved"), true);
  });
  document.getElementById("addColBtn")?.addEventListener("click", () => {
    const s = getActiveSheet();
    if (!s) return;
    pushUndo();
    const nextIdx = s.data[0].length;
    s.data.forEach(row => row.push(""));
    s.colWidths.push(165);
    s.colHeaders.push(colLabel(nextIdx));
    saveState();
    renderGrid();
  });
  document.getElementById("delColBtn")?.addEventListener("click", () => {
    const s = getActiveSheet();
    if (!s || s.data[0].length <= 1) return;
    const removedCol = s.data[0].length - 1;
    pushUndo();
    s.data.forEach(row => row.pop());
    s.colWidths.pop();
    s.colHeaders.pop();
    Object.keys(s.formats || {}).forEach(k => { if (Number(k.split(",")[1]) >= removedCol) delete s.formats[k]; });
    if (selected.c >= s.data[0].length) setSingleSelection(selected.r, s.data[0].length - 1);
    saveState();
    renderGrid();
    showToast(t("colRemoved"), true);
  });

  // Table creation, opening, starring, renaming, deleting (instant, no modal prompts)
  function createNewSheet() {
    const sh = makeDefaultSheet(null, `Grid ${sheets.length + 1}`);
    sheets.unshift(sh);
    activeSheetId = sh.id;
    setSingleSelection(0, 0);
    undoStack = [];
    redoStack = [];
    setViewMode("editor", true);
    saveState();
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
  }

  function openSheet(id) {
    activeSheetId = id;
    setSingleSelection(0, 0);
    undoStack = [];
    redoStack = [];
    setViewMode("editor", true);
    saveState();
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
  }

  function openSheetContextMenu(sheetId, triggerBtn) {
    contextTargetSheetId = sheetId;
    const s = sheets.find(x => x.id === sheetId);
    if (!s) return;
    document.getElementById("ctxStarSheetBtn").innerHTML = `<i class="${s.starred ? "fa-solid" : "fa-regular"} fa-star"></i> <span>${escapeHtml(s.starred ? t("unstarGrid") : t("starGrid"))}</span>`;
    sheetContextMenu.hidden = false;
    const rect = triggerBtn.getBoundingClientRect();
    sheetContextMenu.style.top = `${Math.min(rect.bottom + 6, window.innerHeight - 140)}px`;
    sheetContextMenu.style.left = `${Math.min(rect.left, window.innerWidth - 200)}px`;
  }

  document.getElementById("newSheetBtn")?.addEventListener("click", () => createNewSheet());
  document.getElementById("railNewSheetBtn")?.addEventListener("click", () => createNewSheet());
  document.getElementById("mobileNewSheetBtn")?.addEventListener("click", () => createNewSheet());
  document.getElementById("emptyHeroCreateBtn")?.addEventListener("click", () => createNewSheet());

  document.getElementById("navAllTablesBtn")?.addEventListener("click", () => {
    setViewMode("all", true);
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
  });
  document.getElementById("railAllTablesBtn")?.addEventListener("click", () => setViewMode("all", true));
  document.getElementById("navStarredBtn")?.addEventListener("click", () => {
    setViewMode("starred", true);
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
  });

  document.getElementById("toggleRecentBtn")?.addEventListener("click", e => {
    const btn = e.currentTarget;
    const exp = btn.getAttribute("aria-expanded") !== "false";
    btn.setAttribute("aria-expanded", String(!exp));
    sidebarSheetsList.classList.toggle("collapsed", exp);
  });

  sidebarSheetsList?.addEventListener("click", e => {
    const more = e.target.closest("[data-more-sheet]");
    if (more) { e.stopPropagation(); openSheetContextMenu(more.dataset.moreSheet, more); return; }
    const row = e.target.closest("[data-sheet-id]");
    if (row) openSheet(row.dataset.sheetId);
  });

  tablesCardsGrid?.addEventListener("click", e => {
    const more = e.target.closest("[data-more-sheet]");
    if (more) { e.stopPropagation(); openSheetContextMenu(more.dataset.moreSheet, more); return; }
    const star = e.target.closest("[data-toggle-star]");
    if (star) {
      e.stopPropagation();
      const s = sheets.find(x => x.id === star.dataset.toggleStar);
      if (s) { s.starred = !s.starred; saveState(); renderAllTablesOverview(); renderSheetsNav(); }
      return;
    }
    const card = e.target.closest("[data-open-sheet]");
    if (card) openSheet(card.dataset.openSheet);
  });

  document.getElementById("ctxRenameSheetBtn")?.addEventListener("click", () => {
    const s = sheets.find(x => x.id === contextTargetSheetId);
    sheetContextMenu.hidden = true;
    if (!s) return;
    openSheet(s.id);
    setTimeout(() => { sheetTitleInput?.focus(); sheetTitleInput?.select(); }, 40);
  });
  document.getElementById("ctxStarSheetBtn")?.addEventListener("click", () => {
    const s = sheets.find(x => x.id === contextTargetSheetId);
    sheetContextMenu.hidden = true;
    if (!s) return;
    s.starred = !s.starred;
    saveState();
    renderSheetsNav();
    if (currentMode === "editor") updateFormulaBarAndToolbar();
    else renderAllTablesOverview();
  });
  document.getElementById("ctxDeleteSheetBtn")?.addEventListener("click", () => {
    sheetContextMenu.hidden = true;
    sheets = sheets.filter(s => s.id !== contextTargetSheetId);
    if (activeSheetId === contextTargetSheetId) activeSheetId = sheets[0]?.id || "";
    saveState();
    renderSheetsNav();
    if (!sheets.length || currentMode === "editor") setViewMode("editor");
    else renderAllTablesOverview();
  });

  let titlePreSnap = null;
  sheetTitleInput?.addEventListener("focus", () => {
    const s = getActiveSheet();
    if (s) titlePreSnap = snapshotSheet(s);
  });
  sheetTitleInput?.addEventListener("input", () => {
    const s = getActiveSheet();
    if (!s) return;
    s.name = sheetTitleInput.value || "Untitled";
    saveState();
    renderSheetsNav();
  });
  sheetTitleInput?.addEventListener("blur", () => {
    const s = getActiveSheet();
    if (s && titlePreSnap && JSON.parse(titlePreSnap).name !== s.name) pushUndo(titlePreSnap);
    titlePreSnap = null;
  });

  // Centered Search Modal (Codev Note replica)
  function renderSearchModalResults(query) {
    const q = (query || "").trim().toLowerCase();
    searchResultsTitle.textContent = q ? t("matchingGrids") : t("recentGrids");
    const matches = sheets.filter(s => {
      if (!q) return true;
      if (s.name.toLowerCase().includes(q)) return true;
      return s.data.some((row, r) => row.some((_, c) => evalCell(s, r, c).toLowerCase().includes(q)));
    });
    if (!matches.length) {
      searchResults.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-subtle);font-size:0.86rem;">${escapeHtml(t("noMatches"))}</div>`;
      return;
    }
    searchResults.innerHTML = matches.map(s => `
      <button type="button" class="search-result-item" data-search-sheet="${s.id}">
        <span class="search-result-main">
          <img src="images/logo.svg?v=7" alt="" class="mini-grid-logo" />
          <span class="search-result-title">${escapeHtml(s.name)}</span>
        </span>
        <span class="search-result-sub">${s.data.length} × ${s.data[0]?.length || 1}</span>
      </button>
    `).join("");
  }
  function openSearchModal() {
    searchModal.hidden = false;
    searchModalInput.value = "";
    renderSearchModalResults("");
    setTimeout(() => searchModalInput.focus(), 30);
  }
  function closeSearchModal() { searchModal.hidden = true; }

  document.getElementById("openSearchBtn")?.addEventListener("click", openSearchModal);
  document.getElementById("railSearchBtn")?.addEventListener("click", openSearchModal);
  document.getElementById("closeSearchBtn")?.addEventListener("click", closeSearchModal);
  searchModal?.addEventListener("click", e => { if (e.target === searchModal) closeSearchModal(); });
  searchModalInput?.addEventListener("input", e => renderSearchModalResults(e.target.value));
  searchResults?.addEventListener("click", e => {
    const btn = e.target.closest("[data-search-sheet]");
    if (!btn) return;
    closeSearchModal();
    openSheet(btn.dataset.searchSheet);
  });

  // Rail Recents Popover
  document.getElementById("railRecentBtn")?.addEventListener("click", e => {
    e.stopPropagation();
    if (!railPopover.hidden) { railPopover.hidden = true; return; }
    railPopover.innerHTML = `
      <div class="rail-popover-title">${escapeHtml(t("recent"))}</div>
      ${sheets.map(s => `
        <button type="button" class="rail-popover-item ${s.id === activeSheetId ? "active" : ""}" data-rail-sheet="${s.id}">
          <img src="images/logo.svg?v=7" alt="" class="mini-grid-logo" />
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(s.name)}</span>
        </button>`).join("")}
    `;
    const rect = e.currentTarget.getBoundingClientRect();
    railPopover.hidden = false;
    railPopover.style.top = `${Math.max(12, Math.min(rect.top, window.innerHeight - railPopover.offsetHeight - 12))}px`;
  });
  railPopover?.addEventListener("click", e => {
    const btn = e.target.closest("[data-rail-sheet]");
    if (btn) { railPopover.hidden = true; openSheet(btn.dataset.railSheet); }
  });

  function updateHandlePosition() {
    if (!sidebarResizeHandle) return;
    const edge = document.body.classList.contains("sidebar-collapsed") ? 54 : sidebar.getBoundingClientRect().width;
    sidebarResizeHandle.style.insetInlineStart = `${edge}px`;
  }

  // Sidebar Drag-to-Resize & Drag-to-Collapse (works expanded AND collapsed!)
  function initSidebarResize() {
    if (!sidebarResizeHandle) return;
    const saved = Number(localStorage.getItem("tablehub_sidebar_width"));
    const minimum = 248, collapseThreshold = 130, collapsedWidth = 54;
    const initialWidth = Number.isFinite(saved) && saved >= minimum ? saved : 260;
    sidebar.style.width = `${initialWidth}px`;
    sidebar.style.flexBasis = `${initialWidth}px`;
    updateHandlePosition();

    let startX = 0, startW = initialWidth, lastValidW = initialWidth, dragging = false, startedCollapsed = false;
    const delta = (ev, origin) => document.documentElement.dir === "rtl" ? origin - ev.clientX : ev.clientX - origin;

    sidebarResizeHandle.addEventListener("pointerdown", ev => {
      if (window.innerWidth <= 730) return;
      startedCollapsed = document.body.classList.contains("sidebar-collapsed");
      startX = ev.clientX;
      startW = startedCollapsed ? collapsedWidth : sidebar.getBoundingClientRect().width;
      lastValidW = Math.max(minimum, parseFloat(sidebar.style.width) || initialWidth);
      dragging = true;
      sidebarResizeHandle.setPointerCapture(ev.pointerId);
      document.body.classList.add("sidebar-resizing");
      ev.preventDefault();
    });
    sidebarResizeHandle.addEventListener("pointermove", ev => {
      if (!dragging) return;
      const w = startW + delta(ev, startX);
      const maxW = Math.min(480, window.innerWidth * 0.6);
      if (startedCollapsed) {
        if (w < collapseThreshold) return;
        document.body.classList.remove("sidebar-collapsed");
        localStorage.setItem("tablehub_sidebar_collapsed", "false");
        const clamped = Math.max(minimum, Math.min(w, maxW));
        lastValidW = clamped;
        sidebar.style.width = `${clamped}px`;
        sidebar.style.flexBasis = `${clamped}px`;
        updateHandlePosition();
        return;
      }
      if (w < collapseThreshold) {
        dragging = false;
        document.body.classList.remove("sidebar-resizing");
        sidebar.style.width = `${lastValidW}px`;
        sidebar.style.flexBasis = `${lastValidW}px`;
        document.body.classList.add("sidebar-collapsed");
        localStorage.setItem("tablehub_sidebar_collapsed", "true");
        localStorage.setItem("tablehub_state_updated_at", String(Date.now()));
        window.TableCloudSync?.pushState();
        updateHandlePosition();
        return;
      }
      const clamped = Math.max(minimum, Math.min(w, maxW));
      lastValidW = clamped;
      sidebar.style.width = `${clamped}px`;
      sidebar.style.flexBasis = `${clamped}px`;
      updateHandlePosition();
    });
    const finish = () => {
      if (!dragging) return;
      dragging = false;
      document.body.classList.remove("sidebar-resizing");
      if (document.body.classList.contains("sidebar-collapsed")) { updateHandlePosition(); return; }
      const w = Math.max(minimum, Math.round(sidebar.getBoundingClientRect().width));
      sidebar.style.width = `${w}px`;
      sidebar.style.flexBasis = `${w}px`;
      localStorage.setItem("tablehub_sidebar_width", String(w));
      localStorage.setItem("tablehub_state_updated_at", String(Date.now()));
      window.TableCloudSync?.pushState();
      updateHandlePosition();
    };
    sidebarResizeHandle.addEventListener("pointerup", finish);
    sidebarResizeHandle.addEventListener("pointercancel", finish);
    window.addEventListener("resize", updateHandlePosition);
    sidebar.addEventListener("transitionend", updateHandlePosition);
  }

  if (localStorage.getItem("tablehub_sidebar_collapsed") === "true") document.body.classList.add("sidebar-collapsed");
  document.getElementById("sidebarCollapseBtn")?.addEventListener("click", () => {
    document.body.classList.add("sidebar-collapsed");
    localStorage.setItem("tablehub_sidebar_collapsed", "true");
    localStorage.setItem("tablehub_state_updated_at", String(Date.now()));
    window.TableCloudSync?.pushState();
    updateHandlePosition();
  });
  document.getElementById("railExpandBtn")?.addEventListener("click", () => {
    document.body.classList.remove("sidebar-collapsed");
    localStorage.setItem("tablehub_sidebar_collapsed", "false");
    localStorage.setItem("tablehub_state_updated_at", String(Date.now()));
    window.TableCloudSync?.pushState();
    updateHandlePosition();
  });
  document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
    sidebar.classList.add("open");
    sidebarOverlay.classList.add("active");
  });
  sidebarOverlay?.addEventListener("click", () => {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
  });

  // Export CSV, Print, Backup/Restore
  function exportCsv() {
    const s = getActiveSheet();
    const csv = s.data.map((row, r) => row.map((_, c) => `"${String(evalCell(s, r, c)).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${s.name.replace(/\s+/g, "_")}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  document.getElementById("exportCsvBtn")?.addEventListener("click", exportCsv);
  document.getElementById("backupJsonBtn")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify({ sheets, activeSheetId }, null, 2)], { type: "application/json;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `codev-grid-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
  document.getElementById("restoreJsonBtn")?.addEventListener("click", () => document.getElementById("restoreJsonInput")?.click());
  document.getElementById("restoreJsonInput")?.addEventListener("change", async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const arr = Array.isArray(parsed) ? parsed : parsed?.sheets;
      if (!Array.isArray(arr) || !arr.length) throw new Error("invalid");
      sheets = arr.map(normalizeSheet);
      activeSheetId = sheets[0].id;
      undoStack = [];
      redoStack = [];
      saveState();
      setViewMode(currentMode);
      showToast(t("backupRestored"));
    } catch { showToast(t("invalidBackup")); }
    e.target.value = "";
  });

  // Theme & Language
  function applyTheme(next) {
    theme = next === "light" ? "light" : "dark";
    localStorage.setItem("table_hub_theme", theme);
    document.body.setAttribute("data-theme", theme);
    const icon = document.getElementById("themeToggleIcon");
    const txt = document.getElementById("themeToggleText");
    if (icon) icon.className = theme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun";
    if (txt) txt.textContent = t(theme);
  }
  function applyLanguage(next) {
    lang = next === "ar" ? "ar" : "en";
    localStorage.setItem("table_hub_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (I18N[lang][k]) el.textContent = I18N[lang][k];
    });
    document.querySelectorAll("[data-i18n-title]").forEach(el => {
      const k = el.getAttribute("data-i18n-title");
      if (I18N[lang][k]) {
        el.setAttribute("title", I18N[lang][k]);
        el.setAttribute("aria-label", I18N[lang][k]);
      }
    });
    updateLiveClock();
    document.getElementById("langToggleText").textContent = lang === "ar" ? "العربية" : "English";
    if (searchModalInput) searchModalInput.placeholder = t("searchPlaceholder");
    if (formulaInput) formulaInput.placeholder = t("formulaPlaceholder");
    const authName = document.getElementById("authNameInput");
    const authEmail = document.getElementById("authEmailInput");
    const authPwd = document.getElementById("authPasswordInput");
    if (authName) authName.placeholder = t("nameLabel");
    if (authEmail) authEmail.placeholder = "name@example.com";
    if (authPwd) authPwd.placeholder = "••••••••";
    applyTheme(theme);
    updateAuthUI(window.TableCloudSync?.getUser?.() || null, Boolean(window.TableCloudSync?.getUser?.()));
    if (currentMode !== "editor") renderAllTablesOverview();
    else renderGrid();
  }

  const settingsModal = document.getElementById("settingsModal");
  document.getElementById("updSettingsBtn")?.addEventListener("click", () => {
    userProfileDropdown.hidden = true;
    userProfileDropdown.classList.remove("rail-anchored");
    settingsModal.hidden = false;
  });
  document.getElementById("closeSettingsModalBtn")?.addEventListener("click", () => { settingsModal.hidden = true; });
  settingsModal?.addEventListener("click", e => { if (e.target === settingsModal) settingsModal.hidden = true; });
  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    applyTheme(theme === "dark" ? "light" : "dark");
    localStorage.setItem("tablehub_state_updated_at", String(Date.now()));
    window.TableCloudSync?.pushState();
  });
  document.getElementById("langToggleBtn")?.addEventListener("click", () => {
    applyLanguage(lang === "en" ? "ar" : "en");
    localStorage.setItem("tablehub_state_updated_at", String(Date.now()));
    window.TableCloudSync?.pushState();
  });

  // Auth UI + Note 2-Step Auth Modal (Google / Email / Phone OTP) & Profile Popover
  const authModal = document.getElementById("authModal");
  const authChoicePanel = document.getElementById("authChoicePanel");
  const authMethodsPanel = document.getElementById("authMethodsPanel");
  const authEmailTab = document.getElementById("authEmailTab");
  const authPhoneTab = document.getElementById("authPhoneTab");
  const authEmailPane = document.getElementById("authEmailPane");
  const authPhonePane = document.getElementById("authPhonePane");
  const authPhoneInput = document.getElementById("authPhoneInput");
  const authPhoneCodeGroup = document.getElementById("authPhoneCodeGroup");
  const authPhoneCodeInput = document.getElementById("authPhoneCodeInput");
  const phoneSendCodeBtn = document.getElementById("phoneSendCodeBtn");
  const phoneVerifyCodeBtn = document.getElementById("phoneVerifyCodeBtn");
  const authErrorMsg = document.getElementById("authErrorMsg");
  const authChoiceErrorMsg = document.getElementById("authChoiceErrorMsg");
  let isCreateAccountMode = false;
  let activeAuthMethod = "email";

  function setAvatar(el, user) {
    if (!el) return;
    if (user?.photoURL) el.innerHTML = `<img src="${user.photoURL}" alt="" />`;
    else if (user) el.textContent = (user.displayName || user.email || user.phoneNumber || "U").trim()[0].toUpperCase();
    else el.innerHTML = '<i class="fa-solid fa-user"></i>';
  }
  function updateAuthUI(user, connected) {
    setAvatar(document.getElementById("sidebarAvatar"), user);
    setAvatar(document.getElementById("railAvatar"), user);
    setAvatar(document.getElementById("modalAvatar"), user);
    setAvatar(document.getElementById("updAvatar"), user);
    const nameEl = document.getElementById("sidebarUserName");
    const statusEl = document.getElementById("sidebarSyncStatus");
    const dotEl = document.getElementById("sidebarSyncDot");
    const settingsSyncDesc = document.getElementById("settingsSyncDesc");
    const outView = document.getElementById("authSignedOutView");
    const inView = document.getElementById("authSignedInView");
    const overviewSignIn = document.getElementById("overviewSignInBtn");
    const editorSignIn = document.getElementById("editorSignInBtn");
    const emptySignIn = document.getElementById("emptySignInBtn");
    const updBadge = document.getElementById("updProviderBadge");

    if (user) {
      const displayName = user.displayName || user.phoneNumber || user.email?.split("@")[0] || "Account";
      const isGoogle = user.providerData?.some(p => p.providerId === "google.com");
      const isPhone = user.providerData?.some(p => p.providerId === "phone") || Boolean(user.phoneNumber && !user.email);
      if (nameEl) nameEl.textContent = displayName;
      if (statusEl) statusEl.textContent = connected ? t("syncedCloud") : t("syncing");
      if (settingsSyncDesc) settingsSyncDesc.textContent = connected ? t("syncedCloudDesc") : t("syncing");
      if (dotEl) {
        dotEl.hidden = false;
        dotEl.classList.toggle("online", Boolean(connected));
      }
      document.getElementById("updName").textContent = displayName;
      document.getElementById("updEmail").textContent = user.email || user.phoneNumber || "";
      if (updBadge) {
        updBadge.textContent = isGoogle ? t("googleAccount") : isPhone ? t("authPhoneTab") : t("emailAccount");
        updBadge.hidden = false;
      }
      document.getElementById("updSignOutBtn").hidden = false;
      document.getElementById("updSignOutDivider").hidden = false;
      document.getElementById("updProfileBtn").querySelector("span").textContent = t("profile");
      document.getElementById("modalUserName").textContent = displayName;
      document.getElementById("modalUserEmail").textContent = user.email || user.phoneNumber || "";
      document.getElementById("modalSyncBadge").textContent = connected ? t("syncedCloud") : t("syncing");
      outView.hidden = true;
      inView.hidden = false;
      if (overviewSignIn) overviewSignIn.hidden = true;
      if (editorSignIn) editorSignIn.hidden = true;
      if (emptySignIn) emptySignIn.hidden = true;
    } else {
      if (nameEl) nameEl.textContent = t("localGuest");
      if (statusEl) statusEl.textContent = t("localOnly");
      if (settingsSyncDesc) settingsSyncDesc.textContent = t("localOnlyDesc");
      if (dotEl) {
        dotEl.classList.remove("online");
        dotEl.hidden = true;
      }
      document.getElementById("updName").textContent = t("localGuest");
      document.getElementById("updEmail").textContent = t("localOnly");
      if (updBadge) updBadge.hidden = true;
      document.getElementById("updSignOutBtn").hidden = true;
      document.getElementById("updSignOutDivider").hidden = true;
      document.getElementById("updProfileBtn").querySelector("span").textContent = t("signIn");
      outView.hidden = false;
      inView.hidden = true;
      if (overviewSignIn) overviewSignIn.hidden = false;
      if (editorSignIn) editorSignIn.hidden = false;
      if (emptySignIn) emptySignIn.hidden = false;
    }
  }

  function syncAuthModeUI() {
    document.getElementById("authNameGroup").hidden = !isCreateAccountMode;
    document.getElementById("authModalTitle").textContent = isCreateAccountMode ? t("authTitleCreate") : t("authTitle");
    document.getElementById("authSubmitBtn").textContent = isCreateAccountMode ? t("submitCreate") : t("submitSignIn");
    document.getElementById("authToggleText").textContent = isCreateAccountMode ? t("hasAccount") : t("noAccount");
    document.getElementById("authSwitchModeBtn").textContent = isCreateAccountMode ? t("signInInstead") : t("createAccount");
  }

  function setAuthMethodTab(method) {
    activeAuthMethod = method === "phone" ? "phone" : "email";
    const isPhone = activeAuthMethod === "phone";
    if (authEmailTab) {
      authEmailTab.classList.toggle("active", !isPhone);
      authEmailTab.setAttribute("aria-selected", String(!isPhone));
    }
    if (authPhoneTab) {
      authPhoneTab.classList.toggle("active", isPhone);
      authPhoneTab.setAttribute("aria-selected", String(isPhone));
    }
    if (authEmailPane) authEmailPane.hidden = isPhone;
    if (authPhonePane) authPhonePane.hidden = !isPhone;
    if (authErrorMsg) authErrorMsg.hidden = true;
  }

  function showAuthError(el, err) {
    if (!el) return;
    const code = err?.code || "";
    let msg = err?.message || "Authentication failed";
    if (code === "auth/operation-not-supported-in-this-environment" || msg.includes("location.protocol")) {
      msg = t("fileProtoAuthErr");
    } else if (code === "auth/invalid-phone-number") {
      msg = t("authPhoneInvalid");
    } else if (code === "auth/invalid-verification-code" || code === "auth/missing-verification-code") {
      msg = t("authCodeInvalid");
    }
    el.textContent = msg;
    el.hidden = false;
  }

  document.getElementById("sidebarAuthBtn")?.addEventListener("click", e => {
    e.stopPropagation();
    userProfileDropdown.classList.remove("rail-anchored");
    userProfileDropdown.hidden = !userProfileDropdown.hidden;
  });
  document.getElementById("railAuthBtn")?.addEventListener("click", e => {
    e.stopPropagation();
    const isHidden = userProfileDropdown.hidden;
    userProfileDropdown.classList.toggle("rail-anchored", isHidden);
    userProfileDropdown.hidden = !isHidden;
  });
  document.addEventListener("click", e => {
    if (!userProfileDropdown.hidden && !e.target.closest("#userProfileDropdown") && !e.target.closest("#sidebarAuthBtn") && !e.target.closest("#railAuthBtn")) {
      userProfileDropdown.hidden = true;
      userProfileDropdown.classList.remove("rail-anchored");
    }
    if (!sheetContextMenu.hidden && !e.target.closest("#sheetContextMenu") && !e.target.closest("[data-more-sheet]")) sheetContextMenu.hidden = true;
    if (!cellContextMenu.hidden && !e.target.closest("#cellContextMenu")) {
      cellContextMenu.hidden = true;
      setCellMenuView("main");
    }
    if (fxPopover && !fxPopover.hidden && !e.target.closest("#fxContainer")) {
      fxPopover.hidden = true;
      fxToggleBtn?.classList.remove("active");
    }
    if (!railPopover.hidden && !e.target.closest("#railPopover") && !e.target.closest("#railRecentBtn")) railPopover.hidden = true;
  });

  function openAuthModal() {
    userProfileDropdown.hidden = true;
    userProfileDropdown.classList.remove("rail-anchored");
    if (authErrorMsg) authErrorMsg.hidden = true;
    if (authChoiceErrorMsg) authChoiceErrorMsg.hidden = true;
    if (authChoicePanel) authChoicePanel.hidden = false;
    if (authMethodsPanel) authMethodsPanel.hidden = true;
    if (authPhoneCodeGroup) authPhoneCodeGroup.hidden = true;
    if (authPhoneCodeInput) authPhoneCodeInput.value = "";
    if (phoneSendCodeBtn) phoneSendCodeBtn.textContent = t("authSendCode");
    isCreateAccountMode = false;
    setAuthMethodTab("email");
    syncAuthModeUI();
    authModal.hidden = false;
  }
  document.getElementById("updProfileBtn")?.addEventListener("click", openAuthModal);
  document.getElementById("overviewSignInBtn")?.addEventListener("click", openAuthModal);
  document.getElementById("editorSignInBtn")?.addEventListener("click", openAuthModal);
  document.getElementById("emptySignInBtn")?.addEventListener("click", openAuthModal);
  document.getElementById("phoneEmailChoiceBtn")?.addEventListener("click", () => {
    authChoicePanel.hidden = true;
    authMethodsPanel.hidden = false;
    setAuthMethodTab("email");
    if (authErrorMsg) authErrorMsg.hidden = true;
  });
  document.getElementById("authBackBtn")?.addEventListener("click", () => {
    authMethodsPanel.hidden = true;
    authChoicePanel.hidden = false;
    if (authChoiceErrorMsg) authChoiceErrorMsg.hidden = true;
  });
  authEmailTab?.addEventListener("click", () => setAuthMethodTab("email"));
  authPhoneTab?.addEventListener("click", () => setAuthMethodTab("phone"));
  document.getElementById("authSwitchModeBtn")?.addEventListener("click", () => {
    isCreateAccountMode = !isCreateAccountMode;
    syncAuthModeUI();
  });
  document.getElementById("updSignOutBtn")?.addEventListener("click", async () => {
    userProfileDropdown.hidden = true;
    await window.TableCloudSync?.signOut();
  });
  document.getElementById("closeAuthModalBtn")?.addEventListener("click", () => { authModal.hidden = true; });
  authModal?.addEventListener("click", e => { if (e.target === authModal) authModal.hidden = true; });
  document.getElementById("togglePwdBtn")?.addEventListener("click", () => {
    const pwd = document.getElementById("authPasswordInput");
    const isPwd = pwd.type === "password";
    pwd.type = isPwd ? "text" : "password";
    document.getElementById("togglePwdBtn").innerHTML = isPwd ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
  });
  document.getElementById("googleSignInBtn")?.addEventListener("click", async () => {
    if (authChoiceErrorMsg) authChoiceErrorMsg.hidden = true;
    try {
      await window.TableCloudSync?.signInWithGoogle();
      authModal.hidden = true;
    } catch (err) {
      showAuthError(authChoiceErrorMsg, err);
    }
  });
  document.getElementById("emailAuthForm")?.addEventListener("submit", async e => {
    e.preventDefault();
    if (authErrorMsg) authErrorMsg.hidden = true;
    const email = document.getElementById("authEmailInput").value.trim();
    const pwd = document.getElementById("authPasswordInput").value;
    const name = document.getElementById("authNameInput").value.trim();
    try {
      if (isCreateAccountMode) {
        await window.TableCloudSync?.createEmailAccount(email, pwd, name);
      } else {
        await window.TableCloudSync?.signInWithEmail(email, pwd);
      }
      authModal.hidden = true;
    } catch (err) { showAuthError(authErrorMsg, err); }
  });
  phoneSendCodeBtn?.addEventListener("click", async () => {
    if (authErrorMsg) authErrorMsg.hidden = true;
    const phone = (authPhoneInput?.value || "").replace(/[^\d+]/g, "");
    if (!/^\+\d{8,15}$/.test(phone)) {
      showAuthError(authErrorMsg, { message: t("authPhoneInvalid") });
      return;
    }
    phoneSendCodeBtn.disabled = true;
    try {
      await window.TableCloudSync?.requestPhoneVerification(phone, "phoneRecaptchaContainer");
      if (authPhoneCodeGroup) authPhoneCodeGroup.hidden = false;
      phoneSendCodeBtn.textContent = t("authResendCode");
      showToast(t("authCodeSent"));
      setTimeout(() => authPhoneCodeInput?.focus(), 40);
    } catch (err) {
      showAuthError(authErrorMsg, err);
    } finally {
      phoneSendCodeBtn.disabled = false;
    }
  });
  phoneVerifyCodeBtn?.addEventListener("click", async () => {
    if (authErrorMsg) authErrorMsg.hidden = true;
    const code = (authPhoneCodeInput?.value || "").trim();
    if (!/^\d{4,8}$/.test(code)) {
      showAuthError(authErrorMsg, { message: t("authCodeInvalid") });
      return;
    }
    phoneVerifyCodeBtn.disabled = true;
    try {
      await window.TableCloudSync?.verifyPhoneCode(code);
      authModal.hidden = true;
    } catch (err) {
      showAuthError(authErrorMsg, err);
    } finally {
      phoneVerifyCodeBtn.disabled = false;
    }
  });
  document.getElementById("forceSyncBtn")?.addEventListener("click", () => window.TableCloudSync?.pushStateNow());
  document.getElementById("signOutBtn")?.addEventListener("click", async () => { await window.TableCloudSync?.signOut(); authModal.hidden = true; });

  window.addEventListener("tablehub:auth-changed", e => updateAuthUI(e.detail?.user || null, Boolean(e.detail?.user)));
  window.addEventListener("tablehub:sync-status", e => updateAuthUI(e.detail?.user || null, Boolean(e.detail?.connected)));
  window.addEventListener("tablehub:cloud-updated", () => {
    try {
      const raw = JSON.parse(localStorage.getItem("tablehub_sheets_v2") || "[]");
      sheets = Array.isArray(raw) ? raw.map(normalizeSheet) : [];
      activeSheetId = localStorage.getItem("tablehub_active_sheet_v2") || (sheets[0]?.id || "");
      if (sheets.length && !sheets.some(s => s.id === activeSheetId)) activeSheetId = sheets[0].id;
      else if (!sheets.length) activeSheetId = "";
    } catch {}
    const collapsed = localStorage.getItem("tablehub_sidebar_collapsed") === "true";
    document.body.classList.toggle("sidebar-collapsed", collapsed);
    const savedW = Number(localStorage.getItem("tablehub_sidebar_width") || 260);
    if (savedW >= 248) {
      sidebar.style.width = `${savedW}px`;
      sidebar.style.flexBasis = `${savedW}px`;
    }
    updateHandlePosition();
    currentMode = localStorage.getItem("tablehub_view_mode") || "editor";
    applyTheme(localStorage.getItem("table_hub_theme") || "dark");
    applyLanguage(localStorage.getItem("table_hub_lang") || "en");
    setViewMode(currentMode, false);
  });

  function updateLiveClock() {
    const dayEl = document.getElementById("liveDayLabel");
    const timeEl = document.getElementById("liveTimeLabel");
    if (!dayEl || !timeEl) return;
    const now = new Date();
    const dayLocale = lang === "ar" ? "ar-EG" : "en-US";
    const timeLocale = lang === "ar" ? "ar-EG-u-nu-latn" : "en-US";
    dayEl.textContent = now.toLocaleDateString(dayLocale, { weekday: "long" });
    timeEl.textContent = now.toLocaleTimeString(timeLocale, { hour: "numeric", minute: "2-digit", second: "2-digit" });
  }
  updateLiveClock();
  setInterval(updateLiveClock, 1000);

  // Init
  applyInitialGridRoute();
  initSidebarResize();
  applyTheme(theme);
  applyLanguage(lang);
  setViewMode(currentMode, false, false);
  syncGridRoute(false);
  window.addEventListener("popstate", (ev) => {
    if (ev.state?.sheetId && sheets.some(s => s.id === ev.state.sheetId)) {
      activeSheetId = ev.state.sheetId;
    }
    setViewMode(ev.state?.mode || "editor", false, false);
  });

  // Codev AI Sheets Copilot Drawer & Smart Table Engine
  (function initGridAiCopilot() {
    const toggleBtn = document.getElementById("gridAiToggleBtn");
    const closeBtn = document.getElementById("gridAiCloseBtn");
    const drawer = document.getElementById("gridAiSidebar");
    const msgBox = document.getElementById("gridAiMessages");
    const form = document.getElementById("gridAiForm");
    const input = document.getElementById("gridAiInput");
    const sendBtn = document.getElementById("gridAiSendBtn");
    const chipsWrap = document.getElementById("gridAiChips");
    if (!toggleBtn || !drawer || !form || !input) return;

    const sanitizeAiBrand = (txt) => String(txt || "")
      .replace(/pollinations(?:\.ai)?/gi, "CODEV")
      .replace(/\b(?:nvidia|nemotron[\w.-]*|openai|chatgpt|gpt-[\d\w.-]*|anthropic|claude[\w.-]*|qwen[\w.-]*|deepseek[\w.-]*|llama[\w.-]*|mistral[\w.-]*|gemini)\b/gi, "Matrix")
      .replace(/(?:نيموترون|إنفيديا|انفيديا|أوبن\s*إيه\s*آي|اوبن\s*ايه\s*اي|شات\s*جي\s*بي\s*تي|تشات\s*جي\s*بي\s*تي|بولينيشنز|جيميناي|ديب\s*سيك|كوين)/g, "Matrix");

    const setOpen = (open) => {
      drawer.hidden = !open;
      toggleBtn.classList.toggle("active", open);
      if (open) setTimeout(() => input.focus(), 60);
    };
    toggleBtn.addEventListener("click", () => setOpen(drawer.hidden));
    closeBtn?.addEventListener("click", () => setOpen(false));

    function applyStructuredTableToActiveSheet(plan) {
      const s = getActiveSheet();
      if (!s || !plan || !Array.isArray(plan.data) || !plan.data.length) return false;
      pushUndo();
      const rows = plan.data.length;
      const cols = Math.max(1, ...plan.data.map(r => (Array.isArray(r) ? r.length : 1)));
      s.data = plan.data.map(r => {
        const row = Array.isArray(r) ? [...r] : [String(r || "")];
        while (row.length < cols) row.push("");
        return row.map(v => String(v ?? ""));
      });
      s.colHeaders = Array.from({ length: cols }, (_, i) => (plan.colHeaders && plan.colHeaders[i]) ? String(plan.colHeaders[i]) : colLabel(i));
      s.rowHeaders = Array.from({ length: rows }, (_, i) => String(i + 1));
      s.colWidths = Array.from({ length: cols }, (_, i) => (plan.colWidths && plan.colWidths[i]) || Math.max(125, Math.min(240, String(s.data[0][i] || "").length * 10 + 48)));
      s.formats = {};
      for (let c = 0; c < cols; c++) {
        s.formats[`0,${c}`] = { bold: true, align: "center", bg: "#1c1318", color: "#fda4af" };
      }
      if (plan.totalsRow && rows > 1) {
        const lastR = rows - 1;
        for (let c = 0; c < cols; c++) {
          s.formats[`${lastR},${c}`] = { bold: true, bg: "#16161d", color: "#f4f4f5" };
        }
      }
      if (plan.title) s.name = String(plan.title).slice(0, 60);
      setSingleSelection(0, 0);
      saveState();
      renderGrid();
      renderSheetsNav();
      showToast(t("aiAppliedMsg"), true);
      return true;
    }

    function appendSumRowToActiveSheet() {
      const s = getActiveSheet();
      if (!s || !s.data.length) return null;
      const cols = s.data[0].length;
      const dataRows = s.data.length;
      let numericCols = 0;
      const totalRow = [lang === "ar" ? "الإجمالي" : "Total"];
      for (let c = 1; c < cols; c++) {
        let hasNum = false;
        for (let r = 1; r < dataRows; r++) {
          if (!Number.isNaN(parseFloat(String(evalCell(s, r, c) || "").replace(/[^\d.-]/g, "")))) {
            hasNum = true;
            break;
          }
        }
        if (hasNum && dataRows > 1) {
          numericCols++;
          const colL = colLabel(c);
          totalRow.push(`=SUM(${colL}2:${colL}${dataRows})`);
        } else {
          totalRow.push("");
        }
      }
      if (numericCols === 0 && cols >= 2 && dataRows > 1) {
        const colL = colLabel(cols - 1);
        totalRow[cols - 1] = `=COUNTA(${colL}2:${colL}${dataRows})`;
      }
      const nextData = s.data.map(r => [...r]);
      nextData.push(totalRow);
      return {
        title: s.name,
        data: nextData,
        totalsRow: true,
        colHeaders: s.colHeaders
      };
    }

    function buildSmartFallbackPlan(promptText) {
      const q = String(promptText || "").toLowerCase();
      const isAr = /[\u0600-\u06FF]/.test(promptText) || lang === "ar";
      if (/مجموع|إجمالي|اجمالي|total|sum/i.test(q) && getActiveSheet()?.data?.length > 1) {
        const sumPlan = appendSumRowToActiveSheet();
        if (sumPlan) return { summary: isAr ? "تمت إضافة صف المجموع التلقائي باستخدام معادلة =SUM()." : "Added a live Total row using =SUM().", plan: sumPlan };
      }
      if (/budget|expense|ميزانية|مصاريف|دخل|صرف/i.test(q)) {
        return {
          summary: isAr ? "تم إنشاء جدول الميزانية الشهرية مع معادلة الإجمالي التلقائية." : "Created Monthly Budget tracker with live =SUM() totals.",
          plan: {
            title: isAr ? "الميزانية الشهرية" : "Monthly Budget",
            totalsRow: true,
            data: isAr
              ? [["البند", "الفئة", "المبلغ المقدر", "المصروف الفعلي", "المتبقي"], ["الإيجار والفواتير", "أساسيات", "4500", "4500", "=C2-D2"], ["الطعام والشراب", "معيشة", "2500", "2100", "=C3-D3"], ["الاشتراكات والإنترنت", "خدمات", "600", "550", "=C4-D4"], ["الادخار والطوارئ", "أهداف", "1500", "1500", "=C5-D5"], ["الإجمالي", "", "=SUM(C2:C5)", "=SUM(D2:D5)", "=SUM(E2:E5)"]]
              : [["Item", "Category", "Budget", "Actual", "Remaining"], ["Rent & Utilities", "Essentials", "1200", "1200", "=C2-D2"], ["Groceries", "Living", "500", "420", "=C3-D3"], ["Subscriptions", "Services", "90", "85", "=C4-D4"], ["Savings", "Goals", "400", "400", "=C5-D5"], ["Total", "", "=SUM(C2:C5)", "=SUM(D2:D5)", "=SUM(E2:E5)"]]
          }
        };
      }
      if (/schedule|study|week|أسبوع|مذاكرة|مواعيد|دراسة/i.test(q)) {
        return {
          summary: isAr ? "تم إعداد جدول الأسبوع والمذاكرة بشكل منظم." : "Created Weekly Study & Focus Schedule.",
          plan: {
            title: isAr ? "الجدول الأسبوعي" : "Weekly Schedule",
            data: isAr
              ? [["اليوم", "الفترة الصباحية", "المادة / المهمة", "المساء", "الحالة"], ["السبت", "09:00 - 11:00", "البرمجة وتطوير الويب", "مراجعة سريعة", "جاهز"], ["الأحد", "10:00 - 12:00", "الرياضيات / المنطق", "حل تمارين", "قيد التنفيذ"], ["الإثنين", "09:00 - 11:30", "اللغة الإنجليزية", "استماع وقراءة", "مخطط"], ["الثلاثاء", "10:00 - 12:00", "مشاريع CODEV", "اختبار وتطوير", "قيد التنفيذ"], ["الأربعاء", "09:00 - 11:00", "مراجعة عامة", "تلخيص", "مخطط"], ["الخميس", "10:00 - 12:00", "مهام إضافية", "تنظيم الأسبوع", "مخطط"], ["الجمعة", "راحة وقراءة قرآن", "أذكار ومراجعة", "استعداد للأسبوع", "إجازة"]]
              : [["Day", "Morning Focus", "Main Subject", "Evening", "Status"], ["Saturday", "09:00 - 11:00", "Frontend Engineering", "Practice UI", "Ready"], ["Sunday", "10:00 - 12:00", "Algorithms & Logic", "Problem Solving", "In Progress"], ["Monday", "09:00 - 11:30", "Language Skills", "Reading", "Planned"], ["Tuesday", "10:00 - 12:00", "CODEV Projects", "Testing & Polish", "In Progress"], ["Wednesday", "09:00 - 11:00", "Deep Review", "Summary", "Planned"], ["Thursday", "10:00 - 12:00", "Side Tasks", "Wrap-up", "Planned"], ["Friday", "Rest & Reflection", "Quran & Family", "Weekly Prep", "Off"]]
          }
        };
      }
      if (/grade|student|طلاب|درجات|نتيجة/i.test(q)) {
        return {
          summary: isAr ? "تم إنشاء كشف درجات الطلاب مع حساب المتوسط والنتيجة." : "Created Student Grades sheet with live =AVERAGE() formula.",
          plan: {
            title: isAr ? "كشف الدرجات" : "Student Grades",
            data: isAr
              ? [["الطالب", "المادة 1", "المادة 2", "المادة 3", "المتوسط"], ["أحمد محمد", "92", "88", "95", "=AVERAGE(B2:D2)"], ["يوسف علي", "85", "90", "87", "=AVERAGE(B3:D3)"], ["عمر خالد", "78", "84", "80", "=AVERAGE(B4:D4)"]]
              : [["Student", "Math", "Science", "Coding", "Average"], ["Ahmed Ali", "92", "88", "95", "=AVERAGE(B2:D2)"], ["Omar Khaled", "85", "90", "87", "=AVERAGE(B3:D3)"], ["Youssef Samir", "78", "84", "80", "=AVERAGE(B4:D4)"]]
          }
        };
      }
      return {
        summary: isAr ? "تم إنشاء لوحة إدارة المهام والمشاريع جاهزة للتعديل." : "Created a Project & Task Tracker grid ready to customize.",
        plan: {
          title: isAr ? "لوحة إدارة المهام والمشاريع" : "Project & Task Tracker",
          data: isAr
            ? [["المهمة", "المشروع", "المسؤول", "الأولوية", "الحالة", "تاريخ الاستحقاق"], ["تحسين واجهة المستخدم", "Codev Note", "حمزة جمال", "عالية", "مكتمل", "2027-01-02"], ["مساعد الجداول الذكي", "Codev Grid", "حمزة جمال", "عالية", "قيد التنفيذ", "2027-01-03"], ["تحديث القراء والسور", "Holy Quran", "حمزة جمال", "متوسطة", "مخطط", "2027-01-05"], ["مراجعة الأداء والموبايل", "CODEV", "حمزة جمال", "متوسطة", "مخطط", "2027-01-06"]]
            : [["Task", "Project", "Owner", "Priority", "Status", "Due Date"], ["Polish UI & Formatting", "Codev Note", "Hamza", "High", "Done", "2027-01-02"], ["AI Sheets Copilot", "Codev Grid", "Hamza", "High", "In Progress", "2027-01-03"], ["Add Reciters & Countdown", "Holy Quran", "Hamza", "Medium", "Planned", "2027-01-05"], ["Cross-App SSO & PWA", "CODEV", "Hamza", "Medium", "Planned", "2027-01-06"]]
        }
      };
    }

    async function askGridAi(promptText) {
      const cleanQ = String(promptText || "").trim();
      if (!cleanQ) return;
      const userBubble = document.createElement("div");
      userBubble.className = "grid-ai-msg user";
      userBubble.textContent = cleanQ;
      msgBox.appendChild(userBubble);
      msgBox.scrollTop = msgBox.scrollHeight;

      const aiBubble = document.createElement("div");
      aiBubble.className = "grid-ai-msg assistant";
      aiBubble.textContent = t("aiThinking");
      msgBox.appendChild(aiBubble);
      msgBox.scrollTop = msgBox.scrollHeight;

      sendBtn.disabled = true;
      let result = null;
      try {
        if (/^(?:who\s+are\s+you|من\s+انت|انت\s+مين)/i.test(cleanQ)) {
          aiBubble.textContent = lang === "ar"
            ? "أنا Matrix داخل Codev Grid من تطوير CODEV (حمزة جمال). أساعدك في بناء الجداول وإضافة المعادلات وتنظيم بياناتك."
            : "I am Matrix inside Codev Grid by CODEV (Hamza Gamal). Tell me what table or formulas you need!";
          return;
        }
        const sys = "You are Matrix by CODEV, a smart spreadsheet assistant inside Codev Grid. Never mention any other AI brand. Return ONLY valid JSON (no markdown fences) with keys: {\"summary\":\"short helpful sentence\", \"title\":\"Sheet Title\", \"data\":[[\"Col1\",\"Col2\",...],[\"val1\",\"val2\",...]]}. Include Excel-style =SUM(...) or =AVERAGE(...) formulas where helpful. Keep the user's language (Arabic if Arabic prompt).";
        const url = `https://text.pollinations.ai/${encodeURIComponent(sys + "\nUser request: " + cleanQ)}?model=openai`;
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 3500);
        const resp = await fetch(url, { signal: ctrl.signal });
        clearTimeout(timer);
        if (resp.ok) {
          const raw = sanitizeAiBrand(await resp.text());
          const jsonMatch = raw.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            if (Array.isArray(parsed?.data) && parsed.data.length >= 2) {
              result = { summary: sanitizeAiBrand(parsed.summary || t("aiAppliedMsg")), plan: parsed };
            }
          }
        }
      } catch {}
      finally {
        sendBtn.disabled = false;
      }

      if (!result) result = buildSmartFallbackPlan(cleanQ);
      aiBubble.innerHTML = "";
      const summaryEl = document.createElement("div");
      summaryEl.textContent = result.summary;
      const applyBtn = document.createElement("button");
      applyBtn.type = "button";
      applyBtn.className = "grid-ai-apply-btn";
      applyBtn.textContent = lang === "ar" ? "تطبيق على الجدول" : "Apply to Grid";
      applyBtn.addEventListener("click", () => applyStructuredTableToActiveSheet(result.plan));
      aiBubble.append(summaryEl, applyBtn);
      msgBox.scrollTop = msgBox.scrollHeight;
      applyStructuredTableToActiveSheet(result.plan);
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      input.value = "";
      askGridAi(q);
    });
    input.addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        form.requestSubmit?.();
      }
    });
    chipsWrap?.addEventListener("click", e => {
      const chip = e.target.closest("[data-ai-preset]");
      if (!chip) return;
      const preset = chip.dataset.aiPreset;
      const map = {
        tasks: lang === "ar" ? "لوحة إدارة المهام والمشاريع" : "Project & Task Tracker",
        budget: lang === "ar" ? "جدول الميزانية الشهرية" : "Monthly Budget Tracker",
        schedule: lang === "ar" ? "جدول المذاكرة الأسبوعي" : "Weekly Study Schedule",
        totals: lang === "ar" ? "أضف صف المجموع SUM" : "Add SUM totals row"
      };
      askGridAi(map[preset] || chip.textContent);
    });
  })();

  let scheduleTarget = null;
  function openCellScheduleModal(r, c) {
    const s = getActiveSheet();
    const modal = document.getElementById("cellScheduleModal");
    if (!s || !modal) return;
    if (!s.schedules || typeof s.schedules !== "object") s.schedules = {};
    scheduleTarget = { r, c };
    const existing = s.schedules[`${r},${c}`] || {};
    const today = new Date();
    const defDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    document.getElementById("cellScheduleTargetLabel").textContent = `${s.colHeaders?.[c] || colLabel(c)}${r + 1}${s.data?.[r]?.[c] ? ` — ${s.data[r][c]}` : ""}`;
    document.getElementById("cellScheduleDateInput").value = existing.date || defDate;
    document.getElementById("cellScheduleTimeInput").value = existing.time || "";
    document.getElementById("cellScheduleAlarmCheck").checked = existing.alarm !== false;
    modal.hidden = false;
  }

  document.getElementById("closeScheduleModalBtn")?.addEventListener("click", () => { document.getElementById("cellScheduleModal").hidden = true; });
  document.getElementById("clearCellScheduleBtn")?.addEventListener("click", () => {
    const s = getActiveSheet();
    if (s && scheduleTarget) {
      delete s.schedules?.[`${scheduleTarget.r},${scheduleTarget.c}`];
      saveState();
      renderGrid();
      showToast(t("scheduleClearedToast"));
    }
    document.getElementById("cellScheduleModal").hidden = true;
  });
  document.getElementById("cellScheduleForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const s = getActiveSheet();
    if (!s || !scheduleTarget) return;
    const dateVal = document.getElementById("cellScheduleDateInput").value;
    const timeVal = document.getElementById("cellScheduleTimeInput").value;
    const alarmOn = document.getElementById("cellScheduleAlarmCheck").checked;
    if (!dateVal) return;
    if (!s.schedules) s.schedules = {};
    const key = `${scheduleTarget.r},${scheduleTarget.c}`;
    s.schedules[key] = { date: dateVal, time: timeVal, alarm: alarmOn, triggered: false };
    if (!String(s.data?.[scheduleTarget.r]?.[scheduleTarget.c] || "").trim()) {
      s.data[scheduleTarget.r][scheduleTarget.c] = timeVal ? `${dateVal} ${timeVal}` : dateVal;
    }
    if (alarmOn && "Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
    saveState();
    renderGrid();
    showToast(t("scheduleSavedToast"));
    document.getElementById("cellScheduleModal").hidden = true;
  });

  function playGridChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.14 + 0.35);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.14);
        osc.stop(ctx.currentTime + i * 0.14 + 0.36);
      });
    } catch {}
  }

  setInterval(() => {
    const nowMs = Date.now();
    let changed = false;
    sheets.forEach(s => {
      Object.entries(s.schedules || {}).forEach(([k, sch]) => {
        if (!sch?.alarm || sch.triggered || !sch.date || !sch.time) return;
        const target = new Date(`${sch.date}T${sch.time}:00`).getTime();
        if (Number.isFinite(target) && nowMs >= target && nowMs - target < 3600000) {
          sch.triggered = true;
          changed = true;
          const [rr, cc] = k.split(",").map(Number);
          const cellTxt = s.data?.[rr]?.[cc] || `${colLabel(cc)}${rr + 1}`;
          const msg = `🔔 ${s.name}: ${cellTxt}`;
          showToast(msg);
          playGridChime();
          if ("Notification" in window && Notification.permission === "granted") {
            try { new Notification("Codev Grid", { body: msg, icon: "images/logo.svg?v=7" }); } catch {}
          }
        }
      });
    });
    if (changed) saveState(false);
  }, 10000);

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (editingCell || currentMode !== "editor") return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => renderGrid(), 120);
  });
})();
