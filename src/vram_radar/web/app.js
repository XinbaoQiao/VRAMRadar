const ui = {
  summary: document.getElementById('summary'),
  list: document.getElementById('server-list'),
  notice: document.getElementById('global-notice'),
  updateNotice: document.getElementById('update-notice'),
  dashboardContent: document.getElementById('dashboard-content'),
  firstRunHome: document.getElementById('first-run-home'),
  startOnboarding: document.getElementById('start-onboarding'),
  refresh: document.getElementById('refresh-button'),
  refreshClock: document.getElementById('refresh-clock'),
  monitoringToggle: document.getElementById('monitoring-toggle'),
  taskAlertIndicator: document.getElementById('task-alert-indicator'),
  taskAlertCount: document.getElementById('task-alert-count'),
  notificationCenter: document.getElementById('notification-center'),
  notificationList: document.getElementById('notification-list'),
  markNotificationsRead: document.getElementById('mark-notifications-read'),
  clearNotifications: document.getElementById('clear-notifications'),
  settings: document.getElementById('settings-button'),
  dialog: document.getElementById('settings-dialog'),
  aliasChoiceDialog: document.getElementById('alias-choice-dialog'),
  aliasChoiceContent: document.getElementById('alias-choice-content'),
  aliasChoiceConfirm: document.getElementById('alias-choice-confirm'),
  aliasChoiceLater: document.getElementById('alias-choice-later'),
  aliasChoiceClose: document.getElementById('alias-choice-close'),
  whatsNewDialog: document.getElementById('whats-new-dialog'),
  whatsNewList: document.getElementById('whats-new-list'),
  whatsNewDescription: document.getElementById('whats-new-description'),
  whatsNewTitle: document.getElementById('whats-new-title'),
  whatsNewConfirm: document.getElementById('whats-new-confirm'),
  whatsNewClose: document.getElementById('whats-new-close'),
  form: document.getElementById('settings-form'),
  editorList: document.getElementById('server-editor-list'),
  editorTemplate: document.getElementById('server-editor-template'),
  editorToolbar: document.getElementById('server-editor-toolbar'),
  editorSearch: document.getElementById('server-editor-search'),
  editorPageStatus: document.getElementById('server-editor-page-status'),
  editorPreviousPage: document.getElementById('server-editor-previous-page'),
  editorNextPage: document.getElementById('server-editor-next-page'),
  serverHeadingNormalActions: document.getElementById('server-heading-normal-actions'),
  serverMultiSelectToggle: document.getElementById('server-multi-select-toggle'),
  serverMultiSelectBar: document.getElementById('server-multi-select-bar'),
  serverMultiSelectStatus: document.getElementById('server-multi-select-status'),
  serverSelectAll: document.getElementById('server-select-all'),
  serverSelectNone: document.getElementById('server-select-none'),
  serverBatchPause: document.getElementById('server-batch-pause'),
  serverBatchResume: document.getElementById('server-batch-resume'),
  serverBatchRemove: document.getElementById('server-batch-remove'),
  serverMultiSelectDone: document.getElementById('server-multi-select-done'),
  serverOrderInstructions: document.getElementById('server-order-instructions'),
  serverOrderStatus: document.getElementById('server-order-status'),
  profileName: document.getElementById('profile-name'),
  refreshSeconds: document.getElementById('refresh-seconds'),
  language: document.getElementById('ui-language'),
  closeBehavior: document.getElementById('close-behavior'),
  uiZoomOut: document.getElementById('ui-zoom-out'),
  uiZoomIn: document.getElementById('ui-zoom-in'),
  uiZoomReset: document.getElementById('ui-zoom-reset'),
  uiZoomValue: document.getElementById('ui-zoom-value'),
  favoriteAlertEnabled: document.getElementById('favorite-alert-enabled'),
  favoriteAlertMinMemory: document.getElementById('favorite-alert-min-memory'),
  taskCompletionAlertEnabled: document.getElementById('task-completion-alert-enabled'),
  checkForUpdates: document.getElementById('check-for-updates'),
  cacheCleanupEnabled: document.getElementById('cache-cleanup-enabled'),
  cacheCleanupInterval: document.getElementById('cache-cleanup-interval'),
  cacheCleanupStatus: document.getElementById('cache-cleanup-status'),
  runCacheCleanup: document.getElementById('run-cache-cleanup'),
  updateCheckStatus: document.getElementById('update-check-status'),
  copyDiagnostics: document.getElementById('copy-diagnostics'),
  openLogsDirectory: document.getElementById('open-logs-directory'),
  settingsError: document.getElementById('settings-error'),
  requiredMemory: document.getElementById('required-memory'),
  requiredGpuCount: document.getElementById('required-gpu-count'),
  preferredGpu: document.getElementById('preferred-gpu'),
  preferredPartition: document.getElementById('preferred-partition'),
  requireSameNode: document.getElementById('require-same-node'),
  recommendationLimit: document.getElementById('recommendation-limit'),
  savedViewChips: document.getElementById('saved-view-chips'),
  savedViewName: document.getElementById('saved-view-name'),
  saveView: document.getElementById('save-view-button'),
  resourceWatchEnabled: document.getElementById('resource-watch-enabled'),
  resourceWatchStatus: document.getElementById('resource-watch-status'),
  recommend: document.getElementById('recommend-button'),
  recommendation: document.getElementById('recommendation'),
  serverListMeta: document.getElementById('server-list-meta'),
  serverListPager: document.getElementById('server-list-pager'),
  serverListPageStatus: document.getElementById('server-list-page-status'),
  serverListPreviousPage: document.getElementById('server-list-previous-page'),
  serverListNextPage: document.getElementById('server-list-next-page'),
  serverNavigator: document.getElementById('server-navigator'),
  serverNavigatorDrag: document.getElementById('server-navigator-drag'),
  serverNavigatorList: document.getElementById('server-navigator-list'),
  serverNavigatorCount: document.getElementById('server-navigator-count'),
  serverNavigatorSearch: document.getElementById('server-navigator-search'),
  serverNavigatorEmpty: document.getElementById('server-navigator-empty'),
  serverNavigatorPosition: document.getElementById('server-navigator-position'),
  serverNavigatorStatus: document.getElementById('server-navigator-status'),
  previousServer: document.getElementById('previous-server'),
  nextServer: document.getElementById('next-server'),
  collapseDashboard: document.getElementById('collapse-dashboard'),
  serverConfigPath: document.getElementById('server-config-path'),
  autoSyncServers: document.getElementById('auto-sync-servers'),
  discoverServerConfig: document.getElementById('discover-server-config'),
  importServerConfig: document.getElementById('import-server-config'),
  importStatus: document.getElementById('import-status'),
  dialogKicker: document.getElementById('dialog-kicker'),
  dialogTitle: document.getElementById('dialog-title'),
  dialogDescription: document.getElementById('dialog-description'),
  settingsDisclosureTools: document.getElementById('settings-disclosure-tools'),
  onboardingProgress: document.getElementById('onboarding-progress'),
  onboardingWelcome: document.getElementById('onboarding-welcome'),
  profileSettings: document.getElementById('profile-settings'),
  settingsNav: document.getElementById('settings-nav'),
  extensionsSettings: document.getElementById('extensions-settings'),
  codexEnabled: document.getElementById('quota-usage-enabled'),
  importPanel: document.getElementById('import-panel'),
  migratePanel: document.getElementById('migrate-panel'),
  migrateCopyImage: document.getElementById('migrate-copy-image'),
  migrateSaveImage: document.getElementById('migrate-save-image'),
  migrateExportFile: document.getElementById('migrate-export-file'),
  migrateExportStatus: document.getElementById('migrate-export-status'),
  migrateQrWrap: document.getElementById('migrate-qr-wrap'),
  migrateQrCanvas: document.getElementById('migrate-qr-canvas'),
  migratePasteImage: document.getElementById('migrate-paste-image'),
  migrateImportFile: document.getElementById('migrate-import-file'),
  migrateIncludeSecrets: document.getElementById('migrate-include-secrets'),
  migrateIncludeKeys: document.getElementById('migrate-include-keys'),
  migratePassphraseFields: document.getElementById('migrate-passphrase-fields'),
  migratePassphrase: document.getElementById('migrate-passphrase'),
  migratePassphraseConfirm: document.getElementById('migrate-passphrase-confirm'),
  migrateImportPassWrap: document.getElementById('migrate-import-pass-wrap'),
  migrateImportPassphrase: document.getElementById('migrate-import-passphrase'),
  migratePrivacy: document.getElementById('migrate-privacy'),
  migrateSummary: document.getElementById('migrate-summary'),
  migrateImportStatus: document.getElementById('migrate-import-status'),
  migrateIncludePrefs: document.getElementById('migrate-include-prefs'),
  migrateServerList: document.getElementById('migrate-server-list'),
  migrateSelectAll: document.getElementById('migrate-select-all'),
  migrateSelectNone: document.getElementById('migrate-select-none'),
  migrateTtl: document.getElementById('migrate-ttl'),
  migrateLanStart: document.getElementById('migrate-lan-start'),
  migrateLanStatus: document.getElementById('migrate-lan-status'),
  migrateLanUrl: document.getElementById('migrate-lan-url'),
  migrateLanFetch: document.getElementById('migrate-lan-fetch'),
  migrateImportPreview: document.getElementById('migrate-import-preview'),
  migrateImportModeWrap: document.getElementById('migrate-import-mode-wrap'),
  migrateModeOverwrite: document.getElementById('migrate-mode-overwrite'),
  migrateModeMerge: document.getElementById('migrate-mode-merge'),
  migrateApplyPrefs: document.getElementById('migrate-apply-prefs'),
  migrateImportConfirm: document.getElementById('migrate-import-confirm'),
  migrateImportCheck: document.getElementById('migrate-import-check'),
  serverSettingsHeading: document.getElementById('server-settings-heading'),
  closeSettings: document.getElementById('close-settings'),
  cancelSettings: document.getElementById('cancel-settings'),
  onboardingLater: document.getElementById('onboarding-later'),
  onboardingBack: document.getElementById('onboarding-back'),
  onboardingNext: document.getElementById('onboarding-next'),
  saveSettings: document.getElementById('save-settings'),
  toast: document.getElementById('toast'),
};

let currentProfile = null;
// Extensions → quota monitoring: one master switch (profile.codex_usage_enabled) for the
// taskbar strip and every provider; per-app choices live in the strip's right-click menu.
let quotaMonitorState = {providers: {}, selected: null, primary: null};
let quotaMonitorTimer = null;
let quotaMonitorBusy = false;
let codexSettingsBusy = false;
let pendingAliasChoices = [];
let aliasChoiceDeferredThisSession = false;
let aliasChoicePromptedSignature = '';
let importAliasChoiceDrafts = [];
let currentSnapshot = null;
let refreshTimer = null;
let refreshPollTimer = null;
let refreshPollGeneration = 0;
let refreshDeferredWhileHidden = false;
let viewportScrollGeneration = 0;
let suppressExpandFollowScroll = 0;
const userExpandedDetails = new WeakSet();
let toastTimer = null;
let updateCheckTimer = null;
let updateCheckInFlight = false;
let updateAvailableShown = false;
let latestUpdateAction = 'browser';
let latestUpdateActionReason = '';
let whatsNewPromptedVersion = '';
let whatsNewActiveVersion = '';
let latestUpdateProgress = {state: 'idle', phase: 'idle'};
let updateProgressPollTimer = null;
let lastUpdateCheckAt = 0;
let api = null;
let settingsMode = 'settings';
let onboardingStep = 1;
let onboardingDiscoveryStarted = false;
let serverDiscoveryGeneration = 0;
let serverEditorSequence = 0;
let settingsServerDrafts = [];
let settingsServerQuery = '';
let settingsServerPageOffset = 0;
let settingsServerMultiSelect = false;
let settingsServerSelectedDrafts = new Set();
let settingsSaveInFlight = false;
let draggedServerDraftIndex = -1;
let pendingIgnoredSshAliases = new Set();
let dashboardDisclosureMode = 'default';
const UPDATE_CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000;
const UPDATE_CHECK_RETRY_MS = 5 * 60 * 1000;
const UPDATE_CHECK_TIMEOUT_RETRY_MS = 15 * 60 * 1000;
const UPDATE_CHECK_ON_FOCUS_AFTER_MS = 60 * 60 * 1000;
let updateCheckFailures = 0;
let nextUpdateCheckAt = 0;
// A fixed 5-minute retry polled GitHub all night while offline and made a
// rate limit (403/429) worse: back off 5, 10, 20 ... minutes, at most 6 hours.
// Timeouts / DNS / network start at 15 minutes so a bad link is not hammered.
function updateRetryDelay(failures, code) {
  if (code === 'update_rate_limited') return 60 * 60 * 1000;
  const steps = Math.max(0, Math.min(10, (failures || 1) - 1));
  if (code === 'update_timeout' || code === 'update_dns_failed' || code === 'update_network_failed') {
    return Math.min(UPDATE_CHECK_INTERVAL_MS, UPDATE_CHECK_TIMEOUT_RETRY_MS * 2 ** Math.min(steps, 4));
  }
  return Math.min(UPDATE_CHECK_INTERVAL_MS, UPDATE_CHECK_RETRY_MS * 2 ** steps);
}
let recommendationRequested = false;
let activeServerId = '';
let serverNavigationFrame = null;
let serverNavSpyObserver = null;
const serverNavSpyIntersecting = new Set();
let serverNavigationSyncPausedUntil = 0;
// While set, live card reconcile must not cancel navigate follow-ups or snap
// scroll back to the pre-click anchor (often the bottom H100 ACP card).
let sidebarJumpServerId = '';
let sidebarJumpUntil = 0;
// Token survives viewportScrollGeneration bumps from refresh()/pointerdown so
// multi-frame centering is not cancelled mid-jump (that left the viewport on
// the pre-click bottom/H100 card when revision was unchanged).
let sidebarJumpGeneration = 0;
let sidebarJumpAssertFrame = null;
let stuckChromeFrame = null;
let cachedTitlebarHeightPx = 62;
let lastStuckServerId = '';
let lastStickyActiveModule = null;
let lastLocationStripKey = '';
const lastServerHeadHeightByCard = new WeakMap();
const expandedServerHeadHeight = new WeakMap();

function reserveServerHeadSpace(card, head, stuck) {
  const wantStuck = Boolean(stuck);
  const wasStuck = head.classList.contains('is-stuck');
  // Capture expanded height only while unstuck; once sticky, stay out of the
  // scroll-path measure loop so unchanged frames skip forced reflows.
  if (!wasStuck) {
    expandedServerHeadHeight.set(card, head.getBoundingClientRect().height);
  }
  if (wasStuck === wantStuck) return;
  head.classList.toggle('is-stuck', wantStuck);
  let spacer = card.querySelector('.server-head-spacer');
  if (!spacer) {
    spacer = document.createElement('div');
    spacer.className = 'server-head-spacer';
    spacer.setAttribute('aria-hidden', 'true');
    head.after(spacer);
  }
  const delta = wantStuck ? Math.max(0, (expandedServerHeadHeight.get(card) || head.getBoundingClientRect().height)
    - head.getBoundingClientRect().height) : 0;
  spacer.style.height = `${layoutPxFromViewportRect(delta)}px`;
}

const lastStuckServerHeadHeightByCard = new WeakMap();
let serverNavigationCards = [];
let serverNavigationCardsById = new Map();
let serverNavigatorQuery = '';
let serverNavigatorFilter = 'all';
let serverNavigatorSearchFrame = null;
let serverNavigatorVisibleIds = [];
let serverNavigatorItems = new Map();
let serverNavigatorPositions = new Map();
let serverNavigatorSide = 'right';
let serverNavigatorDragState = null;
let suppressServerNavigatorDragClick = false;
let favoriteServerIds = new Set();
let pinnedServerIds = new Set();
let favoriteGpuKeys = new Set();
let favoriteGpuServerIds = new Set();
const openProcessCommands = new Set();
const UI_ZOOM_STORAGE_KEY = 'vram-radar.ui-zoom';
const PINNED_STORAGE_KEY = 'vram-radar.pinned-server-ids';
const UI_ZOOM_MIN = 0.5;
const UI_ZOOM_MAX = 1.5;
const UI_ZOOM_STEP = 0.05;
let uiZoom = 1;
const favoriteGpuOnlyViewByServer = new Map();
let taskWatchesExpanded = false;
let monitoringPaused = false;
let profileServerListReference = null;
let profileServersById = new Map();
let lastRenderedRevision = null;
let lastSummaryRenderSignature = '';
let lastNavigatorRenderSignature = '';
const renderedServerCardSignatures = new Map();
let resourceWatchMatched = false;
let resourceWatchLastNotificationAt = 0;
let resourceWatchEvaluation = null;
let resourceWatchCriteriaRevision = 0;
let resourceWatchDebounceTimer = null;
const RESOURCE_WATCH_COOLDOWN_MS = 15 * 60 * 1000;
const clusterNodePages = new Map();
const clusterNodeRequestGenerations = new Map();
const CLUSTER_NODE_PAGE_SIZE = 75;
const SERVER_FLEET_PAGE_SIZE = 50;
const LARGE_SERVER_FLEET_THRESHOLD = 100;
const SERVER_NAVIGATOR_RENDER_LIMIT = 80;
const SERVER_EDITOR_PAGE_SIZE = 20;
let serverFleetPageOffset = 0;
const openClusters = new Set();
const lastOpenedModuleByServer = new Map();
const lastOpenedModuleTitleByServer = new Map();
const MAX_SERVER_LEAVE_MEMORY = 24;
const serverLeaveMemory = new Map();
const openTaskGroups = new Set();
const openDirectoryNodes = new Set();
const openContextNotes = new Set();
const directoryTrees = new Map();
const directoryRequestTokens = new Map();
// Pending folder reads by request key (see loadDirectoryTree).
const directoryLoadsInFlight = new Map();
const directoryFreshnessDeadlines = new Map();
let directoryRequestSequence = 0;
let directoryFreshnessTimer = null;
const MAX_DIRECTORY_ROOTS_PER_SERVER = 32;
const DIRECTORY_FRESHNESS_ERROR_RETRY_MS = 30_000;
const MAX_OPEN_PROCESS_COMMANDS = 64;
const MAX_OPENED_MODULE_MEMORY = MAX_SERVER_LEAVE_MEMORY;

function prunePrefixedServerKeys(collection, knownIds) {
  const keys = collection instanceof Map ? [...collection.keys()] : [...collection];
  for (const key of keys) {
    const serverId = String(key).split(':')[0];
    if (!knownIds.has(serverId)) collection.delete(key);
  }
}

function pruneBoundedMap(map, limit) {
  while (map.size > limit) {
    const oldest = map.keys().next().value;
    map.delete(oldest);
  }
}

function pruneServerScopedUiState(servers) {
  const knownIds = new Set((servers || []).map(server => server.server_id || server.id).filter(Boolean));
  for (const map of [
    favoriteGpuOnlyViewByServer,
    lastOpenedModuleByServer,
    lastOpenedModuleTitleByServer,
    directoryTrees,
    clusterNodePages,
    clusterNodeRequestGenerations,
    serverLeaveMemory,
  ]) {
    for (const serverId of [...map.keys()]) {
      if (!knownIds.has(serverId)) map.delete(serverId);
    }
  }
  // Prefixed keys: serverId:... (and optional :closed suffix).
  prunePrefixedServerKeys(openClusters, knownIds);
  prunePrefixedServerKeys(openTaskGroups, knownIds);
  prunePrefixedServerKeys(openDirectoryNodes, knownIds);
  prunePrefixedServerKeys(openContextNotes, knownIds);
  prunePrefixedServerKeys(openProcessCommands, knownIds);
  prunePrefixedServerKeys(directoryFreshnessDeadlines, knownIds);
  prunePrefixedServerKeys(directoryRequestTokens, knownIds);
  prunePrefixedServerKeys(directoryLoadsInFlight, knownIds);
  pruneBoundedMap(lastOpenedModuleByServer, MAX_OPENED_MODULE_MEMORY);
  pruneBoundedMap(lastOpenedModuleTitleByServer, MAX_OPENED_MODULE_MEMORY);
  while (openProcessCommands.size > MAX_OPEN_PROCESS_COMMANDS) {
    const oldest = openProcessCommands.values().next().value;
    openProcessCommands.delete(oldest);
  }
}

const uiRenderMetrics = Object.seal({
  fullRenders: 0,
  serverCardCreates: 0,
  directoryRepaints: 0,
  navigatorBuilds: 0,
  deferredWhileSettings: 0,
});
window.__VRAM_RADAR_PERF__ = uiRenderMetrics;
// Live snapshot arrived while Settings was open; flush on close so pane switches
// are not fighting card reconcile / sticky chrome on the UI thread.
let deferredSnapshotWhileSettings = null;

function profileServerFor(serverId) {
  const servers = currentProfile?.servers || [];
  if (servers !== profileServerListReference) {
    profileServerListReference = servers;
    profileServersById = new Map(servers.map(server => [server.id, server]));
  }
  return profileServersById.get(serverId);
}

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const activeLocale = () => window.VRAMRadarI18n?.language === 'en' ? 'en-US' : 'zh-CN';
const localizedText = value => window.VRAMRadarI18n?.translateText(value, window.VRAMRadarI18n.language) || value;
const number = value => value == null ? '未知' : Number(value).toLocaleString(activeLocale(), {maximumFractionDigits: 2});
const ICONS = Object.freeze({
  alert: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7.5v5"></path><path d="M12 16.5h.01"></path>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"></path><path d="M10 21h4"></path>',
  cancelled: '<circle cx="12" cy="12" r="9"></circle><path d="m9 9 6 6"></path><path d="m15 9-6 6"></path>',
  check: '<circle cx="12" cy="12" r="9"></circle><path d="m8.5 12 2.25 2.25 4.75-4.75"></path>',
  chevron: '<path d="m7 10 5 5 5-5"></path>',
  clock: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
  copy: '<rect x="8" y="8" width="11" height="11" rx="1.5"></rect><path d="M16 8V5H5v11h3"></path>',
  file: '<path d="M7 3.5h6l4 4V20H7z"></path><path d="M13 3.5V8h4"></path>',
  folder: '<path d="M3.5 7.5h6l2-2h9v13h-17z"></path>',
  link: '<path d="M9.5 14.5 14.5 9.5"></path><path d="M7.5 16.5H6a3.5 3.5 0 0 1 0-7h3"></path><path d="M16.5 7.5H18a3.5 3.5 0 0 1 0 7h-3"></path>',
  memory: '<rect x="5" y="7" width="14" height="10" rx="2"></rect><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 10h2M3 14h2M19 10h2M19 14h2"></path>',
  pause: '<circle cx="12" cy="12" r="9"></circle><path d="M10 9v6M14 9v6"></path>',
  pin: '<path d="M12 21v-7"></path><path d="M8.5 4.5h7l-1.2 5.2 2.2 2.3v1.5H7.5v-1.5l2.2-2.3z"></path>',
  play: '<circle cx="12" cy="12" r="9"></circle><path d="m10.5 9 4.5 3-4.5 3z"></path>',
  star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9z"></path>',
  terminal: '<rect x="3.5" y="5" width="17" height="14" rx="2"></rect><path d="m7 9 3 3-3 3M12.5 15h4"></path>',
  user: '<circle cx="12" cy="8.5" r="3.25"></circle><path d="M5.75 19c.65-3.35 2.74-5.25 6.25-5.25s5.6 1.9 6.25 5.25"></path>',
  users: '<circle cx="9.5" cy="8.5" r="3"></circle><path d="M3.75 18.5c.6-3.15 2.52-4.9 5.75-4.9 1.24 0 2.29.26 3.14.76"></path><path d="M15 6.3a2.8 2.8 0 0 1 0 5.4M15.3 13.9c2.72.28 4.35 1.82 4.95 4.6"></path>',
});
const icon = (name, className = 'ui-icon') => `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;
const stateLabel = state => ({
  connecting: '正在配置中', online: '监控就绪', stale: '数据已过期', offline: '网络不可达', auth_required: '需要认证',
  security_blocked: '安全阻止', misconfigured: '配置异常', disabled: '监控已暂停'
})[state] || state;
const backendLabel = backend => backend === 'sensecore_acp' ? '云任务' : backend === 'local' ? '本地 GPU 实时显存' : backend === 'slurm_ssh' ? 'Slurm GPU 调度状态' : 'GPU 实时显存';
const taskStateLabel = state => ({
  PENDING: '排队', QUEUEING: '排队', WAIT_QUOTA: '等配额', STARTING: '启动',
  RUNNING: '运行', COMPLETING: '收尾', CONFIGURING: '准备', SUSPENDED: '挂起',
  COMPLETED: '完成', SUCCEEDED: '完成', FAILED: '失败', CANCELLED: '已取消',
  DELETING: '删除中', DELETED: '已删除',
  TIMEOUT: '超时', OUT_OF_MEMORY: '内存不足', UNKNOWN: '—'
})[state] || state;
const taskStateClass = state => ({
  PENDING: 'pending', QUEUEING: 'pending', WAIT_QUOTA: 'pending', STARTING: 'pending',
  RUNNING: 'running', COMPLETING: 'running', CONFIGURING: 'pending', SUSPENDED: 'warning',
  COMPLETED: 'completed', SUCCEEDED: 'completed', FAILED: 'failed', CANCELLED: 'cancelled',
  DELETING: 'neutral', DELETED: 'neutral',
  TIMEOUT: 'failed', OUT_OF_MEMORY: 'failed', UNKNOWN: 'neutral'
})[state] || 'neutral';
const taskStateIcon = state => ({
  PENDING: 'clock', QUEUEING: 'clock', WAIT_QUOTA: 'clock', STARTING: 'clock',
  RUNNING: 'play', COMPLETING: 'clock', CONFIGURING: 'clock', SUSPENDED: 'pause',
  COMPLETED: 'check', SUCCEEDED: 'check', FAILED: 'alert', CANCELLED: 'cancelled',
  TIMEOUT: 'clock', OUT_OF_MEMORY: 'memory', UNKNOWN: 'clock'
})[state] || 'clock';


function clampUiZoom(value) {
  const numberValue = Number(value);
  if (!Number.isFinite(numberValue)) return 1;
  return Math.min(UI_ZOOM_MAX, Math.max(UI_ZOOM_MIN, Math.round(numberValue * 100) / 100));
}

function loadUiZoomPreference() {
  try {
    const stored = localStorage.getItem(UI_ZOOM_STORAGE_KEY);
    if (stored == null || stored === '') return 1;
    return clampUiZoom(stored);
  } catch (_error) {
    return 1;
  }
}

function persistUiZoomPreference(value) {
  try { localStorage.setItem(UI_ZOOM_STORAGE_KEY, String(value)); } catch (_error) {}
}

function syncUiZoomControls() {
  if (!ui.uiZoomValue) return;
  ui.uiZoomValue.textContent = `${Math.round(uiZoom * 100)}%`;
  if (ui.uiZoomOut) ui.uiZoomOut.disabled = uiZoom <= UI_ZOOM_MIN + 1e-9;
  if (ui.uiZoomIn) ui.uiZoomIn.disabled = uiZoom >= UI_ZOOM_MAX - 1e-9;
}

function applyUiZoom(value, {persist = true, announce = false} = {}) {
  uiZoom = clampUiZoom(value);
  document.documentElement.style.setProperty('--ui-zoom', String(uiZoom));
  if (persist) persistUiZoomPreference(uiZoom);
  syncUiZoomControls();
  if (announce) showToast(`界面缩放 ${Math.round(uiZoom * 100)}%`);
  if (typeof syncStickyLayoutOffsets === 'function') syncStickyLayoutOffsets();
  scheduleStuckChromeUpdate();
  return uiZoom;
}

function nudgeUiZoom(delta) {
  return applyUiZoom(uiZoom + delta, {announce: true});
}

function loadPinnedFromStorage() {
  try {
    const raw = JSON.parse(localStorage.getItem(PINNED_STORAGE_KEY) || '[]');
    return new Set(Array.isArray(raw) ? raw.map(String).filter(Boolean) : []);
  } catch (_error) {
    return new Set();
  }
}

function persistPinnedToStorage(ids) {
  try { localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify([...ids])); } catch (_error) {}
}

function formatSlurmDuration(value) {
  const raw = String(value || '').trim();
  if (!raw || raw === 'N/A' || raw === 'Unknown' || raw === 'NOT_SET') return '--';
  if (raw === 'UNLIMITED') return '不限时';
  if (raw === 'Partition_Limit') return '分区默认';
  const [dayPart, timePart] = raw.includes('-') ? raw.split('-', 2) : [null, raw];
  const pieces = timePart.split(':');
  if (!pieces.every(piece => /^\d+$/.test(piece)) || ![2, 3].includes(pieces.length)) return raw;
  const days = dayPart == null ? 0 : Number(dayPart);
  const hours = pieces.length === 3 ? Number(pieces[0]) : 0;
  const minutes = Number(pieces[pieces.length - 2]);
  const seconds = Number(pieces[pieces.length - 1]);
  const units = [];
  if (days) units.push(`${days}天`);
  if (hours) units.push(`${hours}小时`);
  if (minutes) units.push(`${minutes}分钟`);
  if (seconds && units.length < 2) units.push(`${seconds}秒`);
  return units.slice(0, 2).join('') || '0分钟';
}

function formatTaskTimestamp(value) {
  if (!value || value === 'Unknown' || value === 'N/A') return '--';
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return value;
  return new Intl.DateTimeFormat(activeLocale(), {
    month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(date);
}

function formatTaskLocation(task) {
  if (task.nodes) return task.nodes;
  const reason = String(task.reason || '').replace(/^\((.*)\)$/, '$1');
  return ({
    Priority: '等待调度优先级', Resources: '等待 GPU 资源', Dependency: '等待依赖任务',
    ReqNodeNotAvail: '请求节点暂不可用', QOSMaxJobsPerUserLimit: '已达到用户任务上限',
  })[reason] || reason || '等待分配';
}

function schedulerStateLabel(value) {
  const raw = String(value || '').toLowerCase();
  const normalized = raw.replace(/[+*~#@%$-]+$/g, '');
  return ({
    alloc: '已分配', comp: '即将完成', down: '不可用', drain: '排空中', drng: '正在排空',
    fail: '故障', idle: '空闲', maint: '维护中', mix: '部分占用', resv: '已保留', unk: '未知',
  })[normalized] || value || '未知';
}

function schedulerStateClass(value) {
  const normalized = String(value || '').toLowerCase().replace(/[+*~#@%$-]+$/g, '');
  if (normalized === 'idle') return 'idle';
  if (normalized === 'mix') return 'partial';
  if (['alloc', 'comp', 'resv'].includes(normalized)) return 'busy';
  return 'unavailable';
}

const formatGpuType = value => String(value || '未知卡型').replace(/\s+x(\d+)/gi, ' × $1');

function formatTime(value) {
  if (!value) return '从未成功';
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? value : date.toLocaleString(activeLocale());
}

function formatRetry(value) {
  if (!value) return '';
  const seconds = Math.max(0, Math.round((new Date(value).valueOf() - Date.now()) / 1000));
  return seconds > 0 ? `约 ${seconds} 秒后自动重试` : '即将自动重试';
}

function shadeHex(hex, shade = 0) {
  const raw = String(hex || '').replace('#', '');
  if (raw.length !== 6) return hex;
  let r = parseInt(raw.slice(0, 2), 16);
  let g = parseInt(raw.slice(2, 4), 16);
  let b = parseInt(raw.slice(4, 6), 16);
  if (shade) {
    const lift = shade > 0 ? shade : shade * 0.55;
    r = Math.max(0, Math.min(255, Math.round(r + (shade > 0 ? (255 - r) : r) * lift)));
    g = Math.max(0, Math.min(255, Math.round(g + (shade > 0 ? (255 - g) : g) * lift)));
    b = Math.max(0, Math.min(255, Math.round(b + (shade > 0 ? (255 - b) : b) * lift)));
  }
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
}

function statusTonePalette(tone) {
  // Same-hue micro-gradients per status (not a positional green->red spectrum).
  const bases = {
    healthy: '#48e0ae',
    normal: '#2aad84',
    warning: '#e8ad54',
    critical: '#ef7f87',
    unknown: '#2a3531',
    idle: '#2a3531'
  };
  const base = bases[tone] || bases.unknown;
  return {
    mid: base,
    top: shadeHex(base, 0.28),
    bottom: shadeHex(base, -0.35),
    stroke: shadeHex(base, -0.18),
    deep: shadeHex(base, -0.12),
    lite: shadeHex(base, 0.22)
  };
}

function capacityTape(summary) {
  const freeKnown = summary.free_vram_gib != null;
  const free = Math.max(0, Number(summary.free_vram_gib) || 0);
  const total = Number(summary.total_vram_gib);
  const totalKnown = freeKnown && Number.isFinite(total) && total > 0;
  const percent = totalKnown ? Math.max(0, Math.min(100, Math.round(free / total * 100))) : null;
  const tone = percent == null ? 'unknown' : percent <= 15 ? 'critical' : percent <= 30 ? 'warning' : 'healthy';
  const toneLabel = tone === 'critical' ? '紧张' : tone === 'warning' ? '偏低' : tone === 'healthy' ? '充足' : '未知';
  const cellCount = 18;
  const activeCount = percent == null ? 0 : Math.min(cellCount, Math.max(percent > 0 ? 1 : 0, Math.round(percent / 100 * cellCount)));
  // Per-state coloring (healthy teal / warning amber / critical red / idle muted).
  // Lit cells share one same-hue vertical micro-gradient; no positional green->red spectrum.
  // Unique gradient ids per tape instance. All fills are inline attrs — CSS fill:url(#...) from
  // an external stylesheet resolves against the CSS URL and breaks SVG paint servers.
  const tapeUid = `tape-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const idleGradId = `${tapeUid}-idle`;
  const liveGradId = `${tapeUid}-live`;
  const palette = statusTonePalette(tone === 'unknown' ? 'healthy' : tone);
  const cellGrads = [
    `<linearGradient id="${idleGradId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#354540"/><stop offset="100%" stop-color="#1c2622"/></linearGradient>`,
    `<linearGradient id="${liveGradId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${palette.top}"/><stop offset="48%" stop-color="${palette.mid}"/><stop offset="100%" stop-color="${palette.bottom}"/></linearGradient>`
  ];
  const cells = Array.from({length: cellCount}, (_, index) => {
    const x = 17 + index * 16;
    if (index >= activeCount) {
      // Inline style fill beats inherited CSS fill:none on .capacity-tape; solid fallback if paint server misses.
      return `<rect class="tape-cell" x="${x}" y="22" width="10" height="30" rx="1" style="fill:url(#${idleGradId}) #2a3531;stroke:#44534e"></rect>`;
    }
    // Unique per-tape gradient + inline style fill with solid same-hue fallback (keeps cells visible in WebView2).
    return `<rect class="tape-cell available" x="${x}" y="22" width="10" height="30" rx="1" style="fill:url(#${liveGradId}) ${palette.mid};stroke:${palette.stroke}"></rect>`;
  }).join('');
  const percentLabel = percent == null ? '--' : `${percent}<small>%</small>`;
  const totalLabel = totalKnown ? `总量 ${number(total)} GiB` : '总量待补充';
  const accessible = totalKnown
    ? `在线显存池，可用 ${number(free)} GiB，共 ${number(total)} GiB，可用率 ${percent}%，状态${toneLabel}`
    : freeKnown ? `在线显存池，可用 ${number(free)} GiB，总量暂不可用` : '平台未提供实时显存';
  return `<div class="capacity-visual ${tone}" role="img" aria-label="${escapeHtml(accessible)}"><div class="capacity-visual-head"><span>可用比例</span><strong>${percentLabel}</strong></div><svg class="capacity-tape" viewBox="0 0 320 72" aria-hidden="true" focusable="false"><defs>${cellGrads.join('')}</defs><rect class="tape-frame" x="8" y="14" width="304" height="46" rx="4"></rect>${cells}<path class="tape-baseline" d="M8 66h304"></path><path class="tape-ticks" d="M8 66v4M104 66v4M200 66v4M312 66v4"></path></svg><div class="capacity-scale"><span>${freeKnown ? '0 GiB' : '—'}</span><span>${escapeHtml(totalLabel)}</span></div></div>`;
}

function renderSummary(summary) {
  const unknownPlatforms = Number(summary.unknown_capacity_servers) || 0;
  const capacityScope = unknownPlatforms
    ? `<span>已知 GPU 合计</span> · <span>容量未知的平台：</span>${number(unknownPlatforms)}`
    : '所有监控就绪 GPU 合计';
  return `<article class="metric capacity-metric"><div class="metric-copy"><div class="metric-label">当前可用显存</div><div class="metric-value"><strong>${number(summary.free_vram_gib)}</strong><span>GiB</span></div><div class="metric-detail">${capacityScope}</div></div>${capacityTape(summary)}</article><div class="metric-stack"><article class="metric compact-metric"><div class="metric-label">监控就绪</div><div class="metric-value"><strong>${number(summary.online_servers)}</strong><span>/ ${number(summary.total_servers)}</span></div><div class="metric-detail">连接就绪 / 资源已读取</div></article><article class="metric compact-metric"><div class="metric-label">已读取 GPU</div><div class="metric-value"><strong>${number(summary.total_gpus)}</strong><span data-i18n-count="${escapeHtml(String(summary.total_gpus ?? ''))}">块</span></div><div class="metric-detail">仅统计当前成功读取的数据</div></article></div>`;
}

function setRefreshClock(text, active = false) {
  ui.refreshClock.innerHTML = `<i class="${active ? 'reading' : ''}" aria-hidden="true"></i><span>${escapeHtml(text)}</span>`;
}

function memoryTrack(used, total, label = '显存占用率', valueLabel = '已使用') {
  const percent = total ? Math.min(100, Math.max(0, Math.round(used / total * 100))) : 0;
  const tone = percent >= 85 ? 'critical' : percent >= 70 ? 'warning' : 'normal';
  // GPU bars: same-hue status micro-gradient (normal green / warning amber / critical red).
  const palette = statusTonePalette(tone);
  return `<progress class="memory-track ${tone}" style="--memory-fill:linear-gradient(90deg, ${palette.deep} 0%, ${palette.mid} 55%, ${palette.lite} 100%)" role="progressbar" max="100" value="${percent}" aria-label="${escapeHtml(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-valuetext="${escapeHtml(valueLabel)} ${percent}%">${percent}%</progress>`;
}

function renderCpuOverview(server) {
  const cpu = server.cpu;
  if (!cpu || typeof cpu !== 'object') return '';
  const english = window.VRAMRadarI18n?.language === 'en';
  const logicalCores = Number(cpu.logical_cores);
  const hasCores = Number.isInteger(logicalCores) && logicalCores > 0;
  const physicalCores = Number(cpu.physical_cores);
  const hasPhysical = Number.isInteger(physicalCores) && physicalCores > 0;
  const usagePercent = Number(cpu.usage_percent);
  const hasUsage = Number.isFinite(usagePercent) && usagePercent >= 0 && usagePercent <= 100;
  const mhz = Number(cpu.cpu_mhz);
  const hasMhz = Number.isFinite(mhz) && mhz > 0;
  const modelName = String(cpu.model_name || '').trim();
  const loadAverage = Array.isArray(cpu.load_average) ? cpu.load_average.slice(0, 3).map(Number) : [];
  const hasLoadAverage = loadAverage.length === 3 && loadAverage.every(value => Number.isFinite(value) && value >= 0);
  const periods = ['/1min', '/5min', '/15min'];
  let coreLabel;
  if (hasCores && hasPhysical) {
    coreLabel = english
      ? `${number(physicalCores)}p/${number(logicalCores)}c`
      : `${number(physicalCores)}\u7269\u7406/${number(logicalCores)}\u903b\u8f91`;
  } else if (hasCores) {
    coreLabel = english ? `${number(logicalCores)}c` : `${number(logicalCores)}\u6838`;
  } else {
    coreLabel = english ? 'cores?' : '\u6838?';
  }
  const mhzMarkup = hasMhz
    ? `<span class="cpu-overview-mhz"><strong>${escapeHtml(mhz >= 1000 ? `${number(Math.round(mhz / 100) / 10)}GHz` : `${number(Math.round(mhz))}MHz`)}</strong></span>`
    : '';
  const loadKicker = english ? 'load' : '\u8d1f\u8f7d';
  const loadSep = '<span class="cpu-sep" aria-hidden="true">\u00b7</span>';
  const loadMarkup = hasLoadAverage
    ? `<span class="cpu-load-values"><span class="cpu-load-kicker">${escapeHtml(loadKicker)}</span>${loadAverage.map((value, index) => `<span class="cpu-load-item"><strong>${escapeHtml(number(value))}</strong><small>${escapeHtml(periods[index])}</small></span>`).join(loadSep)}</span>`
    : `<span class="cpu-load-values"><div class="cpu-load-unavailable">${escapeHtml(localizedText('\u4e0d\u53ef\u7528'))}</div></span>`;
  const memoryTotal = Number(cpu.memory_total_gib);
  const memoryUsed = Number(cpu.memory_used_gib);
  const memoryAvailable = Number(cpu.memory_available_gib);
  const hasMemory = Number.isFinite(memoryTotal) && memoryTotal > 0 && (Number.isFinite(memoryUsed) || Number.isFinite(memoryAvailable));
  const usedGib = Number.isFinite(memoryUsed) ? memoryUsed : (Number.isFinite(memoryAvailable) ? Math.max(0, memoryTotal - memoryAvailable) : null);
  const memoryPercent = hasMemory && usedGib != null ? Math.min(100, Math.max(0, Math.round(usedGib / memoryTotal * 100))) : null;
  const memoryMarkup = hasMemory && usedGib != null
    ? `<span class="cpu-overview-mem"><small>${escapeHtml(english ? 'mem' : '\u5185\u5b58')}</small><strong>${escapeHtml(`${number(usedGib)}/${number(memoryTotal)} GiB`)}</strong>${memoryPercent == null ? '' : `<small>${escapeHtml(`${memoryPercent}%`)}</small>`}</span>`
    : '';
  const usageMarkup = hasUsage ? `<strong class="cpu-overview-usage">${escapeHtml(formatCpuPercent(cpu.usage_percent))}</strong>` : '';
  const tipBits = [
    localizedText("CPU 使用率：表示最近一次采样区间内，主机全部逻辑 CPU 处于非空闲状态的时间占比。该指标反映整台主机的总体活动程度，不代表某个进程的 CPU 使用率，也不等同于 GPU 利用率。"),
    localizedText("系统负载：1、5、15 分钟数值分别表示对应时间窗口内，正在运行、等待 CPU 调度或处于不可中断等待状态的平均任务数量。负载是任务数量而非百分比；较高负载可能来自计算需求，也可能来自 I/O 等待。"),
    localizedText("核心数量与负载判断：物理核心表示处理器的实际计算核心，逻辑核心表示操作系统可调度的执行单元，启用 SMT 或超线程后两者可能不同。可将负载与逻辑核心数结合观察，例如 16 个逻辑核心对应负载 16，表示平均任务数量与可调度单元数相当；是否存在瓶颈仍需结合 CPU 使用率、I/O 和持续时间判断。"),
    localizedText("主机内存：此处统计系统 RAM，不包含 GPU 显存。可用内存优先采用内核提供的 MemAvailable，包含预计可回收的部分缓存；因此，可用内存不等于完全未使用的内存。容量以 GiB 为单位，1 GiB 等于 2³⁰ 字节。"),
    localizedText("数据时效与缺失值：各项指标来自最近一次服务器采样，不能视为连续实时测量。连接中断或数据过期时，请结合卡片上的最后成功时间判断；上次读取的数据仅供参考。未获取到的指标不应按零值理解。"),
];
  const explanationTitle = localizedText("CPU 指标说明");
  const explanationHtml = tipBits.map(text => `<p>${escapeHtml(text)}</p>`).join('');
  const sep = '<span class="cpu-sep" aria-hidden="true">\u00b7</span>';
  const parts = [];
  parts.push('<span class="cpu-overview-kicker">CPU</span>');
  if (usageMarkup) parts.push(usageMarkup);
  if (usageMarkup || hasCores) parts.push(sep);
  parts.push(`<strong class="cpu-overview-cores">${escapeHtml(coreLabel)}</strong>`);
  if (mhzMarkup) { parts.push(sep); parts.push(mhzMarkup); }
  if (memoryMarkup) { parts.push(sep); parts.push(memoryMarkup); }
  parts.push(sep);
  parts.push(loadMarkup);
  parts.push(`<details class="cpu-overview-help"><summary title="${escapeHtml(explanationTitle)}">${escapeHtml(localizedText('\u8bf4\u660e'))}</summary><div class="cpu-overview-help-body">${explanationHtml}</div></details>`);
  return `<section class="cpu-overview" aria-label="${escapeHtml(localizedText('\u4e3b\u673a CPU'))}" title="${escapeHtml(explanationTitle)}"><div class="cpu-overview-line">${parts.join('')}</div></section>`;
}

function favoriteGpuKey(serverId, gpuIndex) {
  return `${serverId}:${String(gpuIndex)}`;
}

function isFavoriteGpu(serverId, gpuIndex) {
  return favoriteGpuKeys.has(favoriteGpuKey(serverId, gpuIndex));
}

function serverMatchesFavoriteFilter(serverId) {
  return favoriteServerIds.has(serverId) || favoriteGpuServerIds.has(serverId);
}

function renderFavoriteGpuButton(serverId, gpuIndex) {
  const favorite = isFavoriteGpu(serverId, gpuIndex);
  const label = favorite
    ? `取消收藏这张 GPU ${gpuIndex}`
    : `收藏这张 GPU ${gpuIndex}`;
  return `<button class="favorite-gpu${favorite ? ' active' : ''}" type="button" data-server-id="${escapeHtml(serverId)}" data-gpu-index="${escapeHtml(gpuIndex)}" aria-pressed="${favorite}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}">${icon('star')}</button>`;
}

function renderLiveTable(server) {
  const serverId = server.server_id;
  const hasFavoriteGpus = [...favoriteGpuKeys].some(key => key.startsWith(`${serverId}:`));
  const onlyFavorites = Boolean(favoriteGpuOnlyViewByServer.get(serverId));
  const visibleGpus = (server.gpus || []).filter(gpu => !onlyFavorites || isFavoriteGpu(serverId, gpu.gpu_index));
  const toolbar = hasFavoriteGpus
    ? `<div class="live-gpu-toolbar"><button class="button compact-button toggle-favorite-gpu-only${onlyFavorites ? ' active' : ''}" type="button" data-server-id="${escapeHtml(serverId)}" aria-pressed="${onlyFavorites}" title="${escapeHtml(localizedText(onlyFavorites ? '显示全部 GPU' : '只看收藏 GPU'))}">${escapeHtml(localizedText('只看收藏 GPU'))}</button></div>`
    : '';
  const emptyRow = onlyFavorites && !visibleGpus.length
    ? `<tr class="gpu-filter-empty"><td colspan="6">${escapeHtml(localizedText('暂无收藏 GPU'))}</td></tr>`
    : '';
  const memoryTable = `${toolbar}<div class="table-wrap" role="region" aria-label="GPU 实时显存，可横向滚动"><table><caption class="sr-only">GPU 实时显存</caption><thead><tr><th scope="col">GPU</th><th scope="col">卡型</th><th scope="col">已用显存</th><th scope="col">空闲显存</th><th scope="col">利用率</th><th scope="col">温度</th></tr></thead><tbody>${visibleGpus.map(gpu => `<tr class="gpu-row" data-server-id="${escapeHtml(serverId)}" data-gpu-index="${escapeHtml(gpu.gpu_index)}"><td class="gpu-index-cell">${renderFavoriteGpuButton(serverId, gpu.gpu_index)}<span>GPU ${escapeHtml(gpu.gpu_index)}</span></td><td>${escapeHtml(gpu.gpu_type)}</td><td class="memory-cell"><div class="memory-values"><strong>${number(gpu.memory_used_gib)} GiB</strong><span>总量 ${number(gpu.memory_total_gib)} GiB</span></div>${memoryTrack(gpu.memory_used_gib, gpu.memory_total_gib)}</td><td>${number(gpu.memory_free_gib)} GiB</td><td>${gpu.utilization_percent == null ? '未知' : `${number(gpu.utilization_percent)}%`}</td><td>${gpu.temperature_c == null ? '未知' : `${number(gpu.temperature_c)} °C`}</td></tr>`).join('')}${emptyRow}</tbody></table></div>`;
  return memoryTable + renderCpuOverview(server) + renderDirectProcessModule(server);
}

function taskBadge(state, count = null, label = null) {
  const visibleLabel = label || taskStateLabel(state);
  const countMarkup = count == null ? '' : `<strong>${number(count)}</strong>`;
  return `<span class="task-badge ${taskStateClass(state)}" aria-label="${escapeHtml(visibleLabel)}">${icon(taskStateIcon(state), 'badge-icon')}<span>${escapeHtml(visibleLabel)}</span>${countMarkup}</span>`;
}

function renderTaskUser(task, currentUser) {
  const user = String(task.user || '').trim();
  if (!user) return '<span class="task-user unknown">未提供</span>';
  const isSelf = Boolean(currentUser && user === currentUser);
  return `<span class="task-user${isSelf ? ' self' : ''}"><span>${escapeHtml(user)}</span>${isSelf ? '<span class="self-user-tag">我</span>' : ''}</span>`;
}

const formatTaskGpuCount = value => value == null ? '未记录' : `${number(value)} 张`;

function contextCopyButton(value, label) {
  const text = String(value ?? '').trim();
  if (!text) return '';
  return `<button class="context-copy" type="button" data-copy-value="${escapeHtml(text)}" aria-label="复制${escapeHtml(label)}" title="复制${escapeHtml(label)}">${icon('copy')}</button>`;
}

function copyableValue(value, label) {
  const text = String(value ?? '').trim();
  const safeText = escapeHtml(text || '--');
  return `<span class="copyable-value"><span title="${safeText}">${safeText}</span>${contextCopyButton(text, label)}</span>`;
}

function renderTaskLocation(task) {
  const text = String(formatTaskLocation(task) ?? '').trim();
  const safeText = escapeHtml(text || '--');
  const label = escapeHtml(localizedText('节点或排队原因，可左右滚动'));
  return `<span class="copyable-value"><span class="task-location-scroll" tabindex="0" role="region" aria-label="${label}" title="${safeText}">${safeText}</span>${contextCopyButton(text, '节点或排队原因')}</span>`;
}

function renderTaskName(task) {
  const name = String(task.name || '').trim();
  if (!name) return '<span class="task-name missing">未记录</span>';
  const safeName = escapeHtml(name);
  if (Array.from(name).length <= 32) return `<span class="task-name" title="${safeName}">${safeName}</span>`;
  return `<details class="task-name-details"><summary title="查看完整任务名称：${safeName}"><span class="task-name-preview">${safeName}</span><span class="task-name-hint"><span class="when-closed">展开</span><span class="when-open">收起</span></span></summary><div class="task-name-full">${safeName}</div></details>`;
}

function taskCompletionKey(kind, task) {
  if (kind === 'slurm') {
    const jobId = String(task.job_id || '').trim();
    const submittedAt = String(task.submitted_at || '').trim();
    return submittedAt ? `slurm:${jobId}:${submittedAt}` : `slurm:${jobId}`;
  }
  const pid = String(task.pid || '').trim();
  if (kind === 'local_process') return /^[0-9a-f]{64}$/.test(task.process_identity || '') ? `local_process:${pid}:${task.process_identity}` : '';
  return `process:${pid}`;
}

function taskCompletionWatchButton(serverId, kind, task, currentUser) {
  const mine = task.owner_scope === 'mine' || (currentUser && task.user === currentUser);
  const taskId = String(kind === 'slurm' ? task.job_id : task.pid || '').trim();
  if (!taskId) return '';
  const taskKey = taskCompletionKey(kind, task);
  if (!taskKey) return `<button class="task-watch-toggle" type="button" disabled title="尚未读到进程身份，请刷新后重试">${icon('bell')}<span>关注</span></button>`;
  const watched = (currentProfile?.task_completion_watches || []).some(item => (
    item.server_id === serverId
    && (item.task_key === taskKey || (
      kind === 'process' && item.task_kind === 'process' && String(item.task_id) === taskId
    ))
  ));
  const label = String(task.name || task.command_preview || (kind === 'slurm' ? taskId : `PID ${taskId}`)).trim();
  const owner = String(task.user || '').trim();
  const ownerScope = mine ? 'mine' : (owner ? 'other' : 'unknown');
  const watchTitle = watched
    ? '取消单独提醒'
    : (mine ? '单独关注完成提醒' : '仅关注这个用户的这一项任务');
  return `<button class="task-watch-toggle" type="button" data-server-id="${escapeHtml(serverId)}" data-task-key="${escapeHtml(taskKey)}" data-task-kind="${escapeHtml(kind)}" data-task-id="${escapeHtml(taskId)}" data-task-label="${escapeHtml(label)}" data-task-owner="${escapeHtml(owner)}" data-task-owner-scope="${ownerScope}" aria-pressed="${watched}" title="${watchTitle}">${icon('bell')}<span>${watched ? '已关注' : '关注'}</span></button>`;
}

function renderTaskTable(tasks, recent = false, currentUser = '', emptyMessage = '', serverId = '') {
  if (!tasks.length) return `<div class="module-empty">${escapeHtml(emptyMessage || (recent ? '所选时间范围内没有可显示的 GPU 终态任务' : '当前没有排队或运行中的 GPU 任务'))}</div>`;
  const timeHeaders = recent ? '<th scope="col">结束时间</th>' : '<th scope="col">提交时间</th><th scope="col">时间限额</th>';
  const timeCells = task => recent
    ? `<td class="time-value" data-label="结束时间">${escapeHtml(formatTaskTimestamp(task.ended_at))}</td>`
    : `<td class="time-value" data-label="提交时间">${escapeHtml(formatTaskTimestamp(task.submitted_at))}</td><td class="time-value" data-label="时间限额">${escapeHtml(formatSlurmDuration(task.time_limit))}</td>`;
  const runDuration = task => !recent && task.state === 'PENDING' ? '尚未开始' : formatSlurmDuration(task.elapsed);
  const actionHeader = recent ? '' : '<th scope="col">提醒</th>';
  return `<div class="table-wrap task-table" role="region" aria-label="GPU 任务列表，可横向滚动"><table><caption class="sr-only">${recent ? '近 24 小时 GPU 任务结果' : '当前 GPU 任务队列'}</caption><thead><tr><th scope="col">用户</th><th scope="col">任务 ID</th><th scope="col">任务名称</th><th scope="col">状态</th><th scope="col">节点或排队原因</th><th scope="col">运行时长</th>${timeHeaders}<th scope="col">占用 GPU</th>${actionHeader}</tr></thead><tbody>${tasks.map(task => `<tr><td data-label="用户">${renderTaskUser(task, currentUser)}</td><td class="mono copyable-cell" data-label="任务 ID">${copyableValue(task.job_id, '任务 ID')}</td><td class="task-name-cell" data-label="任务名称">${renderTaskName(task)}</td><td data-label="状态">${taskBadge(task.state)}</td><td class="task-location" data-label="节点或排队原因">${renderTaskLocation(task)}</td><td class="time-value" data-label="运行时长">${escapeHtml(runDuration(task))}</td>${timeCells(task)}<td class="number-value" data-label="占用 GPU">${escapeHtml(formatTaskGpuCount(task.gpu_count))}</td>${recent ? '' : `<td data-label="提醒">${taskCompletionWatchButton(serverId, 'slurm', task, currentUser)}</td>`}</tr>`).join('')}</tbody></table></div>`;
}

function partitionTasksByOwner(items, currentUser) {
  const result = {mine: [], others: []};
  (items || []).forEach(task => {
    if (currentUser && task.user === currentUser) result.mine.push(task);
    else result.others.push(task);
  });
  return result;
}

function moduleOpen(serverId, moduleKey, defaultOpen = false) {
  const key = `${serverId}:${moduleKey}`;
  if (openClusters.has(key)) return ' open';
  if (openClusters.has(`${key}:closed`)) return '';
  return defaultOpen ? ' open' : '';
}

function taskGroupOpen(serverId, moduleKey, group, defaultOpen = false) {
  const key = `${serverId}:${moduleKey}:${group}`;
  if (openTaskGroups.has(key)) return ' open';
  if (openTaskGroups.has(`${key}:closed`)) return '';
  return defaultOpen ? ' open' : '';
}

function contextNoteOpen(serverId, key) {
  return openContextNotes.has(`${serverId}:${key}`) ? ' open' : '';
}

function renderModuleContext(serverId, key, text) {
  return `<details class="module-context" data-context-note="${escapeHtml(key)}" data-server-id="${escapeHtml(serverId)}"${contextNoteOpen(serverId, key)}><summary>说明</summary><p>${text}</p></details>`;
}

function renderTaskPeriod(title, tasks, recent, currentUser, emptyMessage, historySupported = true, serverId = '') {
  const body = recent && !historySupported
    ? '<div class="module-empty">当前服务器未提供近期任务历史，仍可查看当前任务。</div>'
    : renderTaskTable(tasks, recent, currentUser, emptyMessage, serverId);
  return `<section class="task-period"><header class="task-period-head"><h6>${escapeHtml(title)}</h6><span>${number(tasks.length)} 条</span></header>${body}</section>`;
}

function renderTaskOwnerGroup(server, options) {
  const {key, title, subtitle, iconName, active, recent, currentUser, historySupported, defaultOpen, activeEmpty, recentEmpty} = options;
  const meta = `${number(active.length)} 当前 · ${number(recent.length)} 近期`;
  const secondary = subtitle ? `<small>${escapeHtml(subtitle)}</small>` : '';
  return `<details class="task-group task-owner-group ${escapeHtml(key)}" data-task-group="${escapeHtml(key)}" data-task-module="cluster-tasks" data-server-id="${escapeHtml(server.server_id)}"${taskGroupOpen(server.server_id, 'cluster-tasks', key, defaultOpen)}><summary><span class="task-owner-heading">${icon(iconName, 'owner-icon')}<span><h5>${escapeHtml(title)}</h5>${secondary}</span></span><span class="task-group-meta">${escapeHtml(meta)} ${icon('chevron', 'task-group-chevron')}</span></summary><div class="task-owner-content">${renderTaskPeriod('正在运行与排队', active, false, currentUser, activeEmpty, true, server.server_id)}${renderTaskPeriod(`过去 ${number((server.tasks || {}).history_window_hours || 24)} 小时结果`, recent, true, currentUser, recentEmpty, historySupported, server.server_id)}</div></details>`;
}

function formatElapsedSeconds(value) {
  if (value == null || String(value).trim() === '' || !Number.isFinite(Number(value)) || Number(value) < 0) return '不可用';
  let seconds = Math.max(0, Math.floor(Number(value)));
  const days = Math.floor(seconds / 86400);
  seconds %= 86400;
  const hours = Math.floor(seconds / 3600);
  seconds %= 3600;
  const minutes = Math.floor(seconds / 60);
  const units = [];
  if (days) units.push(`${days}天`);
  if (hours) units.push(`${hours}小时`);
  if (minutes) units.push(`${minutes}分钟`);
  if (!units.length) units.push(`${seconds}秒`);
  return units.slice(0, 2).join('');
}

function renderProcessElapsed(process) {
  if (!process.timing_status) return escapeHtml(formatElapsedSeconds(process.elapsed_seconds));
  const label = process.timing_status === 'unverified' ? '计时待确认' : '运行时长不可用';
  const observed = Number(process.observed_running_seconds);
  const detail = Number.isFinite(observed) && observed >= 30
    ? `<small>${escapeHtml(localizedText('已观测运行至少'))} ${escapeHtml(formatElapsedSeconds(observed))}</small>` : '';
  return `<span class="process-timing-status">${escapeHtml(localizedText(label))}${detail}</span>`;
}

function formatCpuPercent(value) {
  if (value == null || value === '') return localizedText('不可用');
  const cpuPercent = Number(value);
  return Number.isFinite(cpuPercent) && cpuPercent >= 0
    ? `${number(cpuPercent)}%`
    : localizedText('不可用');
}

function processCommandKey(serverId, process) {
  return `${serverId || ''}:${process?.pid ?? ''}:${process?.started_at || ''}`;
}

function processCommandOpenAttr(serverId, process) {
  return openProcessCommands.has(processCommandKey(serverId, process)) ? ' open' : '';
}

function processMetadataExplanation(process) {
  if (process.metadata_reason === 'pid_namespace_unmapped') return '当前连接使用独立的 PID 视图，尚未取得此 GPU PID 的映射；这不代表 SSH 账号权限不足。';
  if (process.metadata_reason === 'pid_not_visible') return '当前进程视图中找不到此 PID；可能位于其他容器或已退出，不能据此判定权限不足。';
  if (process.metadata_reason === 'proc_unreadable') return '当前环境无法读取此进程的 /proc 信息。';
  if (process.metadata_reason === 'query_unavailable') return '进程详情查询未返回结果，原因尚未确定。';
  if (process.metadata_reason === 'not_sampled') return '本次尚未采集到进程详情。';
  return '未获取到进程详情；可能与进程隔离、权限或采样时进程变化有关。';
}

function renderProcessName(process, serverId = '') {
  const preview = String(process.command_preview || '').trim()
    .replaceAll('[已隐藏]', localizedText('[已隐藏]'));
  const command = preview
    ? `<details class="process-command-details" data-server-id="${escapeHtml(serverId)}" data-process-pid="${escapeHtml(process.pid)}" data-process-started="${escapeHtml(process.started_at || '')}"${processCommandOpenAttr(serverId, process)}><summary>查看命令摘要</summary><code>${escapeHtml(preview)}</code><small>敏感参数已遮盖${process.command_truncated ? ' · 已安全截断' : ''}</small></details>`
    : process.command_visibility === 'hidden_for_privacy'
    ? '<span class="process-command-missing">其他用户命令摘要未启用</span>'
    : `<span class="process-command-missing">${escapeHtml(localizedText(processMetadataExplanation(process)))}</span>`;
  return `<div class="process-name-stack">${renderTaskName(process)}${command}</div>`;
}

function renderProcessAllocations(process) {
  const allocations = process.allocations || [];
  if (!allocations.length) return '<span class="process-gpu-allocation muted">GPU 未识别</span>';
  return `<div class="process-gpu-list">${allocations.map(allocation => `<span class="process-gpu-allocation"><strong>${allocation.gpu_index == null ? 'GPU 未识别' : `GPU ${escapeHtml(allocation.gpu_index)}`}</strong><small>${allocation.memory_used_gib == null ? '显存未知' : `${number(allocation.memory_used_gib)} GiB`}</small></span>`).join('')}</div>`;
}

function renderProcessPid(process) {
  const gpuPid = copyableValue(process.pid, 'PID');
  if (!process.visible_pid || String(process.visible_pid) === String(process.pid)) return gpuPid;
  return `<div class="process-name-stack">${gpuPid}<small class="process-command-missing">${escapeHtml(localizedText('当前环境 PID'))} ${copyableValue(process.visible_pid, '当前环境 PID')}</small></div>`;
}

function renderLocalGpuAccess(server, stale) {
  const state = server.processes || {};
  const rows = state.local_gpu_access || [];
  const title = stale ? '上次环境 GPU 设备访问进程' : '当前环境 GPU 设备访问进程';
  const explanation = stale
    ? '这是上次读取的环境进程，不能据此判断它们现在仍在运行。'
    : '这些进程属于当前 SSH 账号，可读取用户、命令和时间。GPU 设备访问不证明正在执行 GPU 计算；显存归属仍需宿主机 PID 映射。';
  const note = state.local_gpu_access_limited ? '<p class="process-command-missing">本次环境进程扫描已达读取上限，列表可能不完整。</p>' : '';
  const content = rows.length
    ? `<div class="table-wrap task-table process-table local-gpu-access-table" role="region" aria-label="当前环境 GPU 设备访问进程，可横向滚动"><table><caption class="sr-only">${escapeHtml(localizedText(title))}</caption><thead><tr><th scope="col">用户</th><th scope="col">当前环境 PID</th><th scope="col">进程 / 任务</th><th scope="col">运行时长</th><th scope="col">启动时间</th><th scope="col">提醒</th></tr></thead><tbody>${rows.map(process => `<tr><td data-label="用户">${renderTaskUser(process, state.current_user)}</td><td class="mono copyable-cell" data-label="当前环境 PID">${copyableValue(process.pid, '当前环境 PID')}</td><td class="task-name-cell process-name-cell" data-label="进程 / 任务">${renderProcessName(process, server.server_id)}</td><td class="time-value" data-label="运行时长">${renderProcessElapsed(process)}</td><td class="time-value" data-label="启动时间">${process.started_at ? escapeHtml(formatTaskTimestamp(process.started_at)) : escapeHtml(localizedText('不可用'))}</td><td data-label="提醒">${taskCompletionWatchButton(server.server_id, 'local_process', process, state.current_user)}</td></tr>`).join('')}</tbody></table></div>`
    : `<div class="module-empty">${state.local_gpu_access_supported ? '当前环境未读到可确认的 GPU 设备访问进程。' : '当前环境尚未提供可读的 GPU 设备访问进程信息。'}</div>`;
  return `<details class="task-group task-owner-group process-owner-group" data-task-group="process-local-access" data-task-module="gpu-processes" data-server-id="${escapeHtml(server.server_id)}"${taskGroupOpen(server.server_id, 'gpu-processes', 'process-local-access', true)}><summary><span class="task-owner-heading">${icon('user', 'owner-icon')}<span><h5>${escapeHtml(localizedText(title))}</h5><small>与上方 GPU 记录分开显示</small></span></span><span class="task-group-meta">${number(rows.length)} 个 ${icon('chevron', 'task-group-chevron')}</span></summary><div class="task-owner-content"><p class="process-command-missing">${escapeHtml(localizedText(explanation))}</p>${content}${note}</div></details>`;
}

function renderProcessTable(processes, currentUser, emptyMessage, serverId = '') {
  if (!processes.length) return `<div class="module-empty">${escapeHtml(emptyMessage)}</div>`;
  return `<div class="table-wrap task-table process-table" role="region" aria-label="当前 GPU 进程，可横向滚动"><table><caption class="sr-only">当前 GPU 进程</caption><thead><tr><th scope="col">用户</th><th scope="col">PID</th><th scope="col">进程 / 任务</th><th scope="col">GPU 明细</th><th scope="col">显存合计</th><th scope="col">进程 CPU</th><th scope="col">运行时长</th><th scope="col">启动时间</th><th scope="col">提醒</th></tr></thead><tbody>${processes.map(process => `<tr><td data-label="用户">${renderTaskUser(process, currentUser)}</td><td class="mono copyable-cell" data-label="PID">${renderProcessPid(process)}</td><td class="task-name-cell process-name-cell" data-label="进程 / 任务">${renderProcessName(process, serverId)}</td><td data-label="GPU 明细">${renderProcessAllocations(process)}</td><td class="number-value" data-label="显存合计">${process.memory_used_gib == null ? '未知' : `${number(process.memory_used_gib)} GiB`}</td><td class="number-value" data-label="进程 CPU">${escapeHtml(formatCpuPercent(process.cpu_percent))}</td><td class="time-value" data-label="运行时长">${renderProcessElapsed(process)}</td><td class="time-value" data-label="启动时间">${process.started_at ? escapeHtml(formatTaskTimestamp(process.started_at)) : escapeHtml(localizedText('不可用'))}</td><td data-label="提醒">${taskCompletionWatchButton(serverId, 'process', process, currentUser)}</td></tr>`).join('')}</tbody></table></div>`;
}

function renderProcessOwnerGroup(server, options) {
  const {key, title, subtitle, iconName, processes, currentUser, defaultOpen, emptyMessage} = options;
  const secondary = subtitle ? `<small>${escapeHtml(subtitle)}</small>` : '';
  return `<details class="task-group task-owner-group process-owner-group ${escapeHtml(key)}" data-task-group="${escapeHtml(key)}" data-task-module="gpu-processes" data-server-id="${escapeHtml(server.server_id)}"${taskGroupOpen(server.server_id, 'gpu-processes', key, defaultOpen)}><summary><span class="task-owner-heading">${icon(iconName, 'owner-icon')}<span><h5>${escapeHtml(title)}</h5>${secondary}</span></span><span class="task-group-meta">${number(processes.length)} 个 ${icon('chevron', 'task-group-chevron')}</span></summary><div class="task-owner-content">${renderProcessTable(processes, currentUser, emptyMessage, server.server_id)}</div></details>`;
}

function renderDirectProcessModule(server) {
  const processState = server.processes;
  const stale = server.connection?.state !== 'online';
  const moduleTitle = stale ? '上次 GPU 进程' : 'GPU 进程';
  const moduleStatus = processState?.supported
    ? `${number((processState.active || []).length)} 个可见进程`
    : '进程信息不可用';
  const visibilityText = stale
    ? '这是上次成功采样时可见的 GPU 进程，不能据此判断它们现在仍在运行。'
    : '显示当前直连服务器可见的 GPU 进程；不是调度队列，不包含排队或完成历史。可见命令只显示经过敏感参数遮盖与长度限制的摘要，其他用户摘要还需在服务器设置中开启。';
  const moduleHead = `<summary><span class="cluster-heading"><h4>${moduleTitle}</h4></span><span class="task-summary"><span class="process-summary-pill">${escapeHtml(moduleStatus)}</span></span><span class="details-chevron">${icon('chevron')}</span></summary>`;
  const context = renderModuleContext(
    server.server_id,
    'process-scope',
    `${escapeHtml(visibilityText)}${processState?.metadata_limited ? ' 进程较多，部分用户与时间详情将在后续刷新中补齐。' : ''}`,
  );
  if (!processState?.supported) {
    const warning = processState?.warning || (stale ? '这份上次读取的数据尚未包含 GPU 进程；下一次成功刷新后会自动补充。' : '等待下一次刷新获取 GPU 进程。');
    return `<details class="cluster-module process-module" data-module="gpu-processes" data-server-id="${escapeHtml(server.server_id)}"${moduleOpen(server.server_id, 'gpu-processes', false)}>${moduleHead}<div class="cluster-content"><div class="module-empty process-unavailable">${escapeHtml(warning)}</div>${context}</div></details>`;
  }
  const currentUser = String(processState.current_user || '').trim();
  const groups = {mine: [], others: [], unknown: []};
  (processState.active || []).forEach(process => {
    if (process.owner_scope === 'mine') groups.mine.push(process);
    else if (process.owner_scope === 'other') groups.others.push(process);
    else groups.unknown.push(process);
  });
  const otherUsers = new Set(groups.others.map(process => String(process.user || '').trim()).filter(Boolean));
  let ownerGroups = renderProcessOwnerGroup(server, {
    key: 'process-mine', title: '我的进程', subtitle: currentUser, iconName: 'user',
    processes: groups.mine, currentUser, defaultOpen: true, emptyMessage: '当前没有我的 GPU 进程',
  }) + renderProcessOwnerGroup(server, {
    key: 'process-others', title: '其他用户', subtitle: `${number(otherUsers.size)} 位`, iconName: 'users',
    processes: groups.others, currentUser, defaultOpen: false, emptyMessage: '当前没有可见的其他用户 GPU 进程',
  });
  if (groups.unknown.length) {
    ownerGroups += renderProcessOwnerGroup(server, {
      key: 'process-unknown', title: '归属不可见', subtitle: processState.pid_view === 'isolated' ? '容器 PID 映射未提供' : '未获取到进程归属', iconName: 'users',
      processes: groups.unknown, currentUser, defaultOpen: false, emptyMessage: '',
    });
  }
  if (processState.pid_view === 'isolated' && groups.unknown.length) ownerGroups += renderLocalGpuAccess(server, stale);
  return `<details class="cluster-module process-module" data-module="gpu-processes" data-server-id="${escapeHtml(server.server_id)}"${moduleOpen(server.server_id, 'gpu-processes', false)}>${moduleHead}<div class="cluster-content"><div class="task-owner-stack">${ownerGroups}</div>${context}</div></details>`;
}

function schedulerMemoryMeter(node) {
  if (node.allocation_detail_supported === false) {
    return '<span class="scheduler-memory-unavailable">节点分配明细不可读</span>';
  }
  const total = node.total_vram_gib == null ? Number.NaN : Number(node.total_vram_gib);
  const free = node.free_vram_gib == null ? Number.NaN : Number(node.free_vram_gib);
  const perGpu = node.memory_per_gpu_gib == null ? Number.NaN : Number(node.memory_per_gpu_gib);
  const allocatedGpus = Number(node.allocated_gpus);
  if (![total, free, perGpu, allocatedGpus].every(Number.isFinite) || total <= 0 || perGpu <= 0) {
    return '<span class="scheduler-memory-unavailable">未配置单卡显存，无法计算</span>';
  }
  const allocated = Math.min(total, Math.max(0, allocatedGpus * perGpu));
  return `<div class="memory-cell scheduler-memory-cell"><div class="memory-values"><strong>已分配 ${number(allocated)} GiB</strong><span>调度器未分配 ${number(free)} / ${number(total)} GiB</span></div>${memoryTrack(allocated, total, 'GPU 调度占用率', '已分配（按整卡）')}<small class="scheduler-memory-note">按 Slurm 已分配整卡计算，不代表进程实时显存</small></div>`;
}

function renderClusterModule(server) {
  const tasks = server.tasks || {active: [], recent: [], counts: {}, history_supported: false};
  const currentUser = String(tasks.current_user || '').trim();
  const activeByOwner = partitionTasksByOwner(tasks.active || [], currentUser);
  const recentByOwner = partitionTasksByOwner(tasks.recent || [], currentUser);
  const otherUsers = new Set([...activeByOwner.others, ...recentByOwner.others].map(task => String(task.user || '').trim()).filter(Boolean));
  const counts = tasks.counts || {};
  const queuedCount = counts.PENDING || 0;
  const configuringCount = counts.CONFIGURING || 0;
  const runningCount = (counts.RUNNING || 0) + (counts.COMPLETING || 0);
  const issueCount = (counts.SUSPENDED || 0) + (counts.FAILED || 0) + (counts.CANCELLED || 0) + (counts.TIMEOUT || 0) + (counts.OUT_OF_MEMORY || 0);
  const summaryItems = [
    ['PENDING', queuedCount, '排队'], ['CONFIGURING', configuringCount, '准备'], ['RUNNING', runningCount, '运行'],
    ['COMPLETED', counts.COMPLETED || 0, '完成'], ['FAILED', issueCount, '异常'],
  ].filter(([, count]) => count > 0);
  const summaryBadges = summaryItems.length
    ? summaryItems.map(([state, count, label]) => taskBadge(state, count, label)).join('')
    : '<span class="task-summary-empty">暂无 GPU 任务</span>';
  const clusterOpen = moduleOpen(server.server_id, 'cluster-tasks', false);
  const scopeText = `仅显示 Slurm 对当前登录账号可见的 GPU 任务；集群权限策略可能隐藏其他用户任务。任务名称来自提交者设置的 Slurm JobName；这里不是计算节点内的 PID 进程列表。${currentUser ? '' : ' 正在识别当前账号。'}`;
  const context = renderModuleContext(server.server_id, 'task-scope', escapeHtml(scopeText));
  const ownerGroups = currentUser
    ? renderTaskOwnerGroup(server, {
        key: 'mine', title: '我的任务', subtitle: currentUser, iconName: 'user',
        active: activeByOwner.mine, recent: recentByOwner.mine, currentUser, historySupported: Boolean(tasks.history_supported), defaultOpen: true,
        activeEmpty: '当前没有我的排队或运行中 GPU 任务', recentEmpty: '过去 24 小时内没有我的可见 GPU 终态任务',
      }) + renderTaskOwnerGroup(server, {
        key: 'others', title: '其他用户', subtitle: `${number(otherUsers.size)} 位`, iconName: 'users',
        active: activeByOwner.others, recent: recentByOwner.others, currentUser, historySupported: Boolean(tasks.history_supported), defaultOpen: false,
        activeEmpty: '当前账号未看到其他用户的活动 GPU 任务', recentEmpty: '过去 24 小时内当前账号未看到其他用户的 GPU 终态任务',
      })
    : renderTaskOwnerGroup(server, {
        key: 'visible', title: '当前可见任务', subtitle: '账号识别中', iconName: 'users',
        active: tasks.active || [], recent: tasks.recent || [], currentUser: '', historySupported: Boolean(tasks.history_supported), defaultOpen: true,
        activeEmpty: '当前没有可见的排队或运行中 GPU 任务', recentEmpty: '过去 24 小时内没有可见的 GPU 终态任务',
      });
  return `<details class="cluster-module" data-module="cluster-tasks" data-server-id="${escapeHtml(server.server_id)}"${clusterOpen}><summary><span class="cluster-heading"><h4>任务详情</h4></span><span class="task-summary">${summaryBadges}</span><span class="details-chevron">${icon('chevron')}</span></summary><div class="cluster-content"><div class="task-owner-stack">${ownerGroups}</div>${context}</div></details>`;
}

function renderSchedulerNodeRows(nodes) {
  return (nodes || []).slice(0, CLUSTER_NODE_PAGE_SIZE).map(node => `<tr><td class="copyable-cell">${copyableValue(node.node, '节点名')}</td><td title="${escapeHtml(node.partition)}">${escapeHtml(node.partition)}</td><td title="${escapeHtml(formatGpuType(node.gpu_type))} · ${number(node.memory_per_gpu_gib)} GiB/卡">${escapeHtml(formatGpuType(node.gpu_type))} · ${number(node.memory_per_gpu_gib)} GiB/卡</td><td>${node.allocation_detail_supported === false ? `未知（共 ${number(node.total_gpus)} 张）` : `${number(node.free_gpus)} 张（共 ${number(node.total_gpus)} 张）`}</td><td>${schedulerMemoryMeter(node)}</td><td>${number((node.tasks || []).length)}</td><td><span class="node-state ${schedulerStateClass(node.state)}" title="Slurm: ${escapeHtml(node.state)}">${escapeHtml(schedulerStateLabel(node.state))}</span></td></tr>`).join('');
}

function renderSchedulerNodeTable(nodes, label = 'GPU 节点容量') {
  if (!(nodes || []).length) return '<div class="module-empty">当前条件下没有节点</div>';
  return `<div class="table-wrap" role="region" aria-label="${escapeHtml(label)}，可横向滚动"><table class="scheduler-node-table"><colgroup><col class="node-name-column"><col class="node-partition-column"><col class="node-gpu-column"><col class="node-free-column"><col class="node-memory-column"><col class="node-tasks-column"><col class="node-state-column"></colgroup><caption class="sr-only">${escapeHtml(label)}</caption><thead><tr><th scope="col">节点</th><th scope="col">分区</th><th scope="col">卡型 / 单卡显存</th><th scope="col">空闲 GPU</th><th scope="col">调度显存占用</th><th scope="col">活动任务</th><th scope="col">节点状态</th></tr></thead><tbody>${renderSchedulerNodeRows(nodes)}</tbody></table></div>`;
}

function clusterNodePageState(serverId) {
  if (!clusterNodePages.has(serverId)) {
    clusterNodePages.set(serverId, {
      status: 'idle', nodes: [], offset: 0, total: 0, query: '', gpuType: '', partition: '',
      onlyAvailable: false, issuesOnly: false, error: '', revision: null,
    });
  }
  return clusterNodePages.get(serverId);
}

function largeClusterGroups(server) {
  return (Array.isArray(server.node_groups) ? server.node_groups : []).slice(0, 100);
}

function renderLargeClusterSummary(server) {
  const groups = largeClusterGroups(server);
  if (!groups.length) return '<div class="large-cluster-empty">容量汇总将在刷新后显示</div>';
  return `<div class="cluster-group-grid">${groups.map(group => {
    const totalNodes = group.total_nodes ?? group.node_count;
    const freeGpus = group.allocation_detail_supported === false ? null : (group.free_gpus ?? group.available_gpus);
    const totalGpus = group.total_gpus;
    const issueNodes = group.issue_nodes ?? group.unavailable_nodes ?? 0;
    return `<article class="cluster-group"><div><strong>${escapeHtml(formatGpuType(group.gpu_type))}</strong><span>${escapeHtml(group.partition || '未分区')}</span></div><dl><div><dt>空闲 GPU</dt><dd>${number(freeGpus)} / ${number(totalGpus)}</dd></div><div><dt>节点</dt><dd>${number(totalNodes)}</dd></div>${Number(issueNodes) ? `<div class="issue"><dt>异常</dt><dd>${number(issueNodes)}</dd></div>` : ''}</dl></article>`;
  }).join('')}</div>`;
}

function renderLargeClusterNodes(server) {
  const state = clusterNodePageState(server.server_id);
  const groups = largeClusterGroups(server);
  const gpuTypes = [...new Set(groups.map(group => String(group.gpu_type || '').trim()).filter(Boolean))].slice(0, 50);
  const partitions = [...new Set(groups.map(group => String(group.partition || '').trim()).filter(Boolean))].slice(0, 50);
  const controls = `<form class="cluster-node-filters" data-server-id="${escapeHtml(server.server_id)}"><label><span>搜索节点</span><input name="query" type="search" value="${escapeHtml(state.query)}" placeholder="节点名"></label><label><span>卡型</span><select name="gpuType"><option value="">全部卡型</option>${gpuTypes.map(value => `<option value="${escapeHtml(value)}"${state.gpuType === value ? ' selected' : ''}>${escapeHtml(formatGpuType(value))}</option>`).join('')}</select></label><label><span>分区</span><select name="partition"><option value="">全部分区</option>${partitions.map(value => `<option value="${escapeHtml(value)}"${state.partition === value ? ' selected' : ''}>${escapeHtml(value)}</option>`).join('')}</select></label><label class="check-label"><input name="onlyAvailable" type="checkbox"${state.onlyAvailable ? ' checked' : ''}><span>仅空闲</span></label><label class="check-label"><input name="issuesOnly" type="checkbox"${state.issuesOnly ? ' checked' : ''}><span>仅异常</span></label><button class="button apply-cluster-node-filters" type="submit">筛选</button></form>`;
  let body = '<div class="module-empty">展开后按页读取节点</div>';
  if (state.status === 'loading') body = '<div class="module-empty">正在读取节点…</div>';
  else if (state.status === 'error') body = `<div class="directory-error"><span>${escapeHtml(state.error)}</span><button class="button load-cluster-nodes" type="button" data-server-id="${escapeHtml(server.server_id)}">重试</button></div>`;
  else if (state.status === 'loaded') body = renderSchedulerNodeTable(state.nodes, '筛选后的 GPU 节点');
  const start = state.total ? state.offset + 1 : 0;
  const end = Math.min(state.total, state.offset + state.nodes.length);
  const pager = state.status === 'loaded' ? `<div class="cluster-node-pager"><span>${number(start)}--${number(end)} / ${number(state.total)}</span><button class="button cluster-node-page" type="button" data-server-id="${escapeHtml(server.server_id)}" data-page-offset="${Math.max(0, state.offset - CLUSTER_NODE_PAGE_SIZE)}"${state.offset <= 0 ? ' disabled' : ''}>上一页</button><button class="button cluster-node-page" type="button" data-server-id="${escapeHtml(server.server_id)}" data-page-offset="${state.offset + CLUSTER_NODE_PAGE_SIZE}"${state.offset + state.nodes.length >= state.total ? ' disabled' : ''}>下一页</button></div>` : '';
  return `${controls}${body}${pager}`;
}

function renderLargeClusterModule(server) {
  const totalNodes = server.cluster_summary?.total_nodes ?? server.large_cluster?.total_nodes ?? server.node_count;
  return `<section class="large-cluster-overview"><header><div><h4>集群容量</h4><p>${number(totalNodes)} 个节点 · 先按卡型和分区汇总</p></div><span class="large-cluster-badge">大集群模式</span></header>${renderLargeClusterSummary(server)}</section><details class="cluster-module large-cluster-nodes" data-module="cluster-nodes" data-server-id="${escapeHtml(server.server_id)}"${moduleOpen(server.server_id, 'cluster-nodes', false)}><summary><span class="cluster-heading"><h4>节点明细</h4><small>每页最多 ${CLUSTER_NODE_PAGE_SIZE} 个节点</small></span><span class="directory-summary">按需读取</span><span class="details-chevron">${icon('chevron')}</span></summary><div class="cluster-content">${renderLargeClusterNodes(server)}</div></details>`;
}

function repaintClusterNodes(serverId) {
  const server = currentSnapshot?.servers?.find(item => item.server_id === serverId);
  const card = document.getElementById(serverCardAnchor(serverId));
  const content = card?.querySelector('.large-cluster-nodes > .cluster-content');
  if (!server || !content) return false;
  content.innerHTML = renderLargeClusterNodes(server);
  return true;
}

async function loadClusterNodes(serverId, offset = 0, overrides = {}) {
  if (!api?.get_cluster_nodes) return;
  const requestGeneration = (clusterNodeRequestGenerations.get(serverId) || 0) + 1;
  clusterNodeRequestGenerations.set(serverId, requestGeneration);
  const previous = clusterNodePageState(serverId);
  const currentDataRevision = currentSnapshot?.servers?.find(server => server.server_id === serverId)?.connection?.data_revision ?? null;
  const next = {
    ...previous,
    ...overrides,
    offset: Math.max(0, Number(offset) || 0),
    status: 'loading',
    error: '',
    revision: currentDataRevision ?? overrides.revision ?? previous.revision,
  };
  const requestRevision = next.revision;
  clusterNodePages.set(serverId, next);
  repaintClusterNodes(serverId);
  try {
    const result = await api.get_cluster_nodes(
      serverId, next.offset, CLUSTER_NODE_PAGE_SIZE, next.query, next.gpuType,
      next.partition, next.onlyAvailable, next.issuesOnly,
      requestRevision,
    );
    if (clusterNodeRequestGenerations.get(serverId) !== requestGeneration) return;
    if (result?.code === 'snapshot_changed' && next.offset > 0) {
      showToast('节点状态已更新，已返回第一页');
      await loadClusterNodes(serverId, 0, {...next, revision: null});
      return;
    }
    if (!result?.ok) throw new Error(result?.error || '无法读取节点');
    const latestDataRevision = currentSnapshot?.servers?.find(server => server.server_id === serverId)?.connection?.data_revision ?? null;
    const responseRevision = result.revision ?? requestRevision;
    const revisionChanged = (requestRevision != null && responseRevision != null && String(requestRevision) !== String(responseRevision))
      || (latestDataRevision != null && responseRevision != null && String(latestDataRevision) !== String(responseRevision));
    if (revisionChanged) {
      clusterNodePages.delete(serverId);
      clusterNodeRequestGenerations.set(serverId, requestGeneration + 1);
      showToast('节点状态已更新，请重新读取');
      repaintClusterNodes(serverId);
      return;
    }
    const nodes = (result.nodes || result.items || []).slice(0, CLUSTER_NODE_PAGE_SIZE);
    clusterNodePages.set(serverId, {
      ...next,
      status: 'loaded',
      nodes,
      total: Number(result.total ?? nodes.length),
      offset: Number(result.cursor ?? result.offset ?? next.offset),
      revision: responseRevision,
    });
  } catch (error) {
    if (clusterNodeRequestGenerations.get(serverId) !== requestGeneration) return;
    clusterNodePages.set(serverId, {...next, status: 'error', nodes: [], error: error.message || String(error)});
  }
  if (clusterNodeRequestGenerations.get(serverId) !== requestGeneration) return;
  repaintClusterNodes(serverId);
}

function renderSchedulerTable(server) {
  const largeCluster = Boolean(server.large_cluster) || Array.isArray(server.node_groups);
  const capacity = largeCluster
    ? renderLargeClusterModule(server)
    : renderSchedulerNodeTable(server.nodes || []);
  const allocationWarning = server.slurm_capabilities?.node_allocation_detail === false
    ? '<div class="module-empty scheduler-capability-warning">当前账号无法读取 Slurm 全局节点分配明细。节点和可见任务仍会显示；为避免把其他用户占用误报为空闲，空闲容量按未知处理。</div>'
    : '';
  const queueWarning = server.slurm_capabilities?.task_gpu_request_detail === false
    ? '<div class="module-empty scheduler-capability-warning">当前 Slurm 不支持完整任务信息，已改用兼容读取方式；运行中节点上的任务仍会显示，尚未分配节点的 GPU 排队任务可能不可识别。</div>'
    : '';
  const scopeWarning = server.slurm_capabilities?.queue_scope_limited === true
    ? '<div class="module-empty scheduler-capability-warning">当前账号不能读取全局 Slurm 队列，已自动改为只显示当前账号的任务；GPU 节点仍会继续显示。</div>'
    : '';
  return allocationWarning + queueWarning + scopeWarning + capacity + renderClusterModule(server);
}

function accountForServer(server) {
  const account = server.account || {};
  return {
    username: String(account.username || server.processes?.current_user || server.tasks?.current_user || '').trim(),
    home_directory: String(account.home_directory || '').trim(),
  };
}

function renderAccountOverview(server) {
  if (server.backend === 'sensecore_acp') return '';
  const account = accountForServer(server);
  if (!account.username && !account.home_directory) return '';
  const user = account.username
    ? `<span class="account-fact">${icon('user')}<span><small>登录账号</small><strong>${escapeHtml(account.username)}</strong></span></span>`
    : '';
  const home = account.home_directory
    ? `<span class="account-fact account-home">${icon('folder')}<span><small>主目录</small><strong class="mono">${escapeHtml(account.home_directory)}</strong></span></span>`
    : `<span class="account-fact account-home missing">${icon('folder')}<span><small>主目录</small><strong>未返回</strong></span></span>`;
  return `<div class="account-overview" aria-label="登录账号和主目录">${user}${home}</div>`;
}

function formatFileSize(value) {
  if (value == null) return '--';
  const units = ['B', 'KiB', 'MiB', 'GiB', 'TiB'];
  let size = Math.max(0, Number(value));
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit += 1;
  }
  return `${size.toLocaleString(activeLocale(), {maximumFractionDigits: unit ? 1 : 0})} ${units[unit]}`;
}

function directoryNodeOpen(serverId, path) {
  return openDirectoryNodes.has(`${serverId}:${path}`) ? ' open' : '';
}

function configuredDefaultDirectory(serverId) {
  return String(profileServerFor(serverId)?.default_work_directory || '');
}

function directoryStateFromAccount(account, cache = null) {
  const tree = account?.directory_tree || {entries: []};
  const root = String(tree.root || account?.home_directory || '');
  return {
    status: 'loaded',
    account,
    root,
    rootSource: String(tree.root_source || 'home'),
    entries: [...(tree.entries || [])],
    truncated: Boolean(tree.truncated),
    loadedRoots: new Set(root ? [root] : []),
    loadedRootOrder: root ? [root] : [],
    cache: cache && typeof cache === 'object' ? {...cache} : null,
    refreshing: false,
    loadingPath: '',
    pathError: null,
  };
}

function mergeDirectoryAccount(serverId, existing, account, cache = null) {
  const tree = account?.directory_tree || {entries: []};
  const target = String(tree.root || '');
  if (!existing || target === existing.root) return directoryStateFromAccount(account, cache);
  const prefix = target.endsWith('/') ? target : `${target}/`;
  const rows = new Map();
  existing.entries.forEach(entry => {
    if (!String(entry.absolute_path || '').startsWith(prefix)) rows.set(entry.absolute_path, {...entry});
  });
  if (rows.has(target)) rows.get(target).has_more = false;
  (tree.entries || []).forEach(entry => rows.set(entry.absolute_path, entry));
  const loadedRoots = new Set(existing.loadedRoots || []);
  loadedRoots.add(target);
  const loadedRootOrder = [...(existing.loadedRootOrder || [])].filter(root => root !== target);
  loadedRootOrder.push(target);
  while (loadedRootOrder.length > MAX_DIRECTORY_ROOTS_PER_SERVER) {
    const evictedRoot = loadedRootOrder.shift();
    if (!evictedRoot || evictedRoot === existing.root) continue;
    loadedRoots.delete(evictedRoot);
    directoryFreshnessDeadlines.delete(directoryRequestKey(serverId, evictedRoot));
    [...rows.entries()].forEach(([absolutePath, entry]) => {
      const parent = String(entry.parent_absolute_path || '');
      if (parent === evictedRoot || parent.startsWith(`${evictedRoot}/`)) rows.delete(absolutePath);
    });
  }
  return {
    ...existing,
    status: 'loaded',
    account: {...existing.account, username: account?.username, home_directory: account?.home_directory},
    entries: [...rows.values()],
    truncated: existing.truncated || Boolean(tree.truncated),
    loadedRoots,
    loadedRootOrder,
    cache: cache && typeof cache === 'object' ? {...cache} : existing.cache,
    refreshing: false,
    loadingPath: '',
    pathError: null,
  };
}

function renderDirectoryEntries(serverId, state) {
  const entries = state.entries || [];
  if (!entries.length) return '<div class="module-empty">当前目录没有可显示的条目</div>';
  const byParent = new Map();
  entries.forEach(entry => {
    const parent = String(entry.parent_absolute_path || state.root || '');
    if (!byParent.has(parent)) byParent.set(parent, []);
    byParent.get(parent).push(entry);
  });
  const sortEntries = items => [...items].sort((left, right) => {
    const leftDirectory = left.kind === 'directory' ? 0 : 1;
    const rightDirectory = right.kind === 'directory' ? 0 : 1;
    return leftDirectory - rightDirectory || String(left.name).localeCompare(String(right.name), 'zh-CN');
  });
  const renderLevel = parent => sortEntries(byParent.get(parent) || []).map(entry => {
    const absolutePath = String(entry.absolute_path || `${state.root}/${entry.path}`.replace(/\/+/g, '/'));
    const safePath = escapeHtml(absolutePath);
    const modified = entry.modified_at ? formatTaskTimestamp(entry.modified_at) : '--';
    if (entry.kind === 'directory') {
      const expanded = openDirectoryNodes.has(`${serverId}:${absolutePath}`);
      const children = expanded ? renderLevel(absolutePath) : '';
      const childCount = (byParent.get(absolutePath) || []).length;
      const fixed = configuredDefaultDirectory(serverId) === absolutePath;
      const canLoadMore = Boolean(entry.has_more) && !state.loadedRoots?.has(absolutePath);
      const loading = state.loadingPath === absolutePath;
      const error = state.pathError?.path === absolutePath
        ? `<div class="directory-inline-error">${escapeHtml(state.pathError.message)}</div>`
        : '';
      const actions = `<div class="directory-node-actions"><button class="button compact-button pin-directory" type="button" data-server-id="${escapeHtml(serverId)}" data-directory-path="${safePath}"${fixed ? ' disabled' : ''}>${fixed ? '当前默认' : '固定为默认目录'}</button>${canLoadMore || loading ? `<button class="button compact-button load-directory-more" type="button" data-server-id="${escapeHtml(serverId)}" data-directory-path="${safePath}"${loading ? ' disabled' : ''}>${loading ? '正在读取' : '展开更多'}</button>` : ''}</div>`;
      return `<details class="directory-node" role="treeitem" data-directory-path="${safePath}" data-server-id="${escapeHtml(serverId)}"${directoryNodeOpen(serverId, absolutePath)}><summary title="修改时间：${escapeHtml(modified)}"><span class="directory-name">${icon('folder')}<strong>${escapeHtml(entry.name)}</strong>${contextCopyButton(absolutePath, '文件夹路径')}</span><span class="directory-meta">${number(childCount)} 项 ${icon('chevron', 'directory-chevron')}</span></summary><div class="directory-children" role="group">${actions}${error}${children || (canLoadMore ? '<div class="directory-empty">继续展开以读取下一级</div>' : '<div class="directory-empty">当前文件夹为空</div>')}</div></details>`;
    }
    const iconName = entry.kind === 'symlink' ? 'link' : 'file';
    const kindLabel = entry.kind === 'symlink' ? '链接 · ' : entry.kind === 'other' ? '其他 · ' : '';
    return `<div class="directory-file" role="treeitem"><span class="directory-name">${icon(iconName)}<strong>${escapeHtml(entry.name)}</strong>${contextCopyButton(absolutePath, '文件路径')}</span><span class="directory-meta">${escapeHtml(kindLabel + formatFileSize(entry.size_bytes))} · ${escapeHtml(modified)}</span></div>`;
  }).join('');
  return `<div class="directory-tree" role="tree" aria-label="代码工作目录结构">${renderLevel(state.root)}</div>`;
}


function directoryChildrenBody(serverId, state, absolutePath) {
  const entries = state.entries || [];
  const byParent = new Map();
  entries.forEach(entry => {
    const parent = String(entry.parent_absolute_path || state.root || '');
    if (!byParent.has(parent)) byParent.set(parent, []);
    byParent.get(parent).push(entry);
  });
  const sortEntries = items => [...items].sort((left, right) => {
    const leftDirectory = left.kind === 'directory' ? 0 : 1;
    const rightDirectory = right.kind === 'directory' ? 0 : 1;
    return leftDirectory - rightDirectory || String(left.name).localeCompare(String(right.name), 'zh-CN');
  });
  const entry = entries.find(item => String(item.absolute_path || '') === absolutePath);
  const childCount = (byParent.get(absolutePath) || []).length;
  const fixed = configuredDefaultDirectory(serverId) === absolutePath;
  const canLoadMore = Boolean(entry?.has_more) && !state.loadedRoots?.has(absolutePath);
  const loading = state.loadingPath === absolutePath;
  const error = state.pathError?.path === absolutePath
    ? `<div class="directory-inline-error">${escapeHtml(state.pathError.message)}</div>`
    : '';
  const actions = `<div class="directory-node-actions"><button class="button compact-button pin-directory" type="button" data-server-id="${escapeHtml(serverId)}" data-directory-path="${escapeHtml(absolutePath)}"${fixed ? ' disabled' : ''}>${fixed ? '当前默认' : '固定为默认目录'}</button>${canLoadMore || loading ? `<button class="button compact-button load-directory-more" type="button" data-server-id="${escapeHtml(serverId)}" data-directory-path="${escapeHtml(absolutePath)}"${loading ? ' disabled' : ''}>${loading ? '正在读取' : '展开更多'}</button>` : ''}</div>`;
  const renderLevel = parent => sortEntries(byParent.get(parent) || []).map(child => {
    const childPath = String(child.absolute_path || `${state.root}/${child.path}`.replace(/\/+/g, '/'));
    const safePath = escapeHtml(childPath);
    const modified = child.modified_at ? formatTaskTimestamp(child.modified_at) : '--';
    if (child.kind === 'directory') {
      const expanded = openDirectoryNodes.has(`${serverId}:${childPath}`);
      const nested = expanded ? renderLevel(childPath) : '';
      const nestedCount = (byParent.get(childPath) || []).length;
      const nestedFixed = configuredDefaultDirectory(serverId) === childPath;
      const nestedCanLoadMore = Boolean(child.has_more) && !state.loadedRoots?.has(childPath);
      const nestedLoading = state.loadingPath === childPath;
      const nestedError = state.pathError?.path === childPath
        ? `<div class="directory-inline-error">${escapeHtml(state.pathError.message)}</div>`
        : '';
      const nestedActions = `<div class="directory-node-actions"><button class="button compact-button pin-directory" type="button" data-server-id="${escapeHtml(serverId)}" data-directory-path="${safePath}"${nestedFixed ? ' disabled' : ''}>${nestedFixed ? '当前默认' : '固定为默认目录'}</button>${nestedCanLoadMore || nestedLoading ? `<button class="button compact-button load-directory-more" type="button" data-server-id="${escapeHtml(serverId)}" data-directory-path="${safePath}"${nestedLoading ? ' disabled' : ''}>${nestedLoading ? '正在读取' : '展开更多'}</button>` : ''}</div>`;
      return `<details class="directory-node" role="treeitem" data-directory-path="${safePath}" data-server-id="${escapeHtml(serverId)}"${directoryNodeOpen(serverId, childPath)}><summary title="修改时间：${escapeHtml(modified)}"><span class="directory-name">${icon('folder')}<strong>${escapeHtml(child.name)}</strong>${contextCopyButton(childPath, '文件夹路径')}</span><span class="directory-meta">${number(nestedCount)} 项 ${icon('chevron', 'directory-chevron')}</span></summary><div class="directory-children" role="group">${nestedActions}${nestedError}${nested || (nestedCanLoadMore ? '<div class="directory-empty">继续展开以读取下一级</div>' : '<div class="directory-empty">当前文件夹为空</div>')}</div></details>`;
    }
    const iconName = child.kind === 'symlink' ? 'link' : 'file';
    const kindLabel = child.kind === 'symlink' ? '链接 · ' : child.kind === 'other' ? '其他 · ' : '';
    return `<div class="directory-file" role="treeitem"><span class="directory-name">${icon(iconName)}<strong>${escapeHtml(child.name)}</strong>${contextCopyButton(childPath, '文件路径')}</span><span class="directory-meta">${escapeHtml(kindLabel + formatFileSize(child.size_bytes))} · ${escapeHtml(modified)}</span></div>`;
  }).join('');
  const children = openDirectoryNodes.has(`${serverId}:${absolutePath}`) ? renderLevel(absolutePath) : '';
  return `${actions}${error}${children || (canLoadMore ? '<div class="directory-empty">继续展开以读取下一级</div>' : '<div class="directory-empty">当前文件夹为空</div>')}`;
}

function patchDirectoryNodeChildren(directoryNode) {
  const serverId = directoryNode.dataset.serverId;
  const absolutePath = directoryNode.dataset.directoryPath;
  const state = directoryTrees.get(serverId);
  const host = directoryNode.querySelector(':scope > .directory-children');
  if (!serverId || !absolutePath || !state || state.status !== 'loaded' || !host) {
    if (serverId) repaintDirectory(serverId);
    return false;
  }
  host.innerHTML = directoryChildrenBody(serverId, state, absolutePath);
  return true;
}

function releaseDirectoryNodeChildren(directoryNode) {
  const host = directoryNode.querySelector(':scope > .directory-children');
  if (!host) return false;
  const actions = host.querySelector(':scope > .directory-node-actions');
  const error = host.querySelector(':scope > .directory-inline-error');
  const actionsHtml = actions ? actions.outerHTML : '';
  const errorHtml = error ? error.outerHTML : '';
  host.innerHTML = `${actionsHtml}${errorHtml}<div class="directory-empty">当前文件夹为空</div>`;
  return true;
}

function layoutPxFromViewportRect(size) {
  const zoom = Number(uiZoom) > 0 ? Number(uiZoom) : 1;
  return size / zoom;
}


function navigationFocusMetrics() {
  // WebView2 CSS zoom: getBoundingClientRect and window.scrollBy share one viewport
  // pixel space (scrollBy(dx) moves a rect by dx). Prefer visualViewport.height when
  // present so the focus line stays in that same space; fall back to innerHeight.
  const zoom = Number(uiZoom) > 0 ? Number(uiZoom) : 1;
  const cachedChrome = (cachedTitlebarHeightPx
    || Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--titlebar-height'))
    || 62) * zoom;
  // Sticky .titlebar detaches under html/body overflow-x:hidden + html{zoom}
  // (same WebView2/Chromium trap the navigator fixed-dock comment calls out).
  // Trust live GBR.bottom only while the bar is actually parked in the top
  // chrome band; otherwise scroll math aims past maxScroll and clamps on H100.
  const titlebarEl = document.querySelector('.titlebar');
  let titlebar = cachedChrome;
  if (titlebarEl) {
    const bottom = titlebarEl.getBoundingClientRect().bottom;
    const chromeCap = Math.max(cachedChrome * 2.5, 160);
    if (Number.isFinite(bottom) && bottom > 0 && bottom <= chromeCap) {
      titlebar = bottom;
    }
  }
  const viewportHeight = Math.max(
    1,
    (window.visualViewport && window.visualViewport.height)
      || window.innerHeight
      || document.documentElement.clientHeight
      || 0,
  );
  const availableHeight = Math.max(160, viewportHeight - titlebar);
  return {
    titlebar,
    viewportHeight,
    availableHeight,
    // Slightly above the old 0.32 line so a tall prior card releases the rail
    // marker once the next server head enters the upper reading band.
    focusLine: titlebar + availableHeight * 0.22,
  };
}

function serverScrollProbe(card) {
  // Prefer the non-sticky sentinel so a tall previous card's stuck .server-head
  // cannot keep reporting titlebar-top and pin the cyan rail marker up top.
  if (!card) return null;
  return card.querySelector('.server-head-sentinel')
    || card.querySelector('.server-head')
    || card;
}

function viewportTopLayoutPx(element) {
  // Viewport/GBR top in the same space as window.scrollBy (not GBR/zoom).
  if (!element) return Number.POSITIVE_INFINITY;
  return element.getBoundingClientRect().top;
}


function refreshCachedTitlebarHeight() {
  const cssVal = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--titlebar-height'));
  if (Number.isFinite(cssVal) && cssVal > 0) {
    cachedTitlebarHeightPx = cssVal;
    return cachedTitlebarHeightPx;
  }
  const titlebar = document.querySelector('.titlebar');
  if (titlebar) {
    const measured = Math.ceil(layoutPxFromViewportRect(titlebar.getBoundingClientRect().height));
    if (measured > 0) cachedTitlebarHeightPx = measured;
  }
  return cachedTitlebarHeightPx;
}

function scheduleStuckChromeUpdate() {
  if (stuckChromeFrame != null) return;
  stuckChromeFrame = window.requestAnimationFrame(() => {
    stuckChromeFrame = null;
    updateStuckChrome();
  });
}

function stickyStackOffsetPx(card = null) {
  const titlebar = cachedTitlebarHeightPx || 62;
  const headSource = card || document.querySelector('.server-card');
  let head = 64;
  if (headSource) {
    const inline = headSource.style.getPropertyValue('--server-head-height');
    const raw = inline || getComputedStyle(headSource).getPropertyValue('--server-head-height');
    head = Number.parseFloat(raw) || 64;
  }
  return titlebar + head;
}


function clusterModuleSummary(cluster) {
  return cluster?.querySelector?.(':scope > summary') || cluster;
}

function expandedSectionFirstLine(details) {
  // Prefer the first CONTENT row inside the opened section (not the sticky summary).
  // Scrolling the summary alone looks like "no move" once sticky chrome pins it.
  if (!details) return null;
  const content = details.querySelector(':scope > *:not(summary)');
  if (content instanceof Element) {
    const row = content.querySelector?.(
      'tr, .task-group, details[data-task-group], .process-row, .gpu-row, li, .directory-node, article, section, .table-wrap, table'
    );
    if (row instanceof Element) return row;
    return content;
  }
  return details.querySelector(':scope > summary') || details;
}

function cardPrimaryGpuBand(card) {
  if (!card) return null;
  return card.querySelector('.table-wrap, .large-cluster-overview');
}

function gpuBandOccupiesViewport(card, stickLine) {
  const band = cardPrimaryGpuBand(card);
  if (!band) return false;
  const rect = band.getBoundingClientRect();
  // Any GPU/capacity band still in view below the stuck server head must stay uncovered.
  return rect.bottom > stickLine + 8 && rect.top < window.innerHeight - 4;
}

function stickyStackLeavesGpuRoom(stickLine, moduleSummaryHeight = 44) {
  const room = window.innerHeight - stickLine - moduleSummaryHeight;
  return room >= 140;
}

function expandModuleAnchorTop(target) {
  // Usable top under sticky titlebar + stuck server head + sticky module summary
  // when expanding a nested task-group under an already-sticky cluster-module.
  const titlebar = cachedTitlebarHeightPx || 62;
  const card = target?.closest?.('.server-card');
  const head = card?.querySelector?.('.server-head');
  let top = titlebar;
  if (head?.classList.contains('is-stuck')) {
    const measured = Number.parseFloat(card.style.getPropertyValue('--server-head-height'))
      || head.getBoundingClientRect().height
      || 64;
    top += Math.max(1, measured);
  }
  const stickyModule = card?.querySelector?.('details.cluster-module[open].sticky-active');
  if (
    stickyModule
    && stickyModule !== target
    && target
    && stickyModule.contains(target)
  ) {
    const stickySummary = stickyModule.querySelector(':scope > summary');
    if (stickySummary) top += Math.max(1, stickySummary.getBoundingClientRect().height);
  }
  return top;
}

function shouldScrollClusterIntoView(details) {
  // Expand-top: land at the start of what opened — always scroll unless flush.
  // Do not soft-skip for "near top"; mid-viewport expands must jump to first line.
  const summary = expandedSectionFirstLine(details);
  if (!(summary instanceof Element)) return false;
  const rect = summary.getBoundingClientRect();
  const topLine = expandModuleAnchorTop(details);
  const targetTop = topLine + 6;
  return Math.abs(rect.top - targetTop) > 2;
}

function scrollClusterSummaryUnderSticky(details) {
  // Expand-only: put the opened section's first line (summary) at usable viewport top
  // under sticky chrome. Sidebar/server jumps stay GPU-first via scrollServerIntoVisualCenter.
  const summary = expandedSectionFirstLine(details);
  if (!(summary instanceof Element)) return;
  const topLine = expandModuleAnchorTop(details);
  const targetTop = topLine + 6;
  const rect = summary.getBoundingClientRect();
  const nextTop = Math.max(0, window.scrollY + rect.top - targetTop);
  if (Math.abs(nextTop - window.scrollY) > 2) {
    window.scrollTo({ top: nextTop, left: 0, behavior: 'auto' });
  }
}

function isSidebarJumpActive() {
  return Boolean(sidebarJumpServerId) && Date.now() < sidebarJumpUntil;
}

function clearSidebarJump(reason = '') {
  if (!sidebarJumpServerId && sidebarJumpUntil <= Date.now()) return;
  sidebarJumpServerId = '';
  sidebarJumpUntil = 0;
  sidebarJumpGeneration += 1;
  void reason;
}

function bumpViewportScrollGeneration(event) {
  // User intent that should abandon an in-flight sidebar jump. Navigator
  // pointerdown is the jump itself — navigateToServer replaces the token.
  const type = event && event.type ? event.type : '';
  if (isSidebarJumpActive()) {
    if (type === 'wheel' || type === 'keydown') {
      clearSidebarJump(type);
    } else if (type === 'pointerdown' || type === 'touchstart') {
      const target = event?.target;
      if (!(target && target.closest && target.closest('.server-navigator'))) {
        clearSidebarJump(type);
      }
    }
  }
  viewportScrollGeneration += 1;
  return viewportScrollGeneration;
}

function beginExpandFollowScroll() {
  if (suppressExpandFollowScroll > 0) return 0;
  // User-opened module owns the viewport; abandon sidebar jump centering.
  clearSidebarJump('expand-follow');
  return bumpViewportScrollGeneration();
}

function serverCardById(serverId) {
  const id = String(serverId || '').trim();
  if (!id) return null;
  const byAnchor = document.getElementById(serverCardAnchor(id));
  if (byAnchor?.isConnected && byAnchor.classList?.contains('server-card')) return byAnchor;
  const mapped = serverNavigationCardsById.get(id);
  if (mapped?.isConnected) return mapped;
  if (ui?.list?.querySelector) {
    return ui.list.querySelector(`:scope > .server-card[data-server-id="${CSS.escape(id)}"]`);
  }
  return null;
}

function scheduleSidebarJumpAssert() {
  if (sidebarJumpAssertFrame != null) return;
  sidebarJumpAssertFrame = window.requestAnimationFrame(() => {
    sidebarJumpAssertFrame = null;
    if (!isSidebarJumpActive()) return;
    const id = sidebarJumpServerId;
    const card = serverCardById(id);
    if (!card) return;
    const { focusLine } = navigationFocusMetrics();
    const probeTop = viewportTopLayoutPx(serverScrollProbe(card));
    // Re-center only when the click target left the reading band — avoids
    // scroll-event feedback loops when already centered.
    if (serverCardOutsideViewport(id) || probeTop > focusLine + 64 || probeTop < focusLine - 120) {
      scrollServerIntoVisualCenter(id);
      setActiveServer(id);
      lastStuckServerId = '';
    }
  });
}

function markProgrammaticOpenDetails(root) {
  if (!root?.querySelectorAll) return;
  root.querySelectorAll('details[open]').forEach(detail => {
    detail.dataset.bulkDisclosure = 'true';
  });
}

function afterExpandLayout(callback, generation = viewportScrollGeneration) {
  requestAnimationFrame(() => {
    if (generation !== viewportScrollGeneration) return;
    requestAnimationFrame(() => {
      if (generation === viewportScrollGeneration) callback();
    });
  });
}

function forceScrollExpandedClusterToTop(details, generation = viewportScrollGeneration) {
  if (isSidebarJumpActive()) return;
  if (!details?.isConnected || !details.open || generation !== viewportScrollGeneration) return;
  const anchor = expandedSectionFirstLine(details);
  if (!(anchor instanceof Element)) return;
  // Keep an already visible expansion stationary. One bounded adjustment is
  // enough; repeated sticky-layout corrections compete with native anchoring.
  const rect = anchor.getBoundingClientRect();
  const targetTop = expandModuleAnchorTop(details) + 8;
  if (rect.top >= targetTop && rect.top < window.innerHeight - 40) return;
  const nextTop = Math.max(0, window.scrollY + rect.top - targetTop);
  if (Math.abs(nextTop - window.scrollY) > 2) {
    window.scrollTo({top: nextTop, left: 0, behavior: 'auto'});
  }
  scheduleStuckChromeUpdate();
}

function scrollServerIntoVisualCenter(serverId) {
  // Sidebar / directory jumps: land the target near the visual center of the
  // usable viewport below sticky titlebar — not just tucked under chrome.
  const card = serverCardById(serverId);
  if (!card) return;
  setActiveServer(serverId);
  const { availableHeight, focusLine } = navigationFocusMetrics();
  const focus = cardPrimaryGpuBand(card)
    || card.querySelector('.server-head')
    || card;
  const rect = focus.getBoundingClientRect();
  // Absolute scrollTo from document Y (GBR + scrollY) so a sticky prior head
  // or mid-jump layout churn cannot no-op a scrollBy(delta…) on the wrong card.
  const focusSpan = Math.min(Math.max(rect.height, 48), availableHeight * 0.5);
  const focusDocY = window.scrollY + rect.top + focusSpan * 0.45;
  const scrolling = document.scrollingElement || document.documentElement;
  const maxScroll = Math.max(0, scrolling.scrollHeight - window.innerHeight);
  let nextTop = Math.max(0, focusDocY - focusLine);
  // Never ask past the document end — that clamps on the last (H100) card and
  // looks like a successful jump while the rail alone moves to the click target.
  nextTop = Math.min(nextTop, maxScroll);
  if (Math.abs(nextTop - window.scrollY) > 2) {
    window.scrollTo({ top: nextTop, left: 0, behavior: 'auto' });
  }
  // Last resort when chrome metrics / leave-offset still leave the card off-screen.
  if (serverCardOutsideViewport(serverId)) {
    try {
      focus.scrollIntoView({ block: 'center', behavior: 'auto' });
    } catch (_) {
      focus.scrollIntoView(true);
    }
  }
  updateLocationStrip();
}

function scrollServerKeepingGpuVisible(serverId) {
  // Center first (sidebar expectation), then only nudge if the GPU band ended
  // fully off-screen — never soft no-op when the user clicked another server.
  scrollServerIntoVisualCenter(serverId);
  const card = document.getElementById(serverCardAnchor(serverId))
    || serverNavigationCardsById.get(serverId);
  const band = cardPrimaryGpuBand(card);
  if (!band) return;
  const { titlebar, focusLine, viewportHeight } = navigationFocusMetrics();
  const rect = band.getBoundingClientRect();
  if (rect.bottom > titlebar + 8 && rect.top < viewportHeight - 8) return;
  const focusY = rect.top + Math.min(Math.max(rect.height, 48), 120) * 0.45;
  window.scrollBy({ top: focusY - focusLine, left: 0, behavior: 'auto' });
  updateLocationStrip();
}

function preserveClusterCollapseAnchor(summary, anchorTop) {
  if (!(summary instanceof Element) || anchorTop == null) return;
  const nextTop = summary.getBoundingClientRect().top;
  const delta = nextTop - anchorTop;
  if (Math.abs(delta) > 1) window.scrollBy({ top: delta, left: 0, behavior: 'auto' });
}

function cardIntersectsViewportBand(rect, margin = 48) {
  return rect.bottom > -margin && rect.top < window.innerHeight + margin;
}

function setServerHeadHeight(card, head) {
  const measured = Math.ceil(head.getBoundingClientRect().height);
  const isStuck = head.classList.contains('is-stuck');
  // Sticky stack / module offset must track the compact stuck head only.
  // Measuring the expanded unstuck head inflates --server-head-height, which
  // makes open modules auto-scroll over the GPU table and lets the sticky
  // summary mask paint over GPU rows.
  let height;
  if (isStuck) {
    height = Math.max(measured, 1);
    lastStuckServerHeadHeightByCard.set(card, height);
  } else {
    height = lastStuckServerHeadHeightByCard.get(card) || 64;
  }
  if (lastServerHeadHeightByCard.get(card) === height) return height;
  lastServerHeadHeightByCard.set(card, height);
  card.style.setProperty('--server-head-height', `${height}px`);
  return height;
}

function clearStuckServerHead(serverId) {
  if (!serverId) return;
  const card = serverNavigationCardsById.get(serverId)
    || document.querySelector(`.server-card[data-server-id="${CSS.escape(serverId)}"]`);
  const head = card?.querySelector('.server-head');
  if (head) reserveServerHeadSpace(card, head, false);
}

function updateStuckChrome() {
  // Settings owns the viewport interaction; skip sticky measurements until it closes.
  if (ui.dialog?.open) return;
  const titlebar = cachedTitlebarHeightPx || 62;
  const cards = serverNavigationCards.length
    ? serverNavigationCards
    : [...document.querySelectorAll('.server-card')];

  let stuckServerId = '';
  let bestStuckDist = Number.POSITIVE_INFINITY;
  let best = null;
  let bestScore = Number.POSITIVE_INFINITY;
  const moduleCandidates = [];

  const titlebarEl = document.querySelector('.titlebar');
  const titlebarBottom = titlebarEl
    ? titlebarEl.getBoundingClientRect().bottom
    : titlebar * (Number(uiZoom) > 0 ? Number(uiZoom) : 1);

  for (const card of cards) {
    const cardRect = card.getBoundingClientRect();
    if (!cardIntersectsViewportBand(cardRect)) continue;

    const sentinel = card.querySelector('.server-head-sentinel');
    const head = card.querySelector('.server-head');
    if (!head) continue;

    // Compare sentinel GBR to titlebar GBR.bottom (same space). Layout-px titlebar
    // under CSS zoom falsely kept isStuck=false, so the rail never followed.
    const sentinelTop = sentinel ? sentinel.getBoundingClientRect().top : Number.POSITIVE_INFINITY;
    const isStuck = sentinel ? sentinelTop < titlebarBottom + 1 : false;
    reserveServerHeadSpace(card, head, isStuck);
    const headHeight = setServerHeadHeight(card, head);
    // Prefer the stuck card whose sentinel is closest under the titlebar — not
    // merely the last DOM card that still intersects (tall prior cards stay
    // "stuck" by sentinel and used to let the bottom/H100 card win).
    if (isStuck) {
      const dist = Math.abs(sentinelTop - titlebarBottom);
      if (dist <= bestStuckDist) {
        bestStuckDist = dist;
        stuckServerId = card.dataset.serverId || stuckServerId;
      }
    }

    const stickLine = titlebar + headHeight;
    // Only stack a sticky module under a compact stuck server head. Otherwise
    // expanded module titles steal the GPU viewport below an unstuck head.
    // Also refuse module sticky while the GPU/capacity band is still in view,
    // or when the sticky stack would leave no room for GPU rows.
    if (isStuck && stickyStackLeavesGpuRoom(stickLine) && !gpuBandOccupiesViewport(card, stickLine)) {
      card.querySelectorAll('details.cluster-module[open]').forEach(module => {
        moduleCandidates.push({ module, stickLine });
      });
    }
  }

  if (isSidebarJumpActive()) {
    // Click target owns the rail; do not let sticky chrome claim the bottom card.
    stuckServerId = sidebarJumpServerId || stuckServerId;
    lastStuckServerId = '';
  } else {
    if (lastStuckServerId && lastStuckServerId !== stuckServerId) {
      clearStuckServerHead(lastStuckServerId);
    }
    lastStuckServerId = stuckServerId;
  }
  if (stuckServerId && Date.now() >= serverNavigationSyncPausedUntil && !isSidebarJumpActive()) {
    setActiveServer(stuckServerId);
  }

  for (const { module, stickLine } of moduleCandidates) {
    const rect = module.getBoundingClientRect();
    if (rect.top <= stickLine + 2 && rect.bottom > stickLine + 40) {
      const score = Math.abs(rect.top - stickLine);
      if (score < bestScore) {
        best = module;
        bestScore = score;
      }
    }
  }

  if (lastStickyActiveModule && lastStickyActiveModule !== best && lastStickyActiveModule.isConnected) {
    lastStickyActiveModule.classList.remove('sticky-active');
  }
  if (best) {
    if (best !== lastStickyActiveModule) best.classList.add('sticky-active');
  } else if (lastStickyActiveModule?.isConnected) {
    lastStickyActiveModule.classList.remove('sticky-active');
  }
  lastStickyActiveModule = best && best.isConnected ? best : null;

  const stickyTitle = best ? moduleTitleFromCluster(best) : '';
  const activeId = activeServerId || '';
  let stripVisibleHint = false;
  if (activeId) {
    const activeCard = serverNavigationCardsById.get(activeId)
      || document.querySelector(`.server-card[data-server-id="${CSS.escape(activeId)}"]`);
    if (activeCard) {
      const head = activeCard.querySelector('.server-head');
      if (head?.classList.contains('is-stuck')) {
        stripVisibleHint = true;
      } else {
        const upperBand = titlebar + Math.min(window.innerHeight * 0.28, 220);
        const rect = activeCard.getBoundingClientRect();
        stripVisibleHint = rect.top < upperBand && rect.bottom > titlebar;
      }
    }
  }
  const locationKey = `${activeId}\0${stuckServerId}\0${stickyTitle}\0${stripVisibleHint ? 1 : 0}`;
  if (locationKey !== lastLocationStripKey) {
    lastLocationStripKey = locationKey;
    updateLocationStrip();
  }
}

function moduleTitleFromCluster(cluster) {
  return cluster?.querySelector?.(':scope > summary .cluster-heading h4')?.textContent?.trim() || '';
}

function rememberOpenedClusterModule(cluster) {
  if (!cluster?.dataset?.serverId) return;
  const serverId = cluster.dataset.serverId;
  const moduleKey = cluster.dataset.module || 'module';
  lastOpenedModuleByServer.set(serverId, moduleKey);
  const title = moduleTitleFromCluster(cluster);
  if (title) lastOpenedModuleTitleByServer.set(serverId, title);
}

function locationStripLabel(serverId) {
  const server = currentSnapshot?.servers?.find(item => item.server_id === serverId);
  const displayName = server?.display_name || serverId || '';
  if (!displayName) return '';
  const card = serverNavigationCardsById.get(serverId)
    || document.querySelector(`.server-card[data-server-id="${CSS.escape(serverId)}"]`);
  let moduleTitle = '';
  if (card) {
    const sticky = card.querySelector('details.cluster-module[open].sticky-active');
    if (sticky) {
      moduleTitle = moduleTitleFromCluster(sticky);
    } else {
      const remembered = lastOpenedModuleByServer.get(serverId);
      const openRemembered = remembered
        ? card.querySelector(`details.cluster-module[open][data-module="${CSS.escape(remembered)}"]`)
        : null;
      if (openRemembered) moduleTitle = moduleTitleFromCluster(openRemembered);
      else moduleTitle = lastOpenedModuleTitleByServer.get(serverId) || '';
      if (!moduleTitle) {
        const firstOpen = card.querySelector('details.cluster-module[open]');
        if (firstOpen) moduleTitle = moduleTitleFromCluster(firstOpen);
      }
    }
  }
  return moduleTitle ? `当前：${displayName} · ${moduleTitle}` : `当前：${displayName}`;
}

function updateNavigatorModuleCue() {
  document.querySelectorAll('.server-navigator-module-cue').forEach(node => node.remove());
  const title = activeServerId ? (lastOpenedModuleTitleByServer.get(activeServerId) || '') : '';
  if (!activeServerId || !title) return;
  const item = serverNavigatorItems.get(activeServerId);
  const strong = item?.querySelector?.('.server-navigator-copy strong');
  if (!strong) return;
  strong.insertAdjacentHTML('afterend', `<span class="server-navigator-module-cue"> · ${escapeHtml(title)}</span>`);
}

function updateLocationStrip() {
  const activeId = activeServerId;
  const titlebar = cachedTitlebarHeightPx || 62;
  const upperBand = titlebar + Math.min(window.innerHeight * 0.28, 220);
  document.querySelectorAll('.server-card').forEach(card => {
    const strip = card.querySelector('.server-location-strip');
    const head = card.querySelector('.server-head');
    const label = strip?.querySelector('.server-location-text');
    const serverId = card.dataset.serverId || '';
    if (!strip || !label) return;
    const isActive = Boolean(serverId && serverId === activeId);
    if (isActive) {
      label.textContent = locationStripLabel(serverId);
    } else {
      const server = currentSnapshot?.servers?.find(item => item.server_id === serverId);
      label.textContent = server?.display_name ? `当前：${server.display_name}` : '';
    }
    const isStuck = Boolean(head?.classList.contains('is-stuck'));
    const rect = card.getBoundingClientRect();
    const intersectsUpper = rect.top < upperBand && rect.bottom > titlebar;
    const show = isActive && (isStuck || intersectsUpper);
    strip.classList.toggle('is-visible', show);
    card.classList.toggle('is-active-location', isActive);
  });
  updateNavigatorModuleCue();
}


function captureServerLeavePosition(serverId) {
  if (!serverId) return;
  const card = serverNavigationCardsById.get(serverId)
    || document.querySelector(`.server-card[data-server-id="${CSS.escape(serverId)}"]`);
  if (!card) return;
  const titlebar = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--titlebar-height')) || 62;
  const cardDocTop = window.scrollY + card.getBoundingClientRect().top;
  const relativeOffset = window.scrollY - (cardDocTop - titlebar);
  if (serverLeaveMemory.has(serverId)) serverLeaveMemory.delete(serverId);
  serverLeaveMemory.set(serverId, {
    moduleKey: lastOpenedModuleByServer.get(serverId) || null,
    moduleTitle: lastOpenedModuleTitleByServer.get(serverId) || null,
    relativeOffset,
  });
  while (serverLeaveMemory.size > MAX_SERVER_LEAVE_MEMORY) {
    const oldest = serverLeaveMemory.keys().next().value;
    serverLeaveMemory.delete(oldest);
  }
}

function serverCardOutsideViewport(serverId) {
  const card = serverCardById(serverId);
  if (!card) return true;
  const rect = card.getBoundingClientRect();
  const { titlebar, viewportHeight } = navigationFocusMetrics();
  // Fully above the titlebar, or fully below the viewport -- sidebar jumps must not no-op.
  if (rect.bottom <= titlebar + 8) return true;
  if (rect.top >= viewportHeight - 8) return true;
  return false;
}

function restoreRememberedServerModule(serverId, moduleKey) {
  // Always re-resolve: live snapshot reconcile can replace the card between click and rAF.
  const card = serverCardById(serverId);
  if (!card) {
    scrollServerIntoVisualCenter(serverId);
    return false;
  }
  const cluster = card.querySelector(`details.cluster-module[data-module="${CSS.escape(moduleKey)}"]`);
  if (!cluster) {
    scrollServerIntoVisualCenter(serverId);
    return false;
  }
  if (!cluster.open) {
    cluster.dataset.bulkDisclosure = 'true';
    cluster.open = true;
    const key = `${serverId}:${moduleKey}`;
    openClusters.add(key);
    openClusters.delete(`${key}:closed`);
    rememberOpenedClusterModule(cluster);
  }
  if (!cluster.isConnected || !cluster.open) {
    scrollServerIntoVisualCenter(serverId);
    return false;
  }
  // Sidebar / leave-position restore must keep the GPU band visible. Scrolling
  // the module summary under sticky chrome is what hid GPU rows on navigate-in.
  scrollServerKeepingGpuVisible(serverId);
  updateStuckChrome();
  if (serverCardOutsideViewport(serverId)) {
    scrollServerIntoVisualCenter(serverId);
  }
  return true;
}

function restoreServerLeavePosition(serverId) {
  const card = serverCardById(serverId);
  if (!card) return false;
  const memory = serverLeaveMemory.get(serverId);
  if (!memory) {
    scrollServerIntoVisualCenter(serverId);
    return true;
  }
  const moduleKey = memory.moduleKey;
  if (moduleKey) {
    const cluster = card.querySelector(`details.cluster-module[data-module="${CSS.escape(moduleKey)}"]`);
    if (cluster) {
      const needsOpen = !cluster.open;
      if (needsOpen) {
        cluster.dataset.bulkDisclosure = 'true';
        cluster.open = true;
        const key = `${serverId}:${moduleKey}`;
        openClusters.add(key);
        openClusters.delete(`${key}:closed`);
        rememberOpenedClusterModule(cluster);
      }
      // When already open, scroll immediately so a same-frame card replace cannot drop the jump.
      // When just opened, wait one frame for layout, then re-resolve (never silent-return on disconnect).
      if (!needsOpen) restoreRememberedServerModule(serverId, moduleKey);
      const generation = viewportScrollGeneration;
      requestAnimationFrame(() => {
        if (generation !== viewportScrollGeneration) return;
        restoreRememberedServerModule(serverId, moduleKey);
      });
      return true;
    }
  }
  const titlebar = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--titlebar-height')) || 62;
  if (Number.isFinite(memory.relativeOffset)) {
    const latestCard = serverCardById(serverId) || card;
    const cardDocTop = window.scrollY + latestCard.getBoundingClientRect().top;
    window.scrollTo({
      top: Math.max(0, cardDocTop - titlebar + memory.relativeOffset),
      left: 0,
      behavior: 'auto',
    });
    updateLocationStrip();
    // If leave-offset parked us on sticky subheads only, snap back so GPUs show.
    const band = cardPrimaryGpuBand(latestCard);
    if (band) {
      const bandRect = band.getBoundingClientRect();
      if (bandRect.bottom <= titlebar + 8 || bandRect.top >= window.innerHeight - 8) {
        scrollServerKeepingGpuVisible(serverId);
      }
    }
    if (serverCardOutsideViewport(serverId)) {
      scrollServerIntoVisualCenter(serverId);
    }
    return true;
  }
  scrollServerIntoVisualCenter(serverId);
  return true;
}

function scrollServerCardUnderTitlebar(serverId) {
  const card = serverCardById(serverId);
  if (!card) return;
  setActiveServer(serverId);
  const titlebar = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--titlebar-height')) || 62;
  const top = window.scrollY + card.getBoundingClientRect().top - titlebar - 2;
  window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'auto' });
  updateLocationStrip();
}


function renderDirectoryRootBar(serverId, state) {
  const pinned = configuredDefaultDirectory(serverId);
  const isPinnedRoot = Boolean(pinned) && pinned === state.root;
  const sourceLabel = isPinnedRoot || state.rootSource === 'pinned'
    ? '已固定'
    : state.rootSource === 'auto' ? '自动定位' : '账号主目录';
  const cacheLabel = state.cache?.state === 'hit'
    ? '使用近期读取结果'
    : state.cache?.state === 'validated'
      ? '已确认为最新'
      : state.cache?.state === 'stale_hit' ? '显示上次结果，正在核对' : '已读取';
  return `<div class="directory-rootbar"><div class="directory-root"><span class="directory-source">${escapeHtml(sourceLabel)}</span><strong class="mono" title="${escapeHtml(state.root)}">${escapeHtml(state.root)}</strong>${contextCopyButton(state.root, '工作目录路径')}<small>${escapeHtml(cacheLabel)}</small></div><div class="directory-root-actions"><button class="button compact-button refresh-directory" type="button" data-server-id="${escapeHtml(serverId)}" data-directory-path="${escapeHtml(state.root)}"${state.refreshing ? ' disabled' : ''}>${state.refreshing ? '正在刷新' : '刷新目录'}</button><button class="button compact-button pin-directory" type="button" data-server-id="${escapeHtml(serverId)}" data-directory-path="${escapeHtml(state.root)}"${isPinnedRoot ? ' disabled' : ''}>${isPinnedRoot ? '当前默认' : '固定当前目录'}</button><button class="button compact-button expand-loaded-directories" type="button" data-server-id="${escapeHtml(serverId)}">展开已加载</button>${pinned ? `<button class="button compact-button reset-directory-default" type="button" data-server-id="${escapeHtml(serverId)}">恢复自动定位</button>` : ''}</div></div>`;
}

function renderDirectoryModule(server) {
  if (server.backend === 'sensecore_acp' || server.backend === 'local') return '';
  const account = accountForServer(server);
  const state = directoryTrees.get(server.server_id);
  if (!account.home_directory && state?.status !== 'loaded') return '';
  const stale = state?.status === 'loaded' && server.connection?.state !== 'online';
  let summary = '展开后读取';
  let body = '<div class="module-empty directory-placeholder">展开时读取文件夹名称、类型、大小和修改时间</div>';
  if (state?.status === 'loading') {
    summary = '正在读取';
    body = '<div class="module-empty directory-loading">正在读取文件夹结构…</div>';
  } else if (state?.status === 'error') {
    summary = '读取失败';
    body = `<div class="directory-error"><span>${escapeHtml(state.error)}</span><button class="button retry-directory" type="button" data-server-id="${escapeHtml(server.server_id)}">重试</button></div>`;
  } else if (state?.status === 'loaded') {
    const tree = state.account?.directory_tree || {supported: true};
    summary = `${state.refreshing ? '正在刷新 · ' : ''}${stale ? '上次目录数据 · ' : ''}${number((state.entries || []).length)} 项${state.truncated ? ' · 已截断' : ''}`;
    const staleBanner = stale ? '<div class="directory-stale-banner">上次目录数据 · 当前服务器未监控就绪，仅供参考</div>' : '';
    body = staleBanner + (tree.supported
      ? `${renderDirectoryRootBar(server.server_id, state)}${state.pathError && !state.pathError.path ? `<div class="directory-inline-error">${escapeHtml(state.pathError.message)}</div>` : ''}${renderDirectoryEntries(server.server_id, state)}`
      : `<div class="module-empty directory-unavailable"><span>${escapeHtml(tree.warning || '当前目录不可读取')}</span>${configuredDefaultDirectory(server.server_id) ? `<button class="button compact-button reset-directory-default" type="button" data-server-id="${escapeHtml(server.server_id)}">恢复自动定位</button>` : ''}</div>`);
  }
  const visibleRoot = state?.status === 'loaded'
    ? (!state.account?.directory_tree?.supported && configuredDefaultDirectory(server.server_id)
      ? configuredDefaultDirectory(server.server_id)
      : state.root)
    : account.home_directory || state?.root || '';
  return `<details class="cluster-module directory-module" data-module="account-directory" data-server-id="${escapeHtml(server.server_id)}"${moduleOpen(server.server_id, 'account-directory', false)}><summary><span class="cluster-heading"><h4>代码工作目录</h4><small class="mono">${escapeHtml(visibleRoot)}</small></span><span class="directory-summary">${escapeHtml(summary)}</span><span class="details-chevron">${icon('chevron')}</span></summary><div class="cluster-content directory-content">${body}</div></details>`;
}

function repaintDirectory(serverId) {
  const server = currentSnapshot?.servers?.find(item => item.server_id === serverId);
  const card = serverNavigationCardsById.get(serverId)
    || [...ui.list.querySelectorAll('.server-card')].find(item => item.dataset.serverId === serverId);
  if (!server || !card) return;
  const current = card.querySelector('.directory-module');
  const html = renderDirectoryModule(server);
  if (!html) {
    current?.remove();
    return;
  }
  if (current) current.outerHTML = html;
  else card.querySelector('.server-surface')?.insertAdjacentHTML('beforeend', html);
  uiRenderMetrics.directoryRepaints += 1;
  applyDashboardDisclosureMode();
}

function directoryRequestKey(serverId, rootPath = null) {
  return `${serverId}\u0000${String(rootPath || '')}`;
}

function rememberDirectoryFreshness(serverId, rootPath, cache) {
  const seconds = Number(cache?.revalidate_after_seconds);
  const key = directoryRequestKey(serverId, rootPath);
  if (Number.isFinite(seconds) && seconds >= 0) {
    directoryFreshnessDeadlines.set(key, Date.now() + Math.max(100, seconds * 1000));
  } else {
    directoryFreshnessDeadlines.delete(key);
  }
  scheduleDirectoryFreshnessValidation();
}

function deferDirectoryFreshness(serverId, rootPath) {
  directoryFreshnessDeadlines.set(
    directoryRequestKey(serverId, rootPath),
    Date.now() + DIRECTORY_FRESHNESS_ERROR_RETRY_MS,
  );
  scheduleDirectoryFreshnessValidation();
}

function clearDirectoryFreshness(serverId = null) {
  if (serverId == null) directoryFreshnessDeadlines.clear();
  else {
    const prefix = `${serverId}\u0000`;
    [...directoryFreshnessDeadlines.keys()].forEach(key => {
      if (key.startsWith(prefix)) directoryFreshnessDeadlines.delete(key);
    });
  }
  scheduleDirectoryFreshnessValidation();
}

function directoryValidationVisible(serverId, rootPath) {
  if (document.hidden) return false;
  const server = currentSnapshot?.servers?.find(item => item.server_id === serverId);
  if (!server || server.connection?.state !== 'online') return false;
  const card = serverNavigationCardsById.get(serverId)
    || [...ui.list.querySelectorAll('.server-card')].find(item => item.dataset.serverId === serverId);
  const module = card?.querySelector('.directory-module');
  if (!module?.open) return false;
  return !rootPath || openDirectoryNodes.has(`${serverId}:${rootPath}`);
}

function scheduleDirectoryFreshnessValidation() {
  window.clearTimeout(directoryFreshnessTimer);
  directoryFreshnessTimer = null;
  if (!directoryFreshnessDeadlines.size) return;
  let earliest = Infinity;
  directoryFreshnessDeadlines.forEach((deadline, key) => {
    const [serverId, rootPath = ''] = key.split('\u0000', 2);
    if (directoryValidationVisible(serverId, rootPath)) earliest = Math.min(earliest, deadline);
  });
  if (!Number.isFinite(earliest)) return;
  const delay = Math.max(100, Math.min(2_147_000_000, earliest - Date.now()));
  directoryFreshnessTimer = window.setTimeout(async () => {
    directoryFreshnessTimer = null;
    const now = Date.now();
    const due = [...directoryFreshnessDeadlines.entries()]
      .filter(([key, deadline]) => {
        const [serverId, rootPath = ''] = key.split('\u0000', 2);
        return deadline <= now && directoryValidationVisible(serverId, rootPath);
      })
      .sort((left, right) => left[1] - right[1]);
    if (!due.length) {
      scheduleDirectoryFreshnessValidation();
      return;
    }
    const [key] = due[0];
    const [serverId, rootPath = ''] = key.split('\u0000', 2);
    await loadDirectoryTree(serverId, false, rootPath || null);
    scheduleDirectoryFreshnessValidation();
  }, delay);
}

function invalidateDirectoryRequests(serverId = null) {
  if (serverId == null) {
    directoryRequestTokens.clear();
    directoryLoadsInFlight.clear();
    clearDirectoryFreshness();
    return;
  }
  const prefix = `${serverId}\u0000`;
  [...directoryRequestTokens.keys()].forEach(key => {
    if (key.startsWith(prefix)) directoryRequestTokens.delete(key);
  });
  [...directoryLoadsInFlight.keys()].forEach(key => {
    if (key.startsWith(prefix)) directoryLoadsInFlight.delete(key);
  });
  clearDirectoryFreshness(serverId);
}

// One read per folder at a time.  Re-renders, details toggle events and the
// freshness timer join a pending read instead of starting another: against a
// slow or unreachable server every extra call parked a backend thread for up to
// three minutes and, by superseding the previous request token, discarded the
// answer that would have reset the freshness deadline - so the calls snowballed
// into thousands of threads.  An explicit refresh (force) still starts its own.
function loadDirectoryTree(serverId, force = false, rootPath = null) {
  const key = directoryRequestKey(serverId, rootPath);
  const pending = directoryLoadsInFlight.get(key);
  if (pending && !force) return pending;
  const load = loadDirectoryTreeNow(serverId, force, rootPath).finally(() => {
    if (directoryLoadsInFlight.get(key) === load) directoryLoadsInFlight.delete(key);
  });
  directoryLoadsInFlight.set(key, load);
  return load;
}

async function loadDirectoryTreeNow(serverId, force = false, rootPath = null) {
  const existing = directoryTrees.get(serverId);
  const requestKey = directoryRequestKey(serverId, rootPath);
  if (!rootPath && !force && existing?.status === 'loading') return;
  if (
    !force
    && existing?.status === 'loaded'
    && Number(directoryFreshnessDeadlines.get(requestKey) || 0) > Date.now()
  ) return;
  if (rootPath && existing?.loadingPath === rootPath) return;
  if (!rootPath && force) invalidateDirectoryRequests(serverId);
  const requestGeneration = ++directoryRequestSequence;
  directoryRequestTokens.set(requestKey, requestGeneration);
  directoryTrees.set(serverId, existing?.status === 'loaded'
    ? {
        ...existing,
        refreshing: Boolean(force),
        loadingPath: rootPath || '',
        pathError: null,
      }
    : {status: 'loading', refreshing: Boolean(force)});
  repaintDirectory(serverId);
  try {
    const result = await api.inspect_account_directory(serverId, rootPath, force);
    if (directoryRequestTokens.get(requestKey) !== requestGeneration) return;
    const latest = directoryTrees.get(serverId);
    if (!result.ok) {
      deferDirectoryFreshness(serverId, rootPath);
      if (latest?.status === 'loaded') {
        directoryTrees.set(serverId, {
          ...latest,
          refreshing: false,
          loadingPath: '',
          pathError: {path: rootPath || '', message: result.error || '无法读取这个目录'},
        });
      } else {
        directoryTrees.set(serverId, {status: 'error', error: result.error || '无法读取文件夹结构'});
      }
    } else {
      if (!rootPath && !result.unchanged) clearDirectoryFreshness(serverId);
      rememberDirectoryFreshness(serverId, rootPath, result.cache);
      if (result.unchanged && latest?.status === 'loaded') {
        directoryTrees.set(serverId, {
          ...latest,
          cache: result.cache && typeof result.cache === 'object' ? {...result.cache} : latest.cache,
          refreshing: false,
          loadingPath: '',
          pathError: null,
        });
      } else if (result.unchanged) {
        throw new Error('目录读取状态已失效，请重新展开');
      } else if (rootPath && !result.account?.directory_tree?.supported) {
        throw new Error(result.account?.directory_tree?.warning || '无法读取这个目录');
      } else {
        directoryTrees.set(serverId, rootPath
          ? mergeDirectoryAccount(serverId, latest, result.account, result.cache)
          : directoryStateFromAccount(result.account, result.cache));
      }
    }
  } catch (error) {
    if (directoryRequestTokens.get(requestKey) !== requestGeneration) return;
    deferDirectoryFreshness(serverId, rootPath);
    const latest = directoryTrees.get(serverId);
    if (latest?.status === 'loaded') {
      directoryTrees.set(serverId, {
        ...latest,
        refreshing: false,
        loadingPath: '',
        pathError: {path: rootPath || '', message: error.message || String(error)},
      });
    } else {
      directoryTrees.set(serverId, {status: 'error', error: error.message || String(error)});
    }
  } finally {
    if (directoryRequestTokens.get(requestKey) === requestGeneration) directoryRequestTokens.delete(requestKey);
  }
  repaintDirectory(serverId);
}

function expandLoadedDirectories(serverId) {
  const state = directoryTrees.get(serverId);
  (state?.entries || []).filter(entry => entry.kind === 'directory').forEach(entry => {
    openDirectoryNodes.add(`${serverId}:${entry.absolute_path}`);
  });
  repaintDirectory(serverId);
}

async function pinDefaultDirectory(serverId, rootPath) {
  try {
    const result = await api.set_default_directory(serverId, rootPath);
    if (!result.ok) throw new Error(result.error || '无法保存默认目录');
    invalidateDirectoryRequests(serverId);
    acceptProfile(result.profile);
    if (result.account) {
      result.account.directory_tree.root_source = 'pinned';
      directoryTrees.set(serverId, directoryStateFromAccount(result.account));
    }
    showToast('默认展开目录已保存');
    repaintDirectory(serverId);
  } catch (error) {
    showToast(error.message || String(error));
  }
}

async function resetDefaultDirectory(serverId) {
  try {
    const result = await api.set_default_directory(serverId, '');
    if (!result.ok) throw new Error(result.error || '无法恢复自动定位');
    invalidateDirectoryRequests(serverId);
    acceptProfile(result.profile);
    directoryTrees.delete(serverId);
    openDirectoryNodes.forEach(key => {
      if (key.startsWith(`${serverId}:`)) openDirectoryNodes.delete(key);
    });
    await loadDirectoryTree(serverId, true);
    showToast('已恢复自动定位');
  } catch (error) {
    showToast(error.message || String(error));
  }
}

function renderError(server) {
  const connection = server.connection;
  const disabled = connection.state === 'disabled';
  const error = connection.error || (disabled
    ? {message: '这台服务器已暂停监控', code: 'disabled', retryable: false}
    : {message: '尚未取得服务器数据', code: connection.state, retryable: true});
  const retry = formatRetry(connection.retry_at);
  const cached = connection.data_origin === 'cache';
  const securityBlocked = error.code === 'host_key_changed';
  const revalidate = disabled || securityBlocked ? '' : `<button class="button primary retry-server" type="button" data-server-id="${escapeHtml(server.server_id)}">重新验证</button>`;
  // Pausing must not remove the only resume control: keep a clear primary action here
  // even when the header toggle is icon-only at narrow widths.
  const resumeMonitoring = disabled
    ? `<button class="button primary toggle-server-monitoring" type="button" data-server-id="${escapeHtml(server.server_id)}" aria-pressed="false" aria-label="恢复监控这台服务器" title="恢复监控">${icon('play')}<span>恢复监控</span></button>`
    : '';
  return `<div class="error-panel"><div class="error-symbol" aria-hidden="true">${icon('alert')}</div><div><div class="error-title">${escapeHtml(error.message)}</div><div class="error-copy">错误代码：${escapeHtml(error.code)}${cached ? ` · 最后成功：${escapeHtml(formatTime(connection.last_success_at))}` : ''}${retry ? ` · ${escapeHtml(retry)}` : ''}${cached ? '。上次读取的数据仅供参考，不计入顶部当前统计。' : (server.backend === 'sensecore_acp' ? '。当前没有可显示的任务列表。' : '。当前没有可显示的 GPU 数据。')}</div></div><div class="error-actions">${resumeMonitoring}${revalidate}<button class="button open-settings" type="button">连接设置</button>${api?.get_redacted_diagnostics ? `<button class="button copy-server-diagnostics" type="button" data-server-id="${escapeHtml(server.server_id)}">复制诊断</button>` : ''}${api?.open_logs_directory ? '<button class="button open-logs" type="button">打开日志</button>' : ''}</div></div>`;
}

function renderConfiguring(server) {
  if (server.backend === 'sensecore_acp') return '<div class="configuring-panel" role="status">正在读取云任务…</div>';
  if (server.backend === 'local') {
    return `<div class="configuring-panel" role="status"><div class="configuring-symbol" aria-hidden="true">${icon('clock')}</div><div><div class="configuring-title">正在读取本地 GPU</div><div class="configuring-copy">只读显存、GPU 利用率和温度；不会启动计算任务。</div></div></div>`;
  }
  const backend = server.backend === 'slurm_ssh' ? 'Slurm 调度器' : 'GPU 监控组件';
  return `<div class="configuring-panel" role="status"><div class="configuring-symbol" aria-hidden="true">${icon('clock')}</div><div><div class="configuring-title">正在配置并验证服务器</div><div class="configuring-copy">正在连接 SSH、检查 ${escapeHtml(backend)}并读取第一份 GPU 数据；完成前不会显示为错误。</div></div></div>`;
}

function serverGlyph(backend) {
  if (backend === 'slurm_ssh') {
    return '<svg viewBox="0 0 30 30" focusable="false"><rect x="4" y="4" width="8" height="8"></rect><rect x="18" y="4" width="8" height="8"></rect><rect x="4" y="18" width="8" height="8"></rect><rect x="18" y="18" width="8" height="8"></rect><path d="M12 8h6M8 12v6M22 12v6M12 22h6"></path></svg>';
  }
  return '<svg viewBox="0 0 30 30" focusable="false"><rect x="5" y="4" width="20" height="22" rx="2"></rect><path d="M9 9h12M9 15h12M9 21h7"></path><circle cx="21" cy="21" r="1.5"></circle></svg>';
}

function serverCardAnchor(serverId) {
  return `server-card-${String(serverId || '').replace(/[^A-Za-z0-9._-]/g, '-')}`;
}

function serverIsEnabled(serverId) {
  return profileServerFor(serverId)?.enabled !== false;
}


function collapseServerModules(serverId) {
  const card = serverNavigationCardsById.get(serverId)
    || document.querySelector(`.server-card[data-server-id="${CSS.escape(serverId)}"]`);
  if (!card) return;
  const openModules = [...card.querySelectorAll('details.cluster-module[open]')];
  if (!openModules.length) {
    showToast('当前服务器没有展开的模块');
    return;
  }
  const anchorSummary = clusterModuleSummary(openModules[0]);
  const anchorTop = anchorSummary?.getBoundingClientRect?.().top ?? null;
  openModules.forEach(module => {
    const key = `${module.dataset.serverId}:${module.dataset.module || 'module'}`;
    openClusters.delete(key);
    openClusters.add(`${key}:closed`);
    module.dataset.bulkDisclosure = 'true';
    module.open = false;
  });
  requestAnimationFrame(() => {
    if (anchorSummary?.isConnected) preserveClusterCollapseAnchor(anchorSummary, anchorTop);
    updateStuckChrome();
  });
  showToast('已收起该服务器的模块');
}

function renderServerQuickActions(server) {
  const serverId = server.server_id;
  const favorite = favoriteServerIds.has(serverId);
  const pinned = pinnedServerIds.has(serverId);
  const enabled = serverIsEnabled(serverId);
  const copySsh = server.backend !== 'local' && server.backend !== 'sensecore_acp' && api?.get_ssh_command ? `<button class="button compact-button copy-server-ssh" type="button" data-server-id="${escapeHtml(serverId)}" aria-label="复制 SSH 命令" title="复制 SSH 命令">${icon('copy')}<span>复制 SSH</span></button>` : '';
  const openTerminal = server.backend !== 'local' && server.backend !== 'sensecore_acp' && api?.open_terminal
    ? `<button class="button compact-button open-terminal" type="button" data-server-id="${escapeHtml(serverId)}" aria-label="打开服务器终端" title="打开终端">${icon('terminal')}<span>打开终端</span></button>`
    : '';
  return `<div class="server-quick-actions"><button class="button compact-button pin-server${pinned ? ' active' : ''}" type="button" data-server-id="${escapeHtml(serverId)}" aria-pressed="${pinned}" aria-label="${pinned ? localizedText('\u53d6\u6d88\u7f6e\u9876\u8fd9\u53f0\u670d\u52a1\u5668') : localizedText('\u7f6e\u9876\u8fd9\u53f0\u670d\u52a1\u5668')}" title="${pinned ? localizedText('\u53d6\u6d88\u7f6e\u9876') : localizedText('\u7f6e\u9876')}">${icon('pin')}<span>${pinned ? localizedText('\u53d6\u6d88\u7f6e\u9876') : localizedText('\u7f6e\u9876')}</span></button><button class="button compact-button favorite-server${favorite ? ' active' : ''}" type="button" data-server-id="${escapeHtml(serverId)}" aria-pressed="${favorite}" aria-label="${favorite ? '取消收藏服务器' : '收藏服务器'}" title="${favorite ? '取消收藏' : '收藏服务器'}">${icon('star')}<span>${favorite ? '已收藏' : '收藏'}</span></button><button class="button compact-button collapse-server-modules" type="button" data-server-id="${escapeHtml(serverId)}" aria-label="收起模块" title="收起模块"><span>收起模块</span></button>${copySsh}${openTerminal}<button class="button compact-button toggle-server-monitoring" type="button" data-server-id="${escapeHtml(serverId)}" aria-pressed="${enabled}" aria-label="${enabled ? '暂停监控这台服务器' : '恢复监控这台服务器'}" title="${enabled ? '暂停监控' : '恢复监控'}">${icon(enabled ? 'pause' : 'play')}<span>${enabled ? '暂停监控' : '恢复监控'}</span></button></div>`;
}

function applyServerNavigatorSide(side) {
  serverNavigatorSide = side === 'left' ? 'left' : 'right';
  ui.serverNavigator.dataset.side = serverNavigatorSide;
  const currentLabel = serverNavigatorSide === 'left' ? '左侧' : '右侧';
  const targetLabel = serverNavigatorSide === 'left' ? '右侧' : '左侧';
  ui.serverNavigatorDrag.setAttribute('aria-label', `服务器目录在${currentLabel}；拖动或按回车移至${targetLabel}`);
  ui.serverNavigatorDrag.title = `拖动到${targetLabel}`;
}

function countFavoriteGpuCards() {
  return favoriteGpuKeys.size;
}

function countFavoriteIdleUnits(snapshot) {
  if (!snapshot?.servers) return 0;
  let idle = 0;
  snapshot.servers.forEach(server => {
    if (!serverMatchesFavoriteFilter(server.server_id)) return;
    if (server.connection?.state !== 'online') return;
    if (server.view_kind === 'live-memory') {
      (server.gpus || []).forEach(gpu => {
        const whole = favoriteServerIds.has(server.server_id);
        if (!whole && !isFavoriteGpu(server.server_id, gpu.gpu_index)) return;
        const free = Number(gpu.memory_free_gib);
        const total = Number(gpu.memory_total_gib);
        const util = gpu.utilization_percent;
        const utilOk = util == null || Number(util) <= 5;
        if (total > 0 && free >= total * 0.95 && utilOk) idle += 1;
      });
    } else if (server.view_kind === 'scheduler' && favoriteServerIds.has(server.server_id)) {
      const rows = server.nodes || server.node_groups || [];
      rows.forEach(row => {
        const freeGpus = Number(row?.free_gpus || 0);
        if (Number.isFinite(freeGpus) && freeGpus > 0) idle += freeGpus;
      });
    }
  });
  return idle;
}

function renderFavoritesSummaryStrip(snapshot) {
  const strip = document.getElementById('favorites-summary-strip');
  if (!strip) return;
  const serverCount = favoriteServerIds.size;
  const gpuCount = countFavoriteGpuCards();
  if (serverCount <= 0 && gpuCount <= 0) {
    strip.hidden = true;
    strip.textContent = '';
    return;
  }
  const idle = countFavoriteIdleUnits(snapshot);
  const english = window.VRAMRadarI18n?.language === 'en';
  strip.hidden = false;
  strip.textContent = english
    ? `Favorites ${serverCount} ${serverCount === 1 ? 'server' : 'servers'} · ${gpuCount} ${gpuCount === 1 ? 'GPU' : 'GPUs'} · idle ${idle}`
    : `收藏 ${number(serverCount)} 台 · ${number(gpuCount)} 张卡 · 空闲 ${number(idle)}`;
  strip.title = english ? 'Show favorites in navigator' : '在导航中只看收藏';
  strip.setAttribute('aria-pressed', String(serverNavigatorFilter === 'favorites'));
}

function resolveNotificationServerId(eventOrItem) {
  const direct = String(eventOrItem?.server_id || eventOrItem?.dataset?.serverId || '').trim();
  if (direct) return direct;
  const displayName = String(eventOrItem?.display_name || eventOrItem?.dataset?.displayName || '').trim();
  const message = String(eventOrItem?.message || eventOrItem?.querySelector?.('p')?.textContent || '').trim();
  const haystack = `${displayName} ${message}`;
  const servers = currentSnapshot?.servers || [];
  for (const server of servers) {
    const name = String(server.display_name || '').trim();
    if (name && haystack.includes(name)) return server.server_id;
  }
  const idMatch = haystack.match(/\b([A-Za-z0-9._-]{2,64})\b/);
  if (idMatch) {
    const hit = servers.find(server => server.server_id === idMatch[1]);
    if (hit) return hit.server_id;
  }
  return '';
}

function highlightServerGpus(serverId, indices) {
  const card = document.getElementById(serverCardAnchor(serverId));
  if (!card) return;
  const wanted = new Set((indices || []).map(value => String(value)));
  const rows = [...card.querySelectorAll('tr.gpu-row')];
  rows.forEach(row => row.classList.remove('gpu-row-highlight'));
  let target = null;
  if (wanted.size) {
    target = rows.find(row => wanted.has(String(row.dataset.gpuIndex)));
  }
  if (!target) target = rows[0] || card.querySelector('.table-wrap') || card;
  if (target?.classList) target.classList.add('gpu-row-highlight');
  target?.scrollIntoView?.({behavior: 'smooth', block: 'center'});
  window.setTimeout(() => {
    rows.forEach(row => row.classList.remove('gpu-row-highlight'));
  }, 2600);
}

function focusNotificationTarget(item) {
  if (!item) return;
  const serverId = resolveNotificationServerId(item);
  if (!serverId) return;
  navigateToServer(serverId);
  const indices = String(item.dataset?.matchedGpuIndices || '')
    .split(',')
    .map(value => value.trim())
    .filter(Boolean);
  const scope = String(item.dataset?.matchScope || '');
  if (indices.length || scope === 'gpu') {
    highlightServerGpus(serverId, indices);
  }
}

function syncProfileConvenienceState(profile) {
  const favoriteIds = profile?.favorite_server_ids || profile?.favorites || [];
  favoriteServerIds = new Set(Array.isArray(favoriteIds)
    ? favoriteIds
    : Object.keys(favoriteIds || {}).filter(serverId => favoriteIds[serverId]));
  (profile?.servers || []).forEach(server => {
    if (server.favorite === true) favoriteServerIds.add(server.id);
  });
  favoriteGpuKeys = new Set();
  favoriteGpuServerIds = new Set();
  (Array.isArray(profile?.favorite_gpus) ? profile.favorite_gpus : []).forEach(entry => {
    if (!entry || entry.server_id == null || entry.gpu_index == null) return;
    favoriteGpuKeys.add(favoriteGpuKey(entry.server_id, entry.gpu_index));
    favoriteGpuServerIds.add(String(entry.server_id));
  });
  monitoringPaused = Boolean(profile?.monitoring_paused ?? profile?.monitoring?.paused);
  const profilePins = Array.isArray(profile?.pinned_server_ids) ? profile.pinned_server_ids.map(String) : null;
  if (profilePins) {
    pinnedServerIds = new Set(profilePins);
    persistPinnedToStorage(pinnedServerIds);
  } else if (!pinnedServerIds.size) {
    pinnedServerIds = loadPinnedFromStorage();
  }
}

function acceptProfile(candidate) {
  if (!candidate || typeof candidate !== 'object') return false;
  const currentRevision = Number(currentProfile?.profile_revision);
  const candidateRevision = Number(candidate.profile_revision);
  if (Number.isFinite(currentRevision) && Number.isFinite(candidateRevision)) {
    if (candidateRevision < currentRevision) return false;
    if (
      candidateRevision === currentRevision
      && currentProfile
      && JSON.stringify(candidate) !== JSON.stringify(currentProfile)
    ) return false;
  }
  currentProfile = candidate;
  if (!navigatorResizeState && !navigatorSizeSaving) { applyNavigatorSize(candidate.navigator_width || 0, candidate.navigator_height || 0); void repairNavigatorSizeIfNeeded(candidate); }
  window.VRAMRadarI18n?.setLanguage(currentProfile.ui_language || 'zh-CN');
  syncProfileConvenienceState(currentProfile);
  syncPendingAliasChoices(currentProfile);
  void pollQuotaMonitor();
  return true;
}

function quotaMonitorStatus(state = quotaMonitorState, profile = currentProfile) {
  if (!profile?.codex_usage_enabled) return localizedText('额度监控已关闭');
  const all = state?.providers && typeof state.providers === 'object' ? state.providers : {};
  // Count what the taskbar strip shows: the selected apps that are detected here
  // (an installed but unselected app is not on the strip).
  const selected = Array.isArray(state?.selected) ? state.selected : null;
  const providers = selected ? selected.map(id => all[id]) : Object.values(all);
  const detected = providers.filter(item => item && item.installed).length;
  const stamps = providers.map(item => Number(item?.fetched_at)).filter(value => Number.isFinite(value) && value > 0);
  if (Number.isFinite(state?.primary?.fetched_at) && state.primary.fetched_at > 0) stamps.push(state.primary.fetched_at);
  const latest = stamps.length ? Math.max(...stamps) : null;
  const time = latest ? new Date(latest * 1000).toLocaleTimeString(activeLocale(), {hour: '2-digit', minute: '2-digit'}) : '';
  return [
    localizedText(detected ? `已检测到 ${detected} 个 AI 应用` : '未检测到 AI 应用'),
    time ? `${localizedText('上次读取')} ${time}` : '',
  ].filter(Boolean).join(' · ');
}

// BEGIN quota-gradient (tools/gen_quota_gradient.py)
const QUOTA_GRADIENT = {"light":[[160,62,96],[161,64,96],[162,65,96],[163,67,95],[164,69,95],[165,70,95],[166,72,95],[167,73,94],[168,75,94],[169,76,94],[170,78,93],[171,80,93],[172,81,93],[173,83,92],[173,84,92],[173,84,91],[172,85,89],[172,85,88],[172,85,86],[171,86,85],[171,86,83],[170,87,81],[170,87,80],[169,88,78],[169,88,77],[168,89,75],[168,89,74],[167,90,72],[167,90,70],[166,91,69],[165,91,67],[164,92,65],[163,93,64],[162,94,61],[161,94,59],[160,95,57],[159,96,55],[157,97,53],[155,98,50],[154,99,49],[153,99,46],[151,100,45],[149,101,43],[148,102,42],[146,103,42],[144,104,41],[141,105,41],[139,106,42],[137,107,43],[134,108,45],[131,109,46],[129,109,48],[127,110,50],[124,111,52],[122,112,54],[119,113,57],[116,113,58],[114,114,60],[111,115,63],[108,115,64],[106,116,66],[103,117,68],[100,117,70],[97,118,73],[94,118,74],[91,119,77],[87,120,78],[84,120,81],[81,120,82],[78,121,85],[74,121,86],[70,122,89],[66,122,91],[63,123,93],[58,123,95],[53,123,97],[49,124,100],[44,124,102],[38,124,104],[32,125,106],[27,125,110],[23,125,112],[18,125,114],[14,124,117],[12,124,120],[13,124,122],[14,124,125],[14,123,127],[18,123,130],[21,123,132],[23,122,134],[26,122,137],[29,122,138],[32,121,141],[35,121,143],[37,120,145],[40,120,148],[42,119,149],[45,119,152],[46,118,153],[48,118,156]],"dark":[[227,143,163],[227,144,162],[227,145,160],[228,146,159],[228,148,158],[228,149,156],[228,150,155],[229,151,154],[229,152,152],[229,153,151],[229,154,149],[230,155,148],[230,156,147],[230,157,145],[230,158,144],[230,160,142],[230,161,141],[230,162,140],[230,163,138],[230,164,137],[230,165,136],[230,167,134],[230,168,133],[230,169,132],[230,170,131],[230,171,129],[230,173,128],[230,174,127],[230,175,125],[230,176,124],[230,177,123],[230,179,122],[230,180,120],[229,181,119],[229,182,118],[228,184,118],[227,185,117],[226,186,117],[224,187,117],[222,189,118],[219,189,118],[217,190,119],[214,191,121],[212,192,122],[209,192,123],[206,193,125],[204,193,126],[201,193,128],[198,194,129],[195,194,130],[192,194,132],[190,194,133],[187,195,135],[184,195,136],[181,195,137],[178,195,139],[175,195,140],[172,195,142],[169,196,143],[166,196,144],[163,196,146],[160,196,147],[157,196,149],[154,196,150],[150,196,152],[147,196,153],[144,196,155],[141,196,156],[137,196,157],[134,196,159],[130,196,161],[127,196,162],[124,196,164],[120,196,165],[116,196,167],[113,195,169],[109,195,170],[106,195,172],[103,195,174],[100,195,177],[98,194,179],[96,194,181],[95,193,183],[95,193,186],[95,193,188],[95,192,190],[95,192,192],[96,191,194],[97,191,197],[98,190,199],[99,190,201],[100,189,203],[102,188,205],[103,188,207],[104,187,208],[106,187,210],[107,186,212],[109,186,214],[110,185,216],[111,185,218],[112,184,220]]};
// END quota-gradient

// Same colour rule as the taskbar strip (quota_colors.py): remaining % on
// the OKLab gradient, light/dark variants picked by the page theme.
function quotaColor(percent) {
  if (!Number.isFinite(percent)) return '';
  const i = Math.max(0, Math.min(100, Math.round(percent)));
  const [l, d] = [QUOTA_GRADIENT.light[i], QUOTA_GRADIENT.dark[i]];
  return `light-dark(rgb(${l.join(',')}), rgb(${d.join(',')}))`;
}

// Same wording as reset_format.reset_short: "6\u592912\u5c0f\u65f6" / "6d 12h", "5\u5c0f\u65f6" / "5h", "45\u5206\u949f" / "45m".
function resetCountdown(seconds, english) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '';
  if (seconds < 3600) {
    const minutes = Math.min(59, Math.max(1, Math.ceil(seconds / 60)));
    return `${minutes}m`;
  }
  // Compact unit letters in both languages ('1d 8h', '5h', '45m').
  const total = Math.floor(seconds / 3600);
  const days = Math.floor(total / 24), hours = total % 24;
  return [days ? `${days}d` : '', hours ? `${hours}h` : ''].filter(Boolean).join(' ');
}

function renderQuotaMonitor(state = quotaMonitorState) {
  quotaMonitorState = state || quotaMonitorState;
  const status = document.getElementById('quota-usage-status');
  const text = quotaMonitorStatus(quotaMonitorState);
  if (status.textContent !== text) status.textContent = text;
}

// The status line refreshes only while Settings is open on screen and the
// switch is on; closing Settings or switching off stops the 15 s timer.
function quotaMonitorVisible() {
  return Boolean(ui.dialog?.open) && !document.hidden;
}

function stopQuotaMonitor() {
  clearTimeout(quotaMonitorTimer);
  quotaMonitorTimer = null;
}

async function pollQuotaMonitor() {
  stopQuotaMonitor();
  if (quotaMonitorBusy || !api?.get_usage_providers || !quotaMonitorVisible()) {
    renderQuotaMonitor();
    return;
  }
  quotaMonitorBusy = true;
  try {
    // Native workers own the read intervals; this only reflects their latest state.
    const [providers, codex] = await Promise.all([
      api.get_usage_providers(false),
      currentProfile?.codex_usage_enabled && api.get_codex_usage ? api.get_codex_usage(false) : null,
    ]);
    renderQuotaMonitor({providers: providers?.providers || {},
      selected: Array.isArray(providers?.selected) ? providers.selected : null, primary: codex || null});
  } catch (_) {
    renderQuotaMonitor({providers: {}, selected: null, primary: null});
  } finally {
    quotaMonitorBusy = false;
    if (currentProfile?.codex_usage_enabled && quotaMonitorVisible()) {
      quotaMonitorTimer = setTimeout(() => void pollQuotaMonitor(), 15000);
    }
  }
}

async function applyCodexSettings(executable = currentProfile?.codex_executable || '') {
  // Master switch only: the saved executable path and per-app choices are kept as they are.
  if (codexSettingsBusy) return;
  codexSettingsBusy = true;
  ui.codexEnabled.disabled = true;
  try {
    const result = await api.save_codex_usage_settings(ui.codexEnabled.checked, executable, currentProfile.profile_revision);
    if (!result.ok) throw new Error(result.error);
    acceptProfile(result.profile);
    ui.codexEnabled.checked = Boolean(currentProfile.codex_usage_enabled);
    renderQuotaMonitor();
    void pollQuotaMonitor();
    showToast('额度设置已保存');
  } catch (error) {
    ui.codexEnabled.checked = Boolean(currentProfile?.codex_usage_enabled);
    showToast(error.message || '额度设置保存失败');
  } finally {
    codexSettingsBusy = false;
    ui.codexEnabled.disabled = false;
  }
}

function renderNavigatorTaskWatches() {
  const watches = currentProfile?.task_completion_watches || [];
  const marker = count => `<span class="navigator-watch-marker" aria-hidden="true">${icon('bell')}<small>${number(count)}</small></span>`;
  if (!watches.length) return `<div class="navigator-watch-empty">${marker(0)}<span class="navigator-watch-empty-copy">${escapeHtml(localizedText('暂无关注任务'))}<small>${escapeHtml(localizedText('可在任务表中关注。'))}</small></span></div>`;
  return `<details class="navigator-task-watches"${taskWatchesExpanded ? ' open' : ''}><summary>${marker(watches.length)}<span class="navigator-watch-summary-copy">${escapeHtml(localizedText('已关注任务'))}</span><span class="summary-action"><span class="when-closed">${escapeHtml(localizedText('展开'))}</span><span class="when-open">${escapeHtml(localizedText('收起'))}</span></span></summary><div class="navigator-task-watch-body"><div class="task-watch-heading"><span>${escapeHtml(localizedText('只在任务结束时提醒'))}</span><button class="clear-task-watches button compact-button" type="button">${escapeHtml(localizedText('全部移除'))}</button></div>${watches.map(watch => `<div class="task-watch-item"><span><strong>${escapeHtml(watch.label)}</strong><small>${escapeHtml(watch.server_id)} · ${escapeHtml(watch.task_kind === 'slurm' ? `${localizedText('任务')} ${watch.task_id}` : (watch.task_kind === 'local_process' ? `${localizedText('当前环境 PID')} ${watch.task_id}` : `PID ${watch.task_id}`))}${watch.owner ? ` · ${escapeHtml(watch.owner)}` : ''}</small></span><button class="remove-task-watch button compact-button" type="button" data-server-id="${escapeHtml(watch.server_id)}" data-task-key="${escapeHtml(watch.task_key)}" data-task-kind="${escapeHtml(watch.task_kind)}" data-task-id="${escapeHtml(watch.task_id)}" data-task-label="${escapeHtml(watch.label)}" data-task-owner="${escapeHtml(watch.owner || '')}" data-task-owner-scope="${escapeHtml(watch.owner_scope || 'unknown')}">${escapeHtml(localizedText('移除'))}</button></div>`).join('')}</div></details>`;
}

function notificationKindLabel(kind) {
  if (kind === 'task_completed') return localizedText('任务完成');
  if (kind === 'favorite_gpu_available') return localizedText('收藏空闲');
  if (kind === 'resource_available') return localizedText('GPU 条件满足');
  if (kind === 'update_available') return localizedText('版本更新');
  return localizedText('应用通知');
}

function notificationTime(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return String(value);
  return new Intl.DateTimeFormat(activeLocale(), {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  }).format(date);
}

function notificationEventTitle(event) {
  if (event.kind === 'task_completed') return localizedText('任务已完成');
  if (event.kind === 'favorite_gpu_available') return localizedText('收藏的资源已空闲');
  if (event.kind === 'resource_available') return localizedText('显存雷达：资源可用');
  if (event.kind === 'update_available') return localizedText('发现新版本');
  return localizedText(String(event.title || notificationKindLabel(event.kind)));
}

function notificationEventMessage(event) {
  if (event.kind === 'task_completed' && event.label) {
    return window.VRAMRadarI18n?.language === 'en'
      ? `${event.label} finished.`
      : `${event.label} 已结束。`;
  }
  if (event.kind === 'favorite_gpu_available' && event.language && event.language !== window.VRAMRadarI18n?.language) {
    return localizedText('收藏的资源已空闲。');
  }
  if (event.kind === 'resource_available') return localizedText('已有符合所设 GPU 条件的结果。');
  if (event.kind === 'update_available' && event.latest_version) {
    return window.VRAMRadarI18n?.language === 'en'
      ? `VRAM Radar ${event.latest_version} is ready to download.`
      : `VRAM Radar ${event.latest_version} 已可下载。`;
  }
  return localizedText(String(event.message || ''));
}

function updateProgressLabel(status) {
  const phase = status?.phase || 'idle';
  if (phase === 'checking') return localizedText('正在确认官方更新文件…');
  if (phase === 'downloading') return localizedText('正在下载并校验更新…');
  if (phase === 'preparing') return localizedText('下载完成，正在准备安装…');
  if (phase === 'scheduled') return localizedText('更新已准备完成，应用即将重启');
  if (phase === 'completed') return localizedText('更新包已下载并通过校验');
  if (phase === 'failed') return localizedText(status?.message || '更新失败，当前版本未被修改');
  return '';
}

function updateBrowserFallbackLabel() {
  const reason = String(latestUpdateActionReason || '').trim();
  if (reason) return localizedText(reason);
  return localizedText('当前无法应用内更新，将打开 GitHub 发布页');
}

function updateActionMarkup() {
  const defaultLabel = localizedText(latestUpdateAction === 'one_click' ? '安全一键更新' : latestUpdateAction === 'verified_download' ? '下载并校验' : updateBrowserFallbackLabel());
  const active = latestUpdateProgress?.state && latestUpdateProgress.state !== 'idle';
  const busy = latestUpdateProgress?.state === 'running';
  const terminal = latestUpdateProgress?.state === 'completed';
  const percent = Number(latestUpdateProgress?.percent);
  const hasPercent = latestUpdateProgress?.percent != null && Number.isFinite(percent) && percent >= 0;
  const statusLabel = updateProgressLabel(latestUpdateProgress);
  const progressAttribute = hasPercent ? ` value="${Math.min(100, percent)}"` : '';
  const progressMarkup = busy || terminal
    ? `<progress class="update-download-progress" max="100"${progressAttribute}>${hasPercent ? `${number(percent)}%` : ''}</progress>`
    : '';
  const buttonLabel = busy
    ? (hasPercent ? `${localizedText('正在下载')} ${number(percent)}%` : localizedText('已开始，请稍候…'))
    : (terminal ? statusLabel : defaultLabel);
  return `<div class="notification-update-control"><button class="button notification-update-action install-latest-update${busy ? ' is-busy' : ''}" type="button"${busy || terminal ? ` disabled${busy ? ' aria-busy="true"' : ''}` : ''}>${escapeHtml(buttonLabel)}</button><div class="update-download-status" role="status" aria-live="polite"${active ? '' : ' hidden'}><div><span class="update-download-label">${escapeHtml(statusLabel)}</span><strong class="update-download-percent">${hasPercent && (busy || terminal) ? `${number(percent)}%` : ''}</strong></div>${progressMarkup}</div></div>`;
}

function renderNotificationCenter(snapshot) {
  const state = snapshot?.notifications || {events: [], read_sequence: 0};
  const readSequence = Number(state.read_sequence || 0);
  const events = [...(state.events || [])].reverse();
  ui.notificationList.innerHTML = events.length
    ? events.map(event => {
      const updateAction = event.kind === 'update_available'
        ? updateActionMarkup()
        : '';
      const jumpServerId = String(event.server_id || '').trim();
      const jumpIndices = Array.isArray(event.matched_gpu_indices)
        ? event.matched_gpu_indices.map(value => String(value)).filter(Boolean)
        : [];
      const jumpAttrs = jumpServerId
        ? ` data-server-id="${escapeHtml(jumpServerId)}" data-match-scope="${escapeHtml(event.match_scope || '')}" data-matched-gpu-indices="${escapeHtml(jumpIndices.join(','))}" data-display-name="${escapeHtml(event.display_name || '')}"`
        : '';
      const jumpClass = jumpServerId || event.kind === 'favorite_gpu_available' || event.kind === 'resource_available'
        ? ' notification-jump'
        : '';
      return `<article class="notification-item${jumpClass}${Number(event.sequence || 0) > readSequence ? ' unread' : ''}"${jumpAttrs}><div class="notification-item-meta"><span>${escapeHtml(notificationKindLabel(event.kind))}</span><time>${escapeHtml(notificationTime(event.created_at))}</time></div><strong>${escapeHtml(notificationEventTitle(event))}</strong><p>${escapeHtml(notificationEventMessage(event))}</p>${updateAction}</article>`;
    }).join('')
    : `<div class="notification-empty">${escapeHtml(localizedText('暂无通知'))}</div>`;
  ui.markNotificationsRead.disabled = Number(state.unread_count || 0) <= 0;
  ui.clearNotifications.disabled = events.length === 0;
}

function renderTaskAlertIndicator(snapshot) {
  const unread = Number(snapshot?.notifications?.unread_count || 0);
  ui.taskAlertIndicator.hidden = false;
  ui.taskAlertCount.hidden = unread <= 0;
  ui.taskAlertCount.textContent = unread > 99 ? '99+' : String(unread);
  ui.taskAlertIndicator.classList.toggle('has-unread', unread > 0);
  const english = window.VRAMRadarI18n?.language === 'en';
  ui.taskAlertIndicator.setAttribute(
    'aria-label',
    unread > 0
      ? (english ? `Open notification center, ${unread} unread` : `打开通知中心，${unread} 条未读`)
      : (english ? 'Open notification center' : '打开通知中心'),
  );
  renderNotificationCenter(snapshot);
}

function repaintFavoriteServer(serverId) {
  const favorite = favoriteServerIds.has(serverId);
  document.querySelectorAll('.favorite-server').forEach(button => {
    if (button.dataset.serverId !== serverId) return;
    button.classList.toggle('active', favorite);
    button.setAttribute('aria-pressed', String(favorite));
    button.setAttribute('aria-label', favorite ? localizedText('取消收藏这台服务器') : localizedText('收藏这台服务器'));
    button.title = favorite ? localizedText('取消收藏这台服务器') : localizedText('收藏这台服务器');
    const text = button.querySelector('span');
    if (text && button.closest('.server-quick-actions')) text.textContent = favorite ? '已收藏' : '收藏';
  });
  if (serverNavigatorFilter === 'favorites' && currentSnapshot) {
    renderServerNavigator(currentSnapshot.servers);
  }
}

function repaintPinnedServer(serverId) {
  const pinned = pinnedServerIds.has(serverId);
  document.querySelectorAll('.pin-server').forEach(button => {
    if (button.dataset.serverId !== serverId) return;
    button.classList.toggle('active', pinned);
    button.setAttribute('aria-pressed', String(pinned));
    button.setAttribute('aria-label', pinned ? localizedText('取消置顶这台服务器') : localizedText('置顶这台服务器'));
    button.title = pinned ? localizedText('取消置顶') : localizedText('置顶');
    const text = button.querySelector('span');
    if (text && button.closest('.server-quick-actions')) text.textContent = pinned ? localizedText('\u53d6\u6d88\u7f6e\u9876') : localizedText('\u7f6e\u9876');
  });
}

async function setPinnedServer(serverId) {
  const next = !pinnedServerIds.has(serverId);
  if (api?.set_pinned_server) {
    const result = await api.set_pinned_server(serverId, next);
    if (!result?.ok) return showToast(result?.error || localizedText('\u65e0\u6cd5\u66f4\u65b0\u7f6e\u9876'));
    if (result.profile) acceptProfile(result.profile);
    else if (next) pinnedServerIds.add(serverId);
    else pinnedServerIds.delete(serverId);
  } else if (next) {
    pinnedServerIds.add(serverId);
  } else {
    pinnedServerIds.delete(serverId);
  }
  persistPinnedToStorage(pinnedServerIds);
  repaintPinnedServer(serverId);
  if (currentSnapshot) render(currentSnapshot);
}

async function setFavoriteServer(serverId) {
  if (!api?.set_favorite_server) return showToast('当前版本暂不支持收藏服务器');
  const next = !favoriteServerIds.has(serverId);
  try {
    const result = await api.set_favorite_server(serverId, next);
    if (!result?.ok) throw new Error(result?.error || '无法保存收藏');
    if (result.profile) {
      acceptProfile(result.profile);
    } else if (next) favoriteServerIds.add(serverId);
    else favoriteServerIds.delete(serverId);
    repaintFavoriteServer(serverId);
    if (currentSnapshot) renderFavoritesSummaryStrip(currentSnapshot);
    showToast(next ? '已收藏服务器' : '已取消收藏');
  } catch (error) {
    showToast(error.message || String(error));
  }
}

function repaintFavoriteGpu(serverId, gpuIndex) {
  const favorite = isFavoriteGpu(serverId, gpuIndex);
  const label = favorite
    ? `取消收藏这张 GPU ${gpuIndex}`
    : `收藏这张 GPU ${gpuIndex}`;
  document.querySelectorAll('.favorite-gpu').forEach(button => {
    if (button.dataset.serverId !== serverId || String(button.dataset.gpuIndex) !== String(gpuIndex)) return;
    button.classList.toggle('active', favorite);
    button.setAttribute('aria-pressed', String(favorite));
    button.setAttribute('aria-label', label);
    button.title = label;
  });
  if (serverNavigatorFilter === 'favorites' && currentSnapshot) {
    renderServerNavigator(currentSnapshot.servers);
  }
}

async function setFavoriteGpu(serverId, gpuIndex) {
  if (!api?.set_favorite_gpu) return showToast('当前版本暂不支持收藏 GPU');
  const key = favoriteGpuKey(serverId, gpuIndex);
  const next = !favoriteGpuKeys.has(key);
  try {
    const result = await api.set_favorite_gpu(serverId, gpuIndex, next);
    if (!result?.ok) throw new Error(result?.error || '无法更新 GPU 收藏');
    if (result.profile) {
      acceptProfile(result.profile);
    } else if (next) {
      favoriteGpuKeys.add(key);
      favoriteGpuServerIds.add(String(serverId));
    } else {
      favoriteGpuKeys.delete(key);
      if (![...favoriteGpuKeys].some(item => item.startsWith(`${serverId}:`))) {
        favoriteGpuServerIds.delete(String(serverId));
      }
    }
    repaintFavoriteGpu(serverId, gpuIndex);
    // Keep server cards in sync when favorite-gpu state changes render signatures.
    if (currentSnapshot) {
      const server = (currentSnapshot.servers || []).find(item => item.server_id === serverId);
      if (server) renderedServerCardSignatures.delete(serverId);
    }
    if (currentSnapshot) renderFavoritesSummaryStrip(currentSnapshot);
    showToast(next ? '已收藏 GPU' : '已取消收藏 GPU');
  } catch (error) {
    showToast(error.message || String(error));
  }
}


const serverMonitoringToggleInFlight = new Set();

function paintServerMonitoringControls(serverId, enabled, {pending = false} = {}) {
  const selector = `.toggle-server-monitoring[data-server-id="${CSS.escape(String(serverId))}"]`;
  document.querySelectorAll(selector).forEach(button => {
    const label = enabled ? '暂停监控' : '恢复监控';
    const aria = enabled ? '暂停监控这台服务器' : '恢复监控这台服务器';
    button.disabled = Boolean(pending);
    button.classList.toggle('is-pending', Boolean(pending));
    button.classList.toggle('is-monitoring-paused', !enabled);
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-label', localizedText(aria));
    button.title = localizedText(label);
    button.innerHTML = `${icon(enabled ? 'pause' : 'play')}<span>${localizedText(label)}</span>`;
  });
  const card = serverNavigationCardsById.get(serverId)
    || document.querySelector(`.server-card[data-server-id="${CSS.escape(String(serverId))}"]`);
  if (!card) return;
  card.classList.toggle('is-paused', !enabled);
  card.classList.toggle('disabled', !enabled);
  const statusLabel = card.querySelector('.server-status-label');
  const statusDot = card.querySelector('.status-dot');
  if (!enabled) {
    if (statusLabel) statusLabel.textContent = localizedText('监控已暂停');
    if (statusDot) statusDot.className = 'status-dot disabled';
  } else if (statusDot?.classList.contains('disabled')) {
    statusDot.className = 'status-dot connecting';
    if (statusLabel) statusLabel.textContent = localizedText('正在配置中');
  }
}

function flashServerMonitoringNotice(serverId, enabled) {
  const card = serverNavigationCardsById.get(serverId)
    || document.querySelector(`.server-card[data-server-id="${CSS.escape(String(serverId))}"]`);
  if (!card) return;
  card.querySelectorAll('.server-pause-notice').forEach(node => node.remove());
  const notice = document.createElement('div');
  notice.className = 'server-pause-notice';
  notice.setAttribute('role', 'status');
  notice.textContent = localizedText(enabled ? '已恢复监控' : '已暂停监控');
  const head = card.querySelector('.server-head');
  if (head?.parentElement) head.after(notice);
  else card.prepend(notice);
  setTimeout(() => { if (notice.isConnected) notice.remove(); }, 2600);
}

async function setServerEnabled(serverId, enabled) {
  if (!api?.set_server_enabled) return showToast('请在设置中保存服务器启用状态');
  const key = String(serverId);
  if (serverMonitoringToggleInFlight.has(key)) return;
  serverMonitoringToggleInFlight.add(key);
  // Immediate click feedback: swap label/icon, status pill, toast, and in-card notice
  // before the network refresh finishes — otherwise the click feels like a no-op.
  paintServerMonitoringControls(serverId, enabled, {pending: true});
  flashServerMonitoringNotice(serverId, enabled);
  showToast(enabled ? '已恢复监控' : '已暂停监控');
  try {
    const result = await api.set_server_enabled(serverId, enabled);
    if (!result?.ok) throw new Error(result?.error || '无法更新服务器状态');
    if (result.profile) acceptProfile(result.profile);
    await refresh(true, serverId);
    paintServerMonitoringControls(serverId, enabled, {pending: false});
    // Keep the paused/resumed card in view. Pause used to demote the card to a
    // distant tail; even in-place, the body collapses to the paused panel.
    const generation = bumpViewportScrollGeneration();
    const recenter = () => {
      if (generation !== viewportScrollGeneration) return;
      scrollServerIntoVisualCenter(serverId);
      if (typeof serverCardOutsideViewport === 'function' && serverCardOutsideViewport(serverId)) {
        scrollServerIntoVisualCenter(serverId);
      }
    };
    requestAnimationFrame(() => {
      recenter();
      requestAnimationFrame(recenter);
    });
  } catch (error) {
    paintServerMonitoringControls(serverId, !enabled, {pending: false});
    showToast(error.message || String(error));
  } finally {
    serverMonitoringToggleInFlight.delete(key);
  }
}

async function openServerTerminal(serverId) {
  if (!api?.open_terminal) return;
  try {
    const result = await api.open_terminal(serverId);
    if (result?.ok === false) throw new Error(result.error || '无法打开终端');
  } catch (error) {
    showToast(error.message || String(error));
  }
}

async function copyRedactedDiagnostics(serverId = null) {
  if (!api?.copy_redacted_diagnostics && !api?.get_redacted_diagnostics) return showToast('当前版本暂不支持诊断导出');
  try {
    let result;
    if (api.copy_redacted_diagnostics) {
      result = serverId == null
        ? await api.copy_redacted_diagnostics()
        : await api.copy_redacted_diagnostics(serverId);
    } else {
      result = serverId == null
        ? await api.get_redacted_diagnostics()
        : await api.get_redacted_diagnostics(serverId);
    }
    if (result?.ok === false) throw new Error(result.error || '无法生成诊断');
    const text = typeof result === 'string'
      ? result
      : result.text || (result.diagnostics ? JSON.stringify(result.diagnostics, null, 2) : '');
    if (!text) throw new Error('没有可复制的诊断内容');
    if (result?.copied !== true) await writeClipboard(text);
    showToast('诊断已复制到剪贴板，可直接粘贴给维护者');
  } catch (error) {
    showToast(error.message || String(error));
  }
}

async function openLogsDirectory() {
  if (!api?.open_logs_directory) return showToast('当前版本暂不支持打开日志目录');
  try {
    const result = await api.open_logs_directory();
    if (result?.ok === false) throw new Error(result.error || '无法打开日志目录');
  } catch (error) {
    showToast(error.message || String(error));
  }
}

async function openSetupTerminal(platformName) {
  if (!api?.open_setup_terminal) return showToast('当前版本暂不支持一键打开命令窗口');
  try {
    const result = await api.open_setup_terminal(platformName);
    if (result?.ok === false) throw new Error(result.error || '无法打开命令窗口');
    showToast(result?.message || '命令窗口已打开');
  } catch (error) {
    showToast(error.message || String(error));
  }
}

function updateMonitoringControls(paused) {
  monitoringPaused = Boolean(paused);
  ui.monitoringToggle.hidden = !api?.set_monitoring_paused || !currentProfile?.servers?.length;
  ui.monitoringToggle.setAttribute('aria-pressed', String(monitoringPaused));
  ui.monitoringToggle.classList.toggle('paused', monitoringPaused);
  ui.monitoringToggle.innerHTML = `${icon(monitoringPaused ? 'play' : 'pause')}<span>${monitoringPaused ? '恢复监控' : '暂停监控'}</span>`;
  if (monitoringPaused) setRefreshClock('监控已暂停');
}

async function toggleMonitoringPaused() {
  if (!api?.set_monitoring_paused) return;
  const next = !monitoringPaused;
  ui.monitoringToggle.disabled = true;
  try {
    const result = await api.set_monitoring_paused(next);
    if (!result?.ok) throw new Error(result?.error || '无法更新监控状态');
    if (result.profile) acceptProfile(result.profile);
    updateMonitoringControls(result.monitoring?.paused ?? result.paused ?? next);
    showToast(next ? '监控已暂停' : '监控已恢复');
    if (!next) await refresh(true);
  } catch (error) {
    showToast(error.message || String(error));
  } finally {
    ui.monitoringToggle.disabled = false;
  }
}

async function persistServerNavigatorSide(side) {
  const previousSide = currentProfile?.navigator_side === 'left' ? 'left' : 'right';
  const nextSide = side === 'left' ? 'left' : 'right';
  applyServerNavigatorSide(nextSide);
  try {
    const result = await api.set_navigator_side(nextSide);
    if (!result?.ok) throw new Error(result?.error || '无法保存服务器目录位置');
    acceptProfile(result.profile);
    applyServerNavigatorSide(currentProfile.navigator_side);
    showToast(`服务器目录已移到${nextSide === 'left' ? '左侧' : '右侧'}`);
  } catch (error) {
    applyServerNavigatorSide(previousSide);
    showToast(error.message || String(error));
  }
}

let navigatorResizeState = null;
let navigatorSizeSaving = false;
const NAVIGATOR_WIDTH_MIN = 190;
const NAVIGATOR_WIDTH_HARD_MAX = 420;
const NAVIGATOR_HEIGHT_MIN = 240;
const NAVIGATOR_HEIGHT_HARD_MAX = 900;
const NAVIGATOR_MAIN_RESERVE_PX = 360;
const NAVIGATOR_BOTTOM_RESERVE_PX = 24;
function navigatorViewportSizeLimits() {
  const viewportWidth = Math.max(1, Math.floor(layoutPxFromViewportRect(window.innerWidth || document.documentElement.clientWidth || 0)));
  const viewportHeight = Math.max(1, Math.floor(layoutPxFromViewportRect(window.innerHeight || document.documentElement.clientHeight || 0)));
  const topReserve = Math.max(78, Math.min(160, Math.round(viewportHeight * 0.14))) + NAVIGATOR_BOTTOM_RESERVE_PX;
  const widthCapByViewport = Math.min(viewportWidth - NAVIGATOR_MAIN_RESERVE_PX, Math.floor(viewportWidth * 0.42));
  return {
    minWidth: NAVIGATOR_WIDTH_MIN,
    maxWidth: Math.max(NAVIGATOR_WIDTH_MIN, Math.min(NAVIGATOR_WIDTH_HARD_MAX, widthCapByViewport)),
    minHeight: NAVIGATOR_HEIGHT_MIN,
    maxHeight: Math.max(NAVIGATOR_HEIGHT_MIN, Math.min(NAVIGATOR_HEIGHT_HARD_MAX, viewportHeight - topReserve, Math.floor(viewportHeight * 0.72))),
  };
}
function clampNavigatorSize(width = 0, height = 0) {
  const limits = navigatorViewportSizeLimits();
  const rawWidth = Number(width) || 0;
  const rawHeight = Number(height) || 0;
  // Drop oversized legacy saves instead of keeping a clipped giant that still
  // drives transform/children via the CSS variable.
  const nextWidth = rawWidth <= 0 ? 0
    : rawWidth > NAVIGATOR_WIDTH_HARD_MAX ? 0
    : Math.round(Math.max(limits.minWidth, Math.min(limits.maxWidth, rawWidth)));
  const nextHeight = rawHeight <= 0 ? 0
    : rawHeight > NAVIGATOR_HEIGHT_HARD_MAX ? 0
    : Math.round(Math.max(limits.minHeight, Math.min(limits.maxHeight, rawHeight)));
  return [nextWidth, nextHeight];
}
function applyNavigatorSize(width = 0, height = 0) {
  const nav = ui.serverNavigator;
  const [nextWidth, nextHeight] = clampNavigatorSize(width, height);
  if (nextWidth) nav.style.setProperty('--navigator-panel-width', `${nextWidth}px`);
  else nav.style.removeProperty('--navigator-panel-width');
  if (nextHeight) nav.style.setProperty('--navigator-height', `${nextHeight}px`);
  else nav.style.removeProperty('--navigator-height');
  nav.classList.toggle('has-custom-size', Boolean(nextHeight));
  return [nextWidth, nextHeight];
}
let navigatorSizeRepairScheduled = false;
async function repairNavigatorSizeIfNeeded(profile = currentProfile) {
  if (!profile || navigatorResizeState || navigatorSizeSaving || navigatorSizeRepairScheduled) return;
  const rawW = Number(profile.navigator_width) || 0;
  const rawH = Number(profile.navigator_height) || 0;
  if (!rawW && !rawH) return;
  const [nextW, nextH] = clampNavigatorSize(rawW, rawH);
  if (nextW === rawW && nextH === rawH) return;
  navigatorSizeRepairScheduled = true;
  try {
    const result = await api.set_navigator_size(nextW, nextH);
    if (result?.ok) acceptProfile(result.profile);
    else applyNavigatorSize(nextW, nextH);
  } catch (_error) {
    applyNavigatorSize(nextW, nextH);
  } finally {
    navigatorSizeRepairScheduled = false;
  }
}
function detachNavigatorResizeWindowListeners() {
  window.removeEventListener('pointermove', moveNavigatorResize, true);
  window.removeEventListener('pointerup', finishNavigatorResizeFromWindow, true);
  window.removeEventListener('pointercancel', cancelNavigatorResizeFromWindow, true);
}
function finishNavigatorResizeFromWindow(event) {
  void finishNavigatorResize(event, false);
}
function cancelNavigatorResizeFromWindow(event) {
  void finishNavigatorResize(event, true);
}
function beginNavigatorResize(event) {
  const handle = event.target.closest('[data-resize]');
  if (!handle || event.button !== 0 || navigatorSizeSaving) return;
  const rect = ui.serverNavigator.querySelector('.server-navigator-panel').getBoundingClientRect();
  navigatorResizeState = {id: event.pointerId, handle, edge: handle.dataset.resize, x: event.clientX, y: event.clientY,
    width: layoutPxFromViewportRect(rect.width), height: layoutPxFromViewportRect(rect.height),
    previous: [currentProfile?.navigator_width || 0, currentProfile?.navigator_height || 0]};
  ui.serverNavigator.classList.add('resizing');
  detachNavigatorResizeWindowListeners();
  window.addEventListener('pointermove', moveNavigatorResize, true);
  window.addEventListener('pointerup', finishNavigatorResizeFromWindow, true);
  window.addEventListener('pointercancel', cancelNavigatorResizeFromWindow, true);
  try { handle.setPointerCapture?.(event.pointerId); } catch (_) {}
  event.preventDefault();
  event.stopPropagation();
}
function moveNavigatorResize(event) {
  const drag = navigatorResizeState;
  if (!drag || event.pointerId !== drag.id) return;
  const limits = navigatorViewportSizeLimits();
  const dx = layoutPxFromViewportRect(event.clientX-drag.x);
  const dy = layoutPxFromViewportRect(event.clientY-drag.y);
  const resizingWidth = drag.edge.includes('w') || drag.edge.includes('e');
  const resizingHeight = drag.edge.includes('s');
  const widthDelta = drag.edge.includes('w') ? -dx : drag.edge.includes('e') ? dx : 0;
  const heightDelta = resizingHeight ? dy : 0;
  const nextWidth = resizingWidth
    ? Math.round(Math.max(limits.minWidth, Math.min(limits.maxWidth, drag.width + widthDelta)))
    : (drag.previous[0] || drag.width);
  // Width-only drags must not invent a custom height (that toggles has-custom-size and flashes layout).
  const nextHeight = resizingHeight
    ? Math.round(Math.max(limits.minHeight, Math.min(limits.maxHeight, drag.height + heightDelta)))
    : (drag.previous[1] || 0);
  drag.next = [nextWidth, nextHeight];
  applyNavigatorSize(...drag.next);
  event.preventDefault();
}
async function finishNavigatorResize(event, cancelled = false) {
  const drag = navigatorResizeState;
  if (!drag || (event && event.pointerId != null && event.pointerId !== drag.id)) return;
  navigatorResizeState = null;
  detachNavigatorResizeWindowListeners();
  ui.serverNavigator.classList.remove('resizing');
  try {
    if (drag.handle.hasPointerCapture?.(drag.id)) drag.handle.releasePointerCapture(drag.id);
  } catch (_) {}
  if (cancelled || !drag.next) { applyNavigatorSize(...drag.previous); return; }
  navigatorSizeSaving = true;
  try {
    const result = await api.set_navigator_size(...clampNavigatorSize(...drag.next));
    if (!result?.ok) throw new Error(result?.error || '无法保存侧栏尺寸');
    acceptProfile(result.profile);
  } catch (error) {
    applyNavigatorSize(...drag.previous);
    showToast(error.message || String(error));
  } finally { navigatorSizeSaving = false; }
}
ui.serverNavigator.addEventListener('pointerdown', beginNavigatorResize);
ui.serverNavigator.addEventListener('lostpointercapture', event => {
  // Commit if the user already dragged; only revert when nothing moved.
  if (navigatorResizeState && event.pointerId === navigatorResizeState.id) {
    void finishNavigatorResize(event, !navigatorResizeState.next);
  }
});

function beginServerNavigatorDrag(event) {
  if (event.button !== 0 || event.isPrimary === false) return;
  serverNavigatorDragState = {
    pointerId: event.pointerId,
    startX: event.clientX,
    initialSide: serverNavigatorSide,
    moved: false,
  };
  ui.serverNavigator.classList.add('dragging');
  ui.serverNavigatorDrag.setPointerCapture?.(event.pointerId);
  event.preventDefault();
}

function moveServerNavigatorDrag(event) {
  if (!serverNavigatorDragState || event.pointerId !== serverNavigatorDragState.pointerId) return;
  if (Math.abs(event.clientX - serverNavigatorDragState.startX) >= 6) {
    serverNavigatorDragState.moved = true;
  }
  if (!serverNavigatorDragState.moved) return;
  applyServerNavigatorSide(event.clientX < window.innerWidth / 2 ? 'left' : 'right');
  event.preventDefault();
}

function finishServerNavigatorDrag(event, cancelled = false) {
  if (!serverNavigatorDragState || event.pointerId !== serverNavigatorDragState.pointerId) return;
  const {initialSide, moved} = serverNavigatorDragState;
  serverNavigatorDragState = null;
  ui.serverNavigator.classList.remove('dragging');
  if (ui.serverNavigatorDrag.hasPointerCapture?.(event.pointerId)) {
    ui.serverNavigatorDrag.releasePointerCapture(event.pointerId);
  }
  if (cancelled) {
    applyServerNavigatorSide(initialSide);
    return;
  }
  if (!moved) return;
  suppressServerNavigatorDragClick = true;
  window.setTimeout(() => { suppressServerNavigatorDragClick = false; }, 0);
  if (serverNavigatorSide !== initialSide) void persistServerNavigatorSide(serverNavigatorSide);
}

function serverNavigatorOwnActivity(server) {
  if (server.connection?.state !== 'online') return [];
  if (server.backend === 'slurm_ssh') {
    const currentUser = String(server.tasks?.current_user || '').trim();
    if (!currentUser) return [];
    return (server.tasks?.active || []).filter(task => String(task.user || '').trim() === currentUser);
  }
  if (!server.processes?.supported) return [];
  return (server.processes.active || []).filter(process => process.owner_scope === 'mine');
}

function serverNavigatorActivityCount(server) {
  if (server.backend === 'sensecore_acp') return (server.tasks?.active || []).length;
  return serverNavigatorOwnActivity(server).length;
}

function serverNavigatorOwnTaskSummary(server) {
  if (server.backend === 'sensecore_acp') return ''; // Workspace-visible jobs are not necessarily mine.
  const ownActivity = serverNavigatorOwnActivity(server);
  if (!ownActivity.length) return '';
  if (server.backend === 'slurm_ssh') {
    const counts = ownActivity.reduce((result, task) => {
      const state = String(task.state || '').toUpperCase();
      result[state] = (result[state] || 0) + 1;
      return result;
    }, {});
    const running = (counts.RUNNING || 0) + (counts.COMPLETING || 0) + (counts.CONFIGURING || 0);
    const summary = [];
    if (running) summary.push(`${number(running)} 运行`);
    if (counts.PENDING) summary.push(`${number(counts.PENDING)} 排队`);
    if (counts.SUSPENDED) summary.push(`${number(counts.SUSPENDED)} 挂起`);
    return summary.join(' · ');
  }
  return `${number(ownActivity.length)} 个我的 GPU 进程`;
}

function serverNavigatorResourceSummary(server) {
  if (server.backend === 'sensecore_acp' && server.connection?.state === 'online') return '云任务 · 无实时显存';
  if (server.connection?.state !== 'online') return stateLabel(server.connection?.state || 'offline');
  const gpus = Number(server.total_gpus) || 0;
  if (server.backend === 'slurm_ssh' && server.slurm_capabilities?.node_allocation_detail === false) {
    return `${number(gpus)} GPU · 空闲容量未知`;
  }
  const free = server.free_vram_gib;
  const freeLabel = free == null ? '可用显存未知' : `${number(free)} GiB 可用`;
  if (server.backend === 'slurm_ssh' && server.free_gpus != null) {
    return `${number(server.free_gpus)}/${number(gpus)} GPU 调度器报告空闲 · ${freeLabel}`;
  }
  return `${number(gpus)} GPU · ${freeLabel}`;
}

function serverNavigatorHasAvailableResource(server) {
  if (server.backend === 'sensecore_acp') return false;
  if (server.connection?.state !== 'online') return false;
  if (server.backend === 'slurm_ssh' && server.free_gpus != null) return Number(server.free_gpus) > 0;
  return Number(server.free_vram_gib) > 0;
}

function serverNavigatorSearchText(server) {
  const gpuTypes = [
    ...(server.gpus || []).map(gpu => gpu.gpu_type),
    ...(server.nodes || []).map(node => node.gpu_type),
    ...(server.node_groups || []).map(group => group.gpu_type),
  ];
  const partitions = [
    ...(server.nodes || []).map(node => node.partition),
    ...(server.node_groups || []).map(group => group.partition),
  ];
  return [server.display_name, server.server_id, stateLabel(server.connection?.state || 'offline'), ...gpuTypes, ...partitions]
    .filter(Boolean)
    .join(' ')
    .toLocaleLowerCase();
}

function serverMatchesNavigator(server) {
  const queryMatches = !serverNavigatorQuery || serverNavigatorSearchText(server).includes(serverNavigatorQuery);
  if (!queryMatches) return false;
  if (serverNavigatorFilter === 'available') return serverNavigatorHasAvailableResource(server);
  if (serverNavigatorFilter === 'tasks') return serverNavigatorActivityCount(server) > 0;
  if (serverNavigatorFilter === 'issues') return server.connection?.state !== 'online';
  if (serverNavigatorFilter === 'favorites') return serverMatchesFavoriteFilter(server.server_id);
  return true;
}

function serverIsPaused(server) {
  if (!server) return false;
  if (server.connection?.state === 'disabled') return true;
  return !serverIsEnabled(server.server_id);
}

function serverDisplayRank(server) {
  // Paused cards stay in pin/index order. Ranking them to a distant "paused
  // tail" made 暂停监控 feel like the card disappeared from the list.
  if (pinnedServerIds.has(server.server_id)) return 0;
  return 1;
}

function orderedServersForDisplay(servers) {
  const pinOrder = [...pinnedServerIds];
  return servers
    .map((server, index) => ({server, index}))
    .sort((left, right) => {
      const rankDiff = serverDisplayRank(left.server) - serverDisplayRank(right.server);
      if (rankDiff !== 0) return rankDiff;
      if (serverDisplayRank(left.server) === 0) {
        const leftPin = pinOrder.indexOf(left.server.server_id);
        const rightPin = pinOrder.indexOf(right.server.server_id);
        if (leftPin !== rightPin) return leftPin - rightPin;
      }
      return left.index - right.index;
    })
    .map(item => item.server);
}

function filteredServerEntries(servers) {
  return servers.map((server, index) => ({server, index})).filter(item => serverMatchesNavigator(item.server));
}

function visibleServerEntries(matches) {
  if (matches.length <= SERVER_NAVIGATOR_RENDER_LIMIT) return matches;
  const activeIndex = matches.findIndex(item => item.server.server_id === activeServerId);
  const preferredStart = activeIndex < 0 ? 0 : activeIndex - 10;
  const start = Math.max(0, Math.min(preferredStart, matches.length - SERVER_NAVIGATOR_RENDER_LIMIT));
  return matches.slice(start, start + SERVER_NAVIGATOR_RENDER_LIMIT);
}

function mainServerEntries(servers) {
  if (servers.length <= LARGE_SERVER_FLEET_THRESHOLD) {
    serverFleetPageOffset = 0;
    return servers.map((server, index) => ({server, index}));
  }
  const maximumOffset = Math.max(0, Math.floor(Math.max(0, servers.length - 1) / SERVER_FLEET_PAGE_SIZE) * SERVER_FLEET_PAGE_SIZE);
  serverFleetPageOffset = Math.min(serverFleetPageOffset, maximumOffset);
  return servers.slice(serverFleetPageOffset, serverFleetPageOffset + SERVER_FLEET_PAGE_SIZE)
    .map((server, offset) => ({server, index: serverFleetPageOffset + offset}));
}

function updateServerFleetPager(servers) {
  const largeFleet = servers.length > LARGE_SERVER_FLEET_THRESHOLD;
  ui.serverListPager.hidden = !largeFleet;
  if (!largeFleet) return;
  const start = servers.length ? serverFleetPageOffset + 1 : 0;
  const end = Math.min(servers.length, serverFleetPageOffset + SERVER_FLEET_PAGE_SIZE);
  ui.serverListPageStatus.textContent = `${number(start)}--${number(end)} / ${number(servers.length)} 台`;
  ui.serverListPreviousPage.disabled = serverFleetPageOffset <= 0;
  ui.serverListNextPage.disabled = serverFleetPageOffset + SERVER_FLEET_PAGE_SIZE >= servers.length;
}

function changeServerFleetPage(direction) {
  if (!currentSnapshot) return;
  const next = serverFleetPageOffset + direction * SERVER_FLEET_PAGE_SIZE;
  serverFleetPageOffset = Math.max(0, Math.min(next, Math.max(0, currentSnapshot.servers.length - 1)));
  serverFleetPageOffset = Math.floor(serverFleetPageOffset / SERVER_FLEET_PAGE_SIZE) * SERVER_FLEET_PAGE_SIZE;
  render(currentSnapshot);
  ui.list.scrollIntoView({behavior: 'auto', block: 'start'});
}

function renderServerNavigatorItem(server, index) {
  const state = server.connection?.state || 'offline';
  const pinned = pinnedServerIds.has(server.server_id);
  const paused = serverIsPaused(server);
  const anchor = serverCardAnchor(server.server_id);
  const position = String(index + 1).padStart(2, '0');
  const taskSummary = serverNavigatorOwnTaskSummary(server);
  const label = [server.display_name, stateLabel(state), serverNavigatorResourceSummary(server), taskSummary]
    // Offline/stale servers summarize as their state; say it once (数据已过期, not 数据已过期，数据已过期).
    // Only the summary is dropped: a server may be named like a state (e.g. 离线).
    .filter((part, i, parts) => part && !(i === 2 && part === parts[1]))
    .join('，');
  const favorite = favoriteServerIds.has(server.server_id);
  const favoriteKind = favorite ? localizedText('整台') : '';
  const favoriteKindMarkup = favoriteKind
    ? `<span class="server-navigator-favorite-kind">${escapeHtml(favoriteKind)}</span>`
    : '';
  const activeModuleTitle = server.server_id === activeServerId
    ? (lastOpenedModuleTitleByServer.get(server.server_id) || '')
    : '';
  const moduleCueMarkup = activeModuleTitle
    ? `<span class="server-navigator-module-cue"> · ${escapeHtml(activeModuleTitle)}</span>`
    : '';
  return `<div class="server-navigator-entry${paused ? ' is-paused' : ''}${pinned ? ' is-pinned' : ''}" data-server-id="${escapeHtml(server.server_id)}"><button class="server-navigator-item ${escapeHtml(state)}" type="button" data-server-id="${escapeHtml(server.server_id)}" aria-controls="${escapeHtml(anchor)}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}"><span class="server-navigator-marker"><span>${position}</span><i class="status-dot ${escapeHtml(state)}"></i></span><span class="server-navigator-copy"><strong>${escapeHtml(server.display_name)}</strong>${pinned ? `<span class="server-navigator-pin-mark" title="${escapeHtml(localizedText('已置顶'))}">${icon('pin')}</span>` : ''}${moduleCueMarkup}${favoriteKindMarkup}<span>${escapeHtml(serverNavigatorResourceSummary(server))}</span><small>${escapeHtml(taskSummary)}</small></span></button><button class="server-navigator-favorite favorite-server${favorite ? ' active' : ''}" type="button" data-server-id="${escapeHtml(server.server_id)}" aria-pressed="${favorite}" aria-label="${escapeHtml(favorite ? localizedText('取消收藏这台服务器') : localizedText('收藏这台服务器'))}" title="${escapeHtml(favorite ? localizedText('取消收藏这台服务器') : localizedText('收藏这台服务器'))}">${icon('star')}</button></div>`;
}

function ensureActiveNavigatorItemVisible(item) {
  // Scroll only the rail list — never the page — so the cyan active marker
  // stays in view when a lower server becomes current.
  // WebView2: list.scrollTop and getBoundingClientRect share one space under
  // CSS zoom (same as window.scrollBy). Do NOT divide gaps by --ui-zoom.
  const list = ui.serverNavigatorList;
  if (!list || !item?.isConnected) return;
  const entry = item.closest('.server-navigator-entry') || item;
  const listRect = list.getBoundingClientRect();
  const itemRect = entry.getBoundingClientRect();
  if (listRect.height <= 0 || itemRect.height <= 0) return;
  const pad = Math.min(24, listRect.height * 0.12);
  const topGap = itemRect.top - listRect.top;
  const bottomGap = itemRect.bottom - listRect.bottom;
  if (topGap < pad) list.scrollTop += topGap - pad;
  else if (bottomGap > -pad) list.scrollTop += bottomGap + pad;
}

function pauseServerNavigationSync(ms = 520) {
  // Sidebar jumps scroll the page; without a pause the spy snaps the rail
  // marker back to a tall previous card that still covers the old focus line.
  const until = Date.now() + Math.max(0, ms);
  if (until > serverNavigationSyncPausedUntil) serverNavigationSyncPausedUntil = until;
  if (serverNavigationFrame != null) {
    window.cancelAnimationFrame(serverNavigationFrame);
    serverNavigationFrame = null;
  }
}

function setActiveServer(serverId) {
  if (!serverId) return;
  const nextItem = serverNavigatorItems.get(serverId);
  if (activeServerId === serverId && nextItem?.getAttribute('aria-current') === 'location') {
    ensureActiveNavigatorItemVisible(nextItem);
    return;
  }
  if (activeServerId && activeServerId !== serverId) {
    captureServerLeavePosition(activeServerId);
  }
  const previousItem = serverNavigatorItems.get(activeServerId);
  if (previousItem) {
    previousItem.classList.remove('active');
    previousItem.removeAttribute('aria-current');
  }
  activeServerId = serverId;
  if (nextItem) {
    nextItem.classList.add('active');
    nextItem.setAttribute('aria-current', 'location');
    ensureActiveNavigatorItemVisible(nextItem);
  }
  updateServerNavigatorPosition();
  updateLocationStrip();
}

function visibleServerNavigatorIds() {
  return serverNavigatorVisibleIds;
}

function updateServerNavigatorPosition() {
  const position = serverNavigatorPositions.get(activeServerId);
  if (!serverNavigatorVisibleIds.length) {
    ui.serverNavigatorPosition.textContent = '0 / 0';
    ui.serverNavigatorPosition.setAttribute('aria-label', '当前筛选没有匹配的服务器');
  } else if (position) {
    ui.serverNavigatorPosition.textContent = `${position} / ${serverNavigatorVisibleIds.length}`;
    ui.serverNavigatorPosition.setAttribute('aria-label', `当前为筛选结果第 ${position} 台，共 ${serverNavigatorVisibleIds.length} 台`);
  } else {
    ui.serverNavigatorPosition.textContent = `未显示 · ${serverNavigatorVisibleIds.length}`;
    ui.serverNavigatorPosition.setAttribute('aria-label', `当前服务器不在筛选结果中，筛选结果共 ${serverNavigatorVisibleIds.length} 台`);
  }
  const disabled = serverNavigatorVisibleIds.length < 2;
  ui.previousServer.disabled = disabled;
  ui.nextServer.disabled = disabled;
}

function syncActiveServerFromScroll() {
  serverNavigationFrame = null;
  if (ui.serverNavigator.hidden) return;
  if (!serverNavigationCards.length) return;
  if (Date.now() < serverNavigationSyncPausedUntil) return;
  if (isSidebarJumpActive()) {
    setActiveServer(sidebarJumpServerId);
    return;
  }

  // Prefer the server whose sticky head is pinned under the titlebar — that is
  // the card the user is actually reading while a tall prior card scrolls by.
  if (lastStuckServerId && serverNavigationCardsById.has(lastStuckServerId)) {
    setActiveServer(lastStuckServerId);
    return;
  }

  // IntersectionObserver focus-band hit (in-flow sentinel) when nothing stuck yet.
  // Walk top→bottom but keep the FIRST intersecting card near the focus band,
  // not the last DOM id (bottom/H100 always won when several probes overlapped).
  if (serverNavSpyIntersecting.size) {
    let chosen = '';
    for (const card of serverNavigationCards) {
      const id = card.dataset.serverId;
      if (id && serverNavSpyIntersecting.has(id)) {
        chosen = id;
        break;
      }
    }
    if (chosen) {
      setActiveServer(chosen);
      return;
    }
  }

  const { focusLine } = navigationFocusMetrics();
  // Match scrollServerIntoVisualCenter. Spy the flow-position sentinel (not the
  // sticky .server-head box) in window.scrollBy/GBR space so UI zoom cannot
  // undershoot a jump and leave .server-navigator-item.active on the top server.
  let low = 0;
  let high = serverNavigationCards.length - 1;
  let activeIndex = 0;
  while (low <= high) {
    const middle = (low + high) >> 1;
    const card = serverNavigationCards[middle];
    const probe = serverScrollProbe(card);
    if (viewportTopLayoutPx(probe) <= focusLine) {
      activeIndex = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  const nextId = serverNavigationCards[activeIndex]?.dataset?.serverId;
  if (nextId) setActiveServer(nextId);
}

function scheduleServerNavigationSync() {
  if (ui.serverNavigator.hidden) return;
  if (Date.now() < serverNavigationSyncPausedUntil) return;
  if (serverNavigationFrame != null) return;
  serverNavigationFrame = window.requestAnimationFrame(syncActiveServerFromScroll);
}

function rebuildServerNavSpyObserver() {
  if (serverNavSpyObserver) {
    serverNavSpyObserver.disconnect();
    serverNavSpyObserver = null;
  }
  serverNavSpyIntersecting.clear();
  if (typeof IntersectionObserver !== 'function') return;
  if (ui.serverNavigator?.hidden || !serverNavigationCards.length) return;

  const { titlebar, viewportHeight, focusLine } = navigationFocusMetrics();
  const topCut = Math.max(0, Math.round(focusLine));
  const bottomCut = Math.max(0, Math.round(viewportHeight - focusLine - 2));
  serverNavSpyObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const card = entry.target.closest?.('.server-card');
      const id = card?.dataset?.serverId;
      if (!id) continue;
      if (entry.isIntersecting) serverNavSpyIntersecting.add(id);
      else serverNavSpyIntersecting.delete(id);
    }
    scheduleServerNavigationSync();
  }, {
    root: null,
    // Collapse the root to a thin band at the reading focus line.
    rootMargin: `-${topCut}px 0px -${bottomCut}px 0px`,
    threshold: 0,
  });
  for (const card of serverNavigationCards) {
    const probe = serverScrollProbe(card);
    if (probe) serverNavSpyObserver.observe(probe);
  }
  // titlebar captured so rootMargin stays coherent if callers rebuild after zoom.
  void titlebar;
}

function renderServerNavigator(servers) {
  if (serverNavigatorSearchFrame != null) {
    window.cancelAnimationFrame(serverNavigatorSearchFrame);
    serverNavigatorSearchFrame = null;
  }
  const watches = currentProfile?.task_completion_watches || [];
  const watchMode = serverNavigatorFilter === 'watches';
  const visible = servers.length > 1 || watches.length > 0;
  ui.serverNavigator.hidden = !visible;
  ui.serverNavigator.classList.toggle('watch-mode', watchMode);
  if (!visible) {
    if (lastNavigatorRenderSignature !== 'hidden') ui.serverNavigatorList.replaceChildren();
    lastNavigatorRenderSignature = 'hidden';
    ui.serverNavigatorCount.textContent = '';
    ui.serverNavigatorEmpty.hidden = true;
    ui.serverNavigatorPosition.textContent = '--';
    ui.previousServer.disabled = true;
    ui.nextServer.disabled = true;
    serverNavigatorVisibleIds = [];
    serverNavigatorItems = new Map();
    serverNavigatorPositions = new Map();
    activeServerId = servers[0]?.server_id || '';
    return;
  }
  if (watchMode) {
    ui.serverNavigatorCount.textContent = `${number(watches.length)} ${localizedText('项')}`;
    const navigatorHtml = renderNavigatorTaskWatches();
    const navigatorSignature = JSON.stringify([serverNavigatorFilter, taskWatchesExpanded, navigatorHtml]);
    if (lastNavigatorRenderSignature !== navigatorSignature) {
      ui.serverNavigatorList.innerHTML = navigatorHtml;
      lastNavigatorRenderSignature = navigatorSignature;
      uiRenderMetrics.navigatorBuilds += 1;
    }
    const details = ui.serverNavigatorList.querySelector('.navigator-task-watches');
    if (details) details.ontoggle = () => { taskWatchesExpanded = details.open; };
    serverNavigatorVisibleIds = [];
    serverNavigatorItems = new Map();
    serverNavigatorPositions = new Map();
    ui.serverNavigatorEmpty.hidden = true;
    ui.serverNavigatorPosition.textContent = '--';
    ui.previousServer.disabled = true;
    ui.nextServer.disabled = true;
    ui.serverNavigator.querySelectorAll('[data-server-navigator-filter]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.serverNavigatorFilter === serverNavigatorFilter));
    });
    return;
  }
  const allMatches = filteredServerEntries(servers);
  const matches = visibleServerEntries(allMatches);
  ui.serverNavigatorCount.textContent = allMatches.length === servers.length
    ? `${number(servers.length)} 台`
    : `${number(allMatches.length)} 匹配`;
  const navigatorHtml = matches.map(item => renderServerNavigatorItem(item.server, item.index)).join('');
  const navigatorSignature = JSON.stringify([
    serverNavigatorFilter,
    serverNavigatorQuery,
    serverNavigatorSide,
    navigatorHtml,
  ]);
  if (lastNavigatorRenderSignature !== navigatorSignature) {
    const priorScrollTop = ui.serverNavigatorList.scrollTop;
    ui.serverNavigatorList.innerHTML = navigatorHtml;
    ui.serverNavigatorList.scrollTop = priorScrollTop;
    lastNavigatorRenderSignature = navigatorSignature;
    uiRenderMetrics.navigatorBuilds += 1;
  }
  serverNavigatorVisibleIds = allMatches.map(item => item.server.server_id);
  serverNavigatorItems = new Map([...ui.serverNavigatorList.querySelectorAll('.server-navigator-item')].map(item => [item.dataset.serverId, item]));
  serverNavigatorPositions = new Map(serverNavigatorVisibleIds.map((serverId, index) => [serverId, index + 1]));
  ui.serverNavigatorEmpty.hidden = allMatches.length > 0;
  if (serverNavigatorFilter === 'favorites' && allMatches.length === 0) {
    ui.serverNavigatorEmpty.hidden = false;
    const hasAnyFavorite = favoriteServerIds.size > 0 || favoriteGpuServerIds.size > 0;
    ui.serverNavigatorEmpty.textContent = hasAnyFavorite
      ? localizedText('没有匹配的服务器')
      : localizedText('暂无收藏');
  } else if (allMatches.length === 0) {
    ui.serverNavigatorEmpty.textContent = localizedText('没有匹配的服务器');
  }
  ui.serverNavigator.querySelectorAll('[data-server-navigator-filter]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.serverNavigatorFilter === serverNavigatorFilter));
  });
  if (!servers.some(server => server.server_id === activeServerId)) activeServerId = servers[0].server_id;
  setActiveServer(activeServerId);
  updateServerNavigatorPosition();
  scheduleServerNavigationSync();
}

function scheduleServerNavigatorSearchRender() {
  if (serverNavigatorSearchFrame != null) return;
  serverNavigatorSearchFrame = window.requestAnimationFrame(() => {
    serverNavigatorSearchFrame = null;
    if (currentSnapshot) renderServerNavigator(currentSnapshot.servers);
  });
}

function navigateToServer(serverId) {
  serverId = String(serverId || '').trim();
  if (!serverId) return;
  const serverIndex = currentSnapshot?.servers?.findIndex(item => item.server_id === serverId) ?? -1;
  if (serverIndex >= 0 && currentSnapshot.servers.length > LARGE_SERVER_FLEET_THRESHOLD) {
    const targetOffset = Math.floor(serverIndex / SERVER_FLEET_PAGE_SIZE) * SERVER_FLEET_PAGE_SIZE;
    if (targetOffset !== serverFleetPageOffset) {
      serverFleetPageOffset = targetOffset;
      render(currentSnapshot);
    }
  }
  // Bump cancels stale expand-follow passes. Jump centering uses sidebarJumpGeneration
  // so a concurrent refresh()/pointerdown generation bump cannot abort it.
  bumpViewportScrollGeneration();
  const card = serverCardById(serverId);
  if (!card) return;
  // Hold the click target across live ACP/SSH card reconciles AND status polls:
  // refresh() used to bump viewportScrollGeneration (cancelling rAF centering)
  // then skip render when revision was unchanged — viewport stayed on the
  // pre-click bottom/H100 card. Tokenized finish survives that bump.
  sidebarJumpGeneration += 1;
  const jumpGeneration = sidebarJumpGeneration;
  sidebarJumpServerId = serverId;
  sidebarJumpUntil = Date.now() + 2800;
  lastStuckServerId = '';
  pauseServerNavigationSync(2800);
  setActiveServer(serverId);
  restoreServerLeavePosition(serverId);
  // Sidebar clicks must land near visual center. Leave-restore / under-titlebar
  // alone often only nudges a little while the card stays at the top edge.
  const finishSidebarJump = () => {
    if (jumpGeneration !== sidebarJumpGeneration) return;
    if (sidebarJumpServerId !== serverId) return;
    scrollServerIntoVisualCenter(serverId);
    if (serverCardOutsideViewport(serverId)) {
      scrollServerIntoVisualCenter(serverId);
    }
    // If zoom/layout left the probe below the focus line, the scroll-spy would
    // hand the rail marker back to a tall prior card — nudge once more.
    const targetCard = serverCardById(serverId);
    const { focusLine } = navigationFocusMetrics();
    if (targetCard && viewportTopLayoutPx(serverScrollProbe(targetCard)) > focusLine + 48) {
      scrollServerIntoVisualCenter(serverId);
    }
    // Re-assert after the page settles so a tall previous card cannot steal the
    // rail marker once the scroll-spy pause ends.
    setActiveServer(serverId);
    lastStuckServerId = '';
    pauseServerNavigationSync(1600);
    sidebarJumpUntil = Math.max(sidebarJumpUntil, Date.now() + 1600);
  };
  finishSidebarJump();
  // Leave-restore schedules its own rAF; run after it so centering wins the race.
  requestAnimationFrame(finishSidebarJump);
  requestAnimationFrame(() => requestAnimationFrame(finishSidebarJump));
  window.setTimeout(finishSidebarJump, 120);
  window.setTimeout(finishSidebarJump, 320);
  window.setTimeout(finishSidebarJump, 700);
  window.setTimeout(finishSidebarJump, 1400);
  const server = currentSnapshot?.servers?.find(item => item.server_id === serverId);
  ui.serverNavigatorStatus.textContent = server
    ? `已定位到服务器 ${server.display_name}`
    : '已定位到所选服务器';
}

function navigateRelativeServer(offset) {
  const visibleIds = visibleServerNavigatorIds();
  if (visibleIds.length < 2) return;
  const currentIndex = visibleIds.indexOf(activeServerId);
  const targetIndex = currentIndex < 0
    ? (offset > 0 ? 0 : visibleIds.length - 1)
    : (currentIndex + offset + visibleIds.length) % visibleIds.length;
  navigateToServer(visibleIds[targetIndex]);
}

function renderAcpPlatform(server) {
  const platform = server.platform || {};
  const jobs = Array.isArray(server.jobs) ? server.jobs : [];
  const metaBits = [platform.workspace, platform.cluster, platform.zone].filter(Boolean);
  const showGpus = jobs.some(job => job.requested_gpus != null || job.gpu_count != null);

  const buckets = {running: [], pending: [], done: []};
  const countBy = {running: 0, pending: 0, completed: 0, failed: 0, other: 0};
  for (const job of jobs) {
    const cls = taskStateClass(job.state || 'UNKNOWN');
    if (cls === 'running') {
      buckets.running.push(job);
      countBy.running += 1;
    } else if (cls === 'pending' || cls === 'warning') {
      buckets.pending.push(job);
      countBy.pending += 1;
    } else if (cls === 'completed') {
      buckets.done.push(job);
      countBy.completed += 1;
    } else if (cls === 'failed' || cls === 'cancelled') {
      buckets.done.push(job);
      countBy.failed += 1;
    } else {
      buckets.done.push(job);
      countBy.other += 1;
    }
  }

  const summaryBits = [];
  if (countBy.running) summaryBits.push(`<span class="task-badge running"><span>运行</span><strong>${number(countBy.running)}</strong></span>`);
  if (countBy.pending) summaryBits.push(`<span class="task-badge pending"><span>排队</span><strong>${number(countBy.pending)}</strong></span>`);
  if (countBy.completed) summaryBits.push(`<span class="task-badge completed"><span>完成</span><strong>${number(countBy.completed)}</strong></span>`);
  if (countBy.failed) summaryBits.push(`<span class="task-badge failed"><span>异常</span><strong>${number(countBy.failed)}</strong></span>`);
  if (countBy.other) summaryBits.push(`<span class="task-badge neutral"><span>其他</span><strong>${number(countBy.other)}</strong></span>`);
  const summary = summaryBits.length
    ? summaryBits.join('')
    : '<span class="task-summary-empty">暂无任务</span>';

  const renderJobCard = (job) => {
    const rawName = String(job.name || '').trim();
    const id = String(job.job_id || '').trim();
    const state = job.state || 'UNKNOWN';
    const cls = taskStateClass(state);
    const titleSource = rawName || id || '未命名任务';
    let title = titleSource;
    // Keep a trailing YYYYMMDD run off the label when present, but do not hard-cap
    // length — the row grid gives the name the middle space toward the state badge;
    // CSS ellipsis handles overflow inside that column.
    const stamp = titleSource.search(/-\d{8}[-_]/);
    if (stamp > 8) title = titleSource.slice(0, stamp);
    const idShow = (id && id !== title)
      ? (id.length > 28 ? `${id.slice(0, 12)}…${id.slice(-8)}` : id)
      : '';
    const gpuValue = job.requested_gpus != null ? job.requested_gpus
      : (job.gpu_count != null ? job.gpu_count : null);
    const metaParts = [];
    if (idShow) metaParts.push(`<span class="acp-job-id" title="${escapeHtml(id)}">${escapeHtml(idShow)}</span>`);
    if (showGpus && gpuValue != null) {
      metaParts.push(`<span class="acp-job-gpus"><span>GPU</span> × ${number(gpuValue)}</span>`);
    } else if (showGpus) {
      metaParts.push(`<span class="acp-job-gpus"><span>GPU</span> —</span>`);
    }
    const meta = metaParts.length
      ? `<div class="acp-job-meta">${metaParts.join('<span class="acp-job-meta-sep" aria-hidden="true">·</span>')}</div>`
      : '';
    const reason = job.reason
      ? `<div class="acp-job-reason">${escapeHtml(job.reason)}</div>`
      : '';
    return `<article class="acp-job-card is-${escapeHtml(cls)}" role="listitem">
      <div class="acp-job-main">
        <div class="acp-job-name" title="${escapeHtml(titleSource)}">${escapeHtml(title)}</div>
        ${meta}${reason}
      </div>
      <div class="acp-job-state">
        <span class="task-badge acp-state ${escapeHtml(cls)}"><strong>${escapeHtml(taskStateLabel(state))}</strong></span>
      </div>
    </article>`;
  };

  const serverId = server.server_id || '';
  const renderPeriod = (title, list, groupKey, defaultOpen) => {
    if (!list.length) return '';
    const cards = list.map(renderJobCard).join('');
    const openAttr = taskGroupOpen(serverId, 'acp-jobs', groupKey, defaultOpen);
    return `<details class="task-group acp-period" data-task-group="${escapeHtml(groupKey)}" data-task-module="acp-jobs" data-server-id="${escapeHtml(serverId)}"${openAttr}>
      <summary>
        <span class="task-owner-heading acp-period-heading"><h5>${escapeHtml(title)}</h5></span>
        <span class="task-group-meta">${number(list.length)} 条 ${icon('chevron', 'task-group-chevron')}</span>
      </summary>
      <div class="acp-job-stack" role="list">${cards}</div>
    </details>`;
  };

  // Keep active work visible; collapse finished jobs by default so ~60 rows stay compact.
  const periods = [
    renderPeriod('运行中', buckets.running, 'acp-running', true),
    renderPeriod('排队', buckets.pending, 'acp-pending', true),
    renderPeriod('已结束', buckets.done, 'acp-done', false),
  ].join('');

  const empty = '<div class="module-empty acp-job-empty">暂无云任务</div>';

  const place = metaBits.length ? escapeHtml(metaBits.join(' · ')) : 'SenseCore / SLAI';
  return `<details class="cluster-module acp-module" data-module="acp-jobs" data-server-id="${escapeHtml(server.server_id || '')}"${moduleOpen(server.server_id, 'acp-jobs', true)} aria-label="云任务">
    <summary>
      <span class="cluster-heading">
        <h4>云任务</h4>
        <small>${place}</small>
      </span>
      <span class="task-summary">${summary}<span class="acp-platform-tag">只读</span></span>
      <span class="details-chevron">${icon('chevron')}</span>
    </summary>
    <div class="cluster-content">
      ${periods || empty}
      <details class="module-context" data-context-note="acp-scope">
        <summary>说明</summary>
        <p>只读查看云平台任务列表，不提供 SSH、目录浏览或实时显存。名称过长时会自动缩短，完整标识可在悬停时查看。</p>
      </details>
    </div>
  </details>`;
}


function renderServer(server, index = 0) {
  const state = server.connection.state;
  const hasData = Boolean(server.view_kind);
    const freshness = state === 'online'
    ? '刚刚更新'
    : state === 'connecting'
      ? '正在首次读取…'
      : `最后成功：${formatTime(server.connection.last_success_at)}`;
  const metadata = server.backend === 'sensecore_acp'
    ? freshness
    : `${backendLabel(server.backend)} · ${freshness}`;
  const data = hasData ? (server.backend === 'sensecore_acp' ? renderAcpPlatform(server) : server.view_kind === 'live-memory' ? renderLiveTable(server) : renderSchedulerTable(server)) : '';
  const body = state === 'online'
    ? data
    : state === 'connecting'
      ? `${renderConfiguring(server)}${hasData ? `<div class="stale-data">${data}</div>` : ''}`
      : `${renderError(server)}${hasData ? `<div class="stale-data">${data}</div>` : ''}`;
  const position = String(index + 1).padStart(2, '0');
  return `<article id="${escapeHtml(serverCardAnchor(server.server_id))}" class="server-card${serverIsPaused(server) ? ' is-paused' : ''}${server.backend === 'sensecore_acp' ? ' is-acp' : ''} ${escapeHtml(state)}" data-server-id="${escapeHtml(server.server_id)}"><aside class="server-rail" aria-hidden="true"><span>${position}</span>${serverGlyph(server.backend)}</aside><div class="server-surface"><div class="server-head-sentinel" aria-hidden="true"></div><header class="server-head"><div class="server-identity"><h3 class="server-name">${escapeHtml(server.display_name)}</h3><div class="server-meta">${escapeHtml(metadata)}</div></div>${renderAccountOverview(server)}<div class="server-head-controls"><span class="server-status"><i class="status-dot ${escapeHtml(state)}"></i><span class="server-status-label">${escapeHtml(stateLabel(state))}</span></span>${renderServerQuickActions(server)}</div><div class="server-location-strip" aria-live="polite"><span class="server-location-text"></span><button type="button" class="button compact-button server-location-home" data-server-id="${escapeHtml(server.server_id)}">回到本机</button></div></header>${body}${renderDirectoryModule(server)}</div></article>`;
}

function serverCardRenderSignature(server, index) {
  const connection = server.connection || {};
  const error = connection.error || {};
  const offlineTimestamp = connection.state === 'online' ? '' : connection.last_success_at;
  return JSON.stringify([
    server.server_id,
    index,
    server.display_name,
    server.backend,
    server.view_kind,
    connection.state,
    connection.data_origin,
    connection.data_revision,
    offlineTimestamp,
    connection.retry_at,
    error.code,
    error.message,
    server.slurm_capabilities?.node_allocation_detail,
    server.slurm_capabilities?.node_allocation_exit_code,
    server.slurm_capabilities?.task_gpu_request_detail,
    server.slurm_capabilities?.queue_scope,
    server.slurm_capabilities?.queue_scope_limited,
    server.slurm_capabilities?.inventory_mode,
    favoriteServerIds.has(server.server_id),
    [...favoriteGpuKeys].filter(key => key.startsWith(`${server.server_id}:`)).sort().join('|'),
    Boolean(favoriteGpuOnlyViewByServer.get(server.server_id)),
    serverIsEnabled(server.server_id),
    taskCompletionWatchRenderSignature(server.server_id),
  ]);
}

function taskCompletionWatchRenderSignature(serverId) {
  return (currentProfile?.task_completion_watches || [])
    .filter(watch => watch.server_id === serverId)
    .map(watch => watch.task_key)
    .sort()
    .join('\u001f');
}

function serverCardElement(server, index) {
  const template = document.createElement('template');
  template.innerHTML = renderServer(server, index).trim();
  uiRenderMetrics.serverCardCreates += 1;
  const card = template.content.firstElementChild;
  // Card rebuild from live reconcile inserts <details open> which fires toggle in
  // Chromium/WebView2. Mark bulk so expand-follow does not yank the viewport.
  markProgrammaticOpenDetails(card);
  return card;
}

function reconcileServerCards(entries) {
  const preservedScrollY = window.scrollY;
  const visibleCards = [...ui.list.querySelectorAll(':scope > .server-card')];
  const anchorCard = visibleCards.find(card => {
    const rect = card.getBoundingClientRect();
    return rect.top <= (cachedTitlebarHeightPx || 62) && rect.bottom > (cachedTitlebarHeightPx || 62);
  }) || visibleCards.find(card => card.getBoundingClientRect().bottom > 0);
  const anchorId = anchorCard?.dataset.serverId;
  const anchorTop = anchorCard?.getBoundingClientRect().top;
  let mutated = false;
  const jumpTarget = isSidebarJumpActive() ? sidebarJumpServerId : '';
  // During an explicit sidebar jump, keep the navigate generation alive so its
  // centering rAFs are not cancelled, and do not snap back to the old anchor.
  const restoreGeneration = jumpTarget ? viewportScrollGeneration : bumpViewportScrollGeneration();
  suppressExpandFollowScroll += 1;
  try {
    const existing = new Map(
      [...ui.list.querySelectorAll(':scope > .server-card')].map(card => [card.dataset.serverId, card]),
    );
    const desiredIds = new Set(entries.map(item => item.server.server_id));
    entries.forEach((item, position) => {
      const serverId = item.server.server_id;
      const signature = serverCardRenderSignature(item.server, item.index);
      let card = existing.get(serverId);
      if (!card || renderedServerCardSignatures.get(serverId) !== signature) {
        mutated = true;
        const replacement = serverCardElement(item.server, item.index);
        if (card) {
          // Keep the sticky geometry while live data replaces the card.
          replacement.querySelector('.server-head')?.classList.toggle('is-stuck',
            Boolean(card.querySelector('.server-head.is-stuck')));
          replacement.querySelector('.server-location-strip')?.classList.toggle('is-visible',
            Boolean(card.querySelector('.server-location-strip.is-visible')));
          if (expandedServerHeadHeight.has(card)) {
            expandedServerHeadHeight.set(replacement, expandedServerHeadHeight.get(card));
            const spacer = card.querySelector('.server-head-spacer');
            if (spacer) replacement.querySelector('.server-head')?.after(spacer.cloneNode());
          }
          card.replaceWith(replacement);
        }
        card = replacement;
        existing.set(serverId, card);
        renderedServerCardSignatures.set(serverId, signature);
      }
      const positionNode = ui.list.children[position];
      if (positionNode !== card) { mutated = true; ui.list.insertBefore(card, positionNode || null); }
    });
    [...ui.list.children].forEach(child => {
      const serverId = child.dataset?.serverId;
      if (!serverId || !desiredIds.has(serverId)) { mutated = true; child.remove(); }
    });
    [...renderedServerCardSignatures.keys()].forEach(serverId => {
      if (!desiredIds.has(serverId)) renderedServerCardSignatures.delete(serverId);
    });
  } finally {
    suppressExpandFollowScroll = Math.max(0, suppressExpandFollowScroll - 1);
  }
  const restoreScroll = () => {
    const liveJump = isSidebarJumpActive() ? sidebarJumpServerId : jumpTarget;
    if (liveJump) {
      // Re-assert the clicked server after DOM churn instead of the pre-jump anchor.
      scrollServerIntoVisualCenter(liveJump);
      if (serverCardOutsideViewport(liveJump)) scrollServerIntoVisualCenter(liveJump);
      setActiveServer(liveJump);
      lastStuckServerId = '';
      pauseServerNavigationSync(1200);
      sidebarJumpUntil = Math.max(sidebarJumpUntil, Date.now() + 1200);
      return;
    }
    // Drop restore if a newer user navigate/expand claimed the viewport.
    if (!mutated || restoreGeneration !== viewportScrollGeneration) return;
    // Never snap back to a pre-click bottom/H100 anchor while sync is paused
    // for a just-finished jump (sidebarJumpUntil may have expired mid-rAF).
    if (Date.now() < serverNavigationSyncPausedUntil && activeServerId && anchorId && anchorId !== activeServerId) {
      scrollServerIntoVisualCenter(activeServerId);
      return;
    }
    const anchor = anchorId ? serverCardById(anchorId) : null;
    const top = anchor && Number.isFinite(anchorTop)
      ? window.scrollY + anchor.getBoundingClientRect().top - anchorTop
      : preservedScrollY;
    if (Math.abs(window.scrollY - top) > 0.5) {
      window.scrollTo({top: Math.max(0, top), left: 0, behavior: 'auto'});
    }
  };
  restoreScroll();
  afterExpandLayout(restoreScroll, restoreGeneration);
  return mutated;
}

function snapshotRevision(snapshot) {
  const value = Number(snapshot?.monitoring?.revision ?? snapshot?.summary?.revision);
  return Number.isFinite(value) ? value : null;
}

function snapshotDataUpdatedAt(snapshot) {
  return snapshot.monitoring?.data_updated_at || snapshot.summary?.data_updated_at || snapshot.fetched_at;
}

function syncUnchangedSnapshotStatus(snapshot) {
  currentSnapshot = snapshot;
  lastRenderedRevision = snapshotRevision(snapshot);
  renderTaskAlertIndicator(snapshot);
  const paused = snapshot.monitoring?.paused ?? snapshot.profile?.monitoring?.paused ?? currentProfile?.monitoring_paused;
  const inFlight = Boolean(snapshot.monitoring?.in_flight);
  updateMonitoringControls(paused);
  if (!paused) {
    setRefreshClock(
      inFlight
        ? '后台读取中…界面仍可操作'
        : `状态更新于 ${new Date(snapshotDataUpdatedAt(snapshot)).toLocaleTimeString(activeLocale())} · 每 ${snapshot.profile.refresh_seconds} 秒`,
      inFlight,
    );
  }
}

function render(snapshot) {
  if (ui.dialog?.open) {
    // Keep clocks/alerts current, but defer card reconcile and sticky chrome so
    // left-nav pane switches and language preview stay on the UI thread.
    // Do not advance lastRenderedRevision here: unchanged-revision polls must
    // still refresh the deferred buffer when a later in-flight snapshot lands,
    // and closing Settings must be able to tell a full paint has not happened yet.
    deferredSnapshotWhileSettings = snapshot;
    uiRenderMetrics.deferredWhileSettings += 1;
    currentSnapshot = snapshot;
    renderTaskAlertIndicator(snapshot);
    const paused = snapshot.monitoring?.paused ?? snapshot.profile?.monitoring?.paused ?? currentProfile?.monitoring_paused;
    const inFlight = Boolean(snapshot.monitoring?.in_flight);
    updateMonitoringControls(paused);
    if (!paused) {
      setRefreshClock(
        inFlight
          ? '后台读取中…界面仍可操作'
          : `状态更新于 ${new Date(snapshotDataUpdatedAt(snapshot)).toLocaleTimeString(activeLocale())} · 每 ${snapshot.profile.refresh_seconds} 秒`,
        inFlight,
      );
    }
    return;
  }
  deferredSnapshotWhileSettings = null;
  uiRenderMetrics.fullRenders += 1;
  if (snapshot.profile_update) acceptProfile(snapshot.profile_update);
  currentSnapshot = snapshot;
  lastRenderedRevision = snapshotRevision(snapshot);
  renderTaskAlertIndicator(snapshot);
  snapshot.servers.forEach(server => {
    const page = clusterNodePages.get(server.server_id);
    const dataRevision = server.connection?.data_revision ?? null;
    if (page?.revision != null && dataRevision != null && page.revision !== dataRevision) {
      clusterNodePages.delete(server.server_id);
      clusterNodeRequestGenerations.set(
        server.server_id,
        (clusterNodeRequestGenerations.get(server.server_id) || 0) + 1,
      );
    }
  });
  const summary = snapshot.summary;
  const hasServers = snapshot.servers.length > 0;
  ui.firstRunHome.hidden = hasServers;
  ui.dashboardContent.hidden = !hasServers;
  ui.refresh.hidden = !hasServers;
  ui.refreshClock.hidden = !hasServers;
  const summarySignature = JSON.stringify([
    summary.free_vram_gib,
    summary.total_vram_gib,
    summary.online_servers,
    summary.total_servers,
    summary.total_gpus,
  ]);
  if (lastSummaryRenderSignature !== summarySignature) {
    ui.summary.innerHTML = renderSummary(summary);
    lastSummaryRenderSignature = summarySignature;
  }
  renderFavoritesSummaryStrip(snapshot);
  ui.serverListMeta.textContent = summary.total_servers
    ? `${summary.online_servers}/${summary.total_servers} 台监控就绪 · ${number(summary.total_gpus)} 张 GPU`
    : '等待配置';
  const disabledCount = snapshot.servers.filter(server => server.connection?.state === 'disabled').length;
  const monitoredCount = Math.max(0, summary.total_servers - disabledCount);
  const unavailable = Math.max(0, monitoredCount - summary.online_servers);
  const inFlight = Boolean(snapshot.monitoring?.in_flight);
  const startupNotice = (Array.isArray(snapshot.notices) ? snapshot.notices : []).find(notice => (
    ['error', 'warning'].includes(String(notice?.severity || '').toLowerCase())
    && String(notice?.message || '').trim()
  ));
  if (startupNotice) {
    ui.notice.hidden = false;
    ui.notice.innerHTML = `<div><div class="notice-title">${escapeHtml(String(startupNotice.message).trim())}</div></div><button class="button dismiss-notice" type="button" data-notice-code="${escapeHtml(String(startupNotice.code || ''))}">关闭</button>`;
  } else if (unavailable > 0 && monitoredCount > 0 && !inFlight) {
    ui.notice.hidden = false;
    ui.notice.innerHTML = `<div><div class="notice-title">${unavailable === summary.total_servers ? '所有服务器尚未监控就绪' : `${unavailable} 台服务器尚未监控就绪`}</div><div class="notice-copy">每台卡片会区分网络、认证、配置和资源读取错误；上次读取的数据不会计入当前可用容量。</div></div><button class="button retry-all" type="button">全部重新验证</button>`;
  } else {
    ui.notice.hidden = true;
    ui.notice.replaceChildren();
  }
  pruneServerScopedUiState(snapshot.servers);
  let cardsMutated = !snapshot.servers.length;
  if (!snapshot.servers.length) {
    ui.list.replaceChildren();
    renderedServerCardSignatures.clear();
  } else {
    const displayServers = orderedServersForDisplay(snapshot.servers);
    const entries = mainServerEntries(displayServers);
    cardsMutated = Boolean(reconcileServerCards(entries));
    if (entries.length && !entries.some(item => item.server.server_id === activeServerId)) activeServerId = entries[0].server.server_id;
  }
  const displayServersForNav = orderedServersForDisplay(snapshot.servers);
  updateServerFleetPager(displayServersForNav);
  serverNavigationCards = [...ui.list.querySelectorAll('.server-card')];
  serverNavigationCardsById = new Map(serverNavigationCards.map(card => [card.dataset.serverId, card]));
  renderServerNavigator(displayServersForNav);
  const paused = snapshot.monitoring?.paused ?? snapshot.profile?.monitoring?.paused ?? currentProfile?.monitoring_paused;
  updateMonitoringControls(paused);
  if (!paused) {
    setRefreshClock(
      inFlight
        ? '后台读取中…界面仍可操作'
        : `状态更新于 ${new Date(snapshotDataUpdatedAt(snapshot)).toLocaleTimeString(activeLocale())} · 每 ${snapshot.profile.refresh_seconds} 秒`,
      inFlight,
    );
  }
  applyDashboardDisclosureMode();
  scheduleDirectoryFreshnessValidation();
  // in_flight-only revision bumps often leave card DOM unchanged — skip forced
  // sticky remeasure/observer churn so the UI stays smooth during refresh.
  if (cardsMutated) {
    syncStickyLayoutOffsets();
    observeStickyLayoutTargets();
    updateStuckChrome();
  }
  if (Array.isArray(snapshot.pending_alias_choices)) {
    syncPendingAliasChoices(snapshot);
  } else if (currentProfile) {
    syncPendingAliasChoices(currentProfile);
  }
  if (pendingAliasChoices.length && !aliasChoiceDeferredThisSession) {
    const signature = pendingAliasChoices.map(item => item.id).join('|');
    if (signature !== aliasChoicePromptedSignature) {
      if (openAliasChoiceDialog()) aliasChoicePromptedSignature = signature;
    }
  }
}


const ALIAS_CHOICE_REASON_TEXT = {
  same_host_line: '这些 SSH 别名写在同一条 Host 设置中',
  same_destination: '这些 SSH 别名的连接设置相同',
  same_gpu_uuids: '这些服务器读取到的 GPU 完全一致',
};

const ALIAS_CHOICE_REASON_FRAGMENT = {
  same_host_line: '部分别名写在同一条 Host 设置中',
  same_destination: '部分别名的连接设置相同',
  same_gpu_uuids: '部分读取到的 GPU 完全一致',
};

function normalizeAliasChoiceRoutes(choice) {
  if (Array.isArray(choice?.routes) && choice.routes.length) {
    return choice.routes.filter(route => route && route.primary_alias);
  }
  const summaries = choice?.summaries && typeof choice.summaries === 'object' ? choice.summaries : {};
  return (Array.isArray(choice?.aliases) ? choice.aliases : []).map(alias => ({
    primary_alias: alias,
    aliases: [alias],
    summary: summaries[alias] || alias,
  }));
}

function normalizeAliasChoices(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter(item => {
    if (!item?.id) return false;
    const routes = normalizeAliasChoiceRoutes(item);
    return routes.length >= 2;
  });
}

function syncPendingAliasChoices(source) {
  pendingAliasChoices = normalizeAliasChoices(source?.pending_alias_choices);
}

function aliasChoiceReasonText(choice) {
  const reasons = Array.isArray(choice.reasons) && choice.reasons.length
    ? choice.reasons
    : (choice.reason ? [choice.reason] : []);
  if (reasons.length <= 1) {
    return ALIAS_CHOICE_REASON_TEXT[reasons[0]] || '这些 SSH 别名可能指向同一台服务器';
  }
  const parts = reasons
    .map(reason => ALIAS_CHOICE_REASON_FRAGMENT[reason])
    .filter(Boolean);
  if (!parts.length) return '这些 SSH 别名可能指向同一台服务器';
  if ((window.VRAMRadarI18n?.language || 'zh-CN') === 'en') {
    return `${localizedText('这些 SSH 别名可能指向同一台服务器')}: ${parts.map(part => localizedText(part)).join(', ')}.`;
  }
  return `这些 SSH 别名可能指向同一台服务器：${parts.join('，')}。`;
}

function renderAliasChoiceOptions(choice, name) {
  const routes = normalizeAliasChoiceRoutes(choice);
  const defaultAlias = String(choice.default_alias || routes[0]?.primary_alias || '');
  const options = routes.map(route => {
    const primary = String(route.primary_alias || '');
    const aliases = Array.isArray(route.aliases) ? route.aliases.map(String) : [primary];
    const extras = aliases.filter(alias => alias.toLowerCase() !== primary.toLowerCase());
    const summary = String(route.summary || choice.summaries?.[primary] || primary);
    const mutedParts = [];
    if (extras.length) mutedParts.push(`另有别名：${extras.join('、')}`);
    if (summary) mutedParts.push(summary);
    const muted = mutedParts.join(' · ');
    const isDefault = primary.toLowerCase() === defaultAlias.toLowerCase();
    const checked = isDefault ? ' checked' : '';
    const defaultMark = isDefault ? ' <span class="alias-choice-default">（默认）</span>' : '';
    return `<label><input type="radio" name="${escapeHtml(name)}" value="${escapeHtml(primary)}"${checked}><span class="alias-choice-option-copy"><strong>${escapeHtml(primary)}${defaultMark}</strong><small>${escapeHtml(muted)}</small></span></label>`;
  }).join('');
  return `${options}<label class="alias-choice-option-keep-all"><input type="radio" name="${escapeHtml(name)}" value="keep_all"><span class="alias-choice-option-copy"><strong>全部保留，作为独立服务器</strong><small>每条连接路径各对应一台服务器</small></span></label>`;
}

function renderAliasChoiceGroups(choices, namePrefix) {
  return choices.map((choice, index) => {
    const reason = aliasChoiceReasonText(choice);
    const title = String(choice.display_name || choice.kept_server_id || `服务器 ${index + 1}`);
    const name = `${namePrefix}-${choice.id || index}`;
    return `<section class="alias-choice-group" data-choice-id="${escapeHtml(choice.id)}"><h3>${escapeHtml(title)}</h3><p class="alias-choice-reason">${escapeHtml(reason)}</p><div class="alias-choice-options" role="radiogroup" aria-label="${escapeHtml(title)}">${renderAliasChoiceOptions(choice, name)}</div></section>`;
  }).join('');
}

function openAliasChoiceDialog(choices = pendingAliasChoices) {
  const items = normalizeAliasChoices(choices);
  if (!items.length || !ui.aliasChoiceDialog || aliasChoiceDeferredThisSession) return false;
  if (ui.dialog?.open) return false;
  ui.aliasChoiceContent.innerHTML = renderAliasChoiceGroups(items, 'alias-choice');
  if (!ui.aliasChoiceDialog.open) ui.aliasChoiceDialog.showModal();
  return true;
}

function closeAliasChoiceDialog() {
  if (ui.aliasChoiceDialog?.open) ui.aliasChoiceDialog.close();
}

function collectAliasChoiceSelections(container, choices, namePrefix = 'alias-choice') {
  const selections = [];
  for (const choice of choices) {
    const expected = `${namePrefix}-${choice.id}`;
    const selected = [...container.querySelectorAll('input[type="radio"]:checked')]
      .find(input => input.name === expected);
    if (!selected) {
      return {ok: false, error: '请为每一组选择一项'};
    }
    selections.push({choice_id: choice.id, selection: selected.value});
  }
  return {ok: true, selections};
}

async function confirmAliasChoices() {
  const choices = normalizeAliasChoices(pendingAliasChoices);
  if (!choices.length) {
    closeAliasChoiceDialog();
    return;
  }
  const collected = collectAliasChoiceSelections(ui.aliasChoiceContent, choices);
  if (!collected.ok) {
    showToast(collected.error);
    return;
  }
  ui.aliasChoiceConfirm.disabled = true;
  try {
    for (const item of collected.selections) {
      const result = await api.apply_alias_choice(item.choice_id, item.selection);
      if (!result?.ok) throw new Error(result?.error || '无法保存别名选择');
      if (result.profile) acceptProfile(result.profile);
    }
    pendingAliasChoices = normalizeAliasChoices(currentProfile?.pending_alias_choices);
    aliasChoicePromptedSignature = pendingAliasChoices.map(item => item.id).join('|');
    closeAliasChoiceDialog();
    showToast('已保存服务器别名选择');
    if (api?.get_snapshot) render(await api.get_snapshot());
  } catch (error) {
    showToast(error.message || String(error));
  } finally {
    ui.aliasChoiceConfirm.disabled = false;
  }
}

function deferAliasChoices() {
  aliasChoiceDeferredThisSession = true;
  closeAliasChoiceDialog();
  showToast('已按默认项保留一台服务器；可稍后在设置中再次确认');
}

function renderImportAliasChoices(choices) {
  importAliasChoiceDrafts = normalizeAliasChoices(choices);
  let panel = document.getElementById('import-alias-choices');
  if (!importAliasChoiceDrafts.length) {
    if (panel) panel.remove();
    return;
  }
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'import-alias-choices';
    panel.className = 'alias-choice-import';
    ui.importStatus?.after?.(panel);
  }
  panel.innerHTML = `<div class="eyebrow">可能重复的服务器</div>${renderAliasChoiceGroups(importAliasChoiceDrafts, 'import-alias-choice')}<p class="editor-help">保存配置前可先选择；不选择则按默认项保留一台服务器。</p>`;
}


function showToast(message) {
  ui.toast.textContent = localizedText(message);
  ui.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { ui.toast.hidden = true; }, 3000);
}

async function writeClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (_error) {
      // Local file WebViews may deny the modern Clipboard API; use the
      // selection-based fallback below.
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-10000px';
  textarea.style.top = '0';
  document.body.appendChild(textarea);
  textarea.select();
  textarea.setSelectionRange(0, text.length);
  let copied = false;
  try {
    copied = typeof document.execCommand === 'function' && document.execCommand('copy');
  } finally {
    textarea.remove();
  }
  if (!copied) throw new Error('clipboard unavailable');
}

async function copyCommand(button) {
  const target = document.getElementById(button.dataset.copyTarget || '');
  const text = target?.textContent?.trim();
  if (!text) {
    showToast('没有可复制的命令');
    return;
  }
  const original = button.textContent;
  button.disabled = true;
  try {
    await writeClipboard(text);
    button.textContent = '已复制';
    showToast('命令已复制到剪贴板');
  } catch (_error) {
    button.textContent = '复制失败';
    showToast('无法访问剪贴板，请手动选择命令');
  } finally {
    setTimeout(() => {
      if (button.isConnected) {
        button.textContent = original;
        button.disabled = false;
      }
    }, 1800);
  }
}

async function copyContextValue(button) {
  const value = button.dataset.copyValue || '';
  if (!value) return;
  try {
    await writeClipboard(value);
    showToast('已复制到剪贴板');
  } catch (_error) {
    showToast('无法访问剪贴板');
  }
}

async function copyServerSshCommand(serverId) {
  if (!api?.get_ssh_command) return showToast('当前版本无法生成 SSH 命令');
  try {
    const result = await api.get_ssh_command(serverId);
    if (!result?.ok || !result.command) throw new Error(result?.error || '无法生成 SSH 命令');
    await writeClipboard(result.copy_text || result.command);
    if (result.copy_format === 'openssh-config') {
      showToast('SSH Config 配置块已复制');
    } else if (result.endpoint_complete) {
      showToast('完整 SSH 命令已复制（地址、用户与端口已包含）');
    } else {
      showToast(result.warning || (result.shell === 'powershell'
        ? 'PowerShell SSH 命令已复制'
        : 'SSH 命令已复制到剪贴板'));
    }
  } catch (error) {
    showToast(error.message || String(error));
  }
}

function scheduleRefreshCompletion(generation, attempt = 0) {
  if (!api?.get_snapshot || generation !== refreshPollGeneration) return;
  const delay = Math.min(2000, 250 + attempt * 75);
  refreshPollTimer = window.setTimeout(async () => {
    if (generation !== refreshPollGeneration) return;
    if (document.hidden) {
      refreshDeferredWhileHidden = true;
      if (api?.request_background_refresh) void api.request_background_refresh().catch(() => {});
      return;
    }
    try {
      const snapshot = await api.get_snapshot();
      if (generation !== refreshPollGeneration) return;
      const revision = snapshotRevision(snapshot);
      if (snapshot.profile_update || revision == null || revision !== lastRenderedRevision) {
        render(snapshot);
      } else {
        syncUnchangedSnapshotStatus(snapshot);
      }
      if (snapshot.monitoring?.in_flight) {
        scheduleRefreshCompletion(generation, attempt + 1);
        return;
      }
      if (recommendationRequested) await updateRecommendation();
      if (generation !== refreshPollGeneration) return;
      await evaluateResourceWatch();
    } catch (error) {
      if (generation !== refreshPollGeneration) return;
      ui.notice.hidden = false;
      ui.notice.innerHTML = `<div><div class="notice-title">本地应用服务异常</div><div class="notice-copy">${escapeHtml(error.message || String(error))}</div></div>`;
    }
  }, delay);
}

async function refresh(force = false, serverId = null) {
  const generation = ++refreshPollGeneration;
  // Cancel leftover expand-follow passes before DOM churn — but never abort an
  // in-flight sidebar jump. Bumping here used to cancel finishSidebarJump while
  // skipping render on an unchanged revision, leaving the viewport on H100.
  if (!isSidebarJumpActive()) bumpViewportScrollGeneration();
  window.clearTimeout(refreshPollTimer);
  ui.refresh.disabled = true;
  setRefreshClock('正在读取服务器…', true);
  try {
    const snapshot = await api.get_status(force, serverId);
    if (generation !== refreshPollGeneration) return;
    const revision = snapshotRevision(snapshot);
    if (snapshot.profile_update || revision == null || revision !== lastRenderedRevision || ui.dialog?.open) {
      render(snapshot);
    } else {
      syncUnchangedSnapshotStatus(snapshot);
    }
    if (isSidebarJumpActive()) {
      scrollServerIntoVisualCenter(sidebarJumpServerId);
      setActiveServer(sidebarJumpServerId);
      lastStuckServerId = '';
    }
    if (snapshot.monitoring?.in_flight && api?.get_snapshot) {
      scheduleRefreshCompletion(generation);
    } else {
      if (recommendationRequested) await updateRecommendation();
      if (generation !== refreshPollGeneration) return;
      await evaluateResourceWatch();
    }
  } catch (error) {
    if (generation !== refreshPollGeneration) return;
    ui.notice.hidden = false;
    ui.notice.innerHTML = `<div><div class="notice-title">本地应用服务异常</div><div class="notice-copy">${escapeHtml(error.message || String(error))}</div></div>`;
  } finally {
    if (generation === refreshPollGeneration) ui.refresh.disabled = false;
  }
}

async function dismissNotice(code) {
  if (!api?.dismiss_notice || !code) return;
  try {
    const result = await api.dismiss_notice(code);
    if (!result?.ok) throw new Error(result?.error || '无法关闭提示');
    if (api?.get_snapshot) render(await api.get_snapshot());
  } catch (error) {
    showToast(error.message || String(error));
  }
}

function resourceCriteriaFromInputs() {
  return {
    gpu_count: Math.max(1, Number(ui.requiredGpuCount.value) || 1),
    min_memory_gib: Math.max(0, Number(ui.requiredMemory.value) || 0),
    gpu_type: ui.preferredGpu.value.trim(),
    partition: ui.preferredPartition.value.trim(),
    same_node: ui.requireSameNode.checked,
    limit: Math.max(1, Math.min(10, Number(ui.recommendationLimit.value) || 5)),
  };
}

function applyResourceCriteria(criteria = {}) {
  ui.requiredGpuCount.value = Math.max(1, Number(criteria.gpu_count ?? criteria.count) || 1);
  ui.requiredMemory.value = Math.max(0, Number(criteria.min_memory_gib ?? criteria.required_memory_gib) || 0);
  ui.preferredGpu.value = criteria.gpu_type || criteria.preferred_gpu || '';
  ui.preferredPartition.value = criteria.partition || '';
  ui.requireSameNode.checked = Boolean(criteria.same_node);
  ui.recommendationLimit.value = String(Math.max(1, Math.min(10, Number(criteria.limit) || 5)));
  if (typeof criteria.query === 'string') {
    ui.serverNavigatorSearch.value = criteria.query;
    serverNavigatorQuery = criteria.query.trim().toLocaleLowerCase();
  }
  if (['all', 'available', 'tasks', 'issues'].includes(criteria.filter)) serverNavigatorFilter = criteria.filter;
  serverFleetPageOffset = 0;
  if (currentSnapshot) render(currentSnapshot);
  clearRecommendation();
}

function savedViewEntries() {
  const views = currentProfile?.saved_views || [];
  if (Array.isArray(views)) return views.map(view => ({name: view.name, criteria: view.criteria || view})).filter(view => view.name);
  return Object.entries(views || {}).map(([name, criteria]) => ({name, criteria}));
}

function renderSavedViews() {
  const views = savedViewEntries();
  ui.savedViewChips.hidden = views.length === 0;
  ui.savedViewChips.innerHTML = views.map(view => `<span class="saved-view-chip"><button type="button" data-apply-saved-view="${escapeHtml(view.name)}">${escapeHtml(view.name)}</button><button type="button" data-delete-saved-view="${escapeHtml(view.name)}" aria-label="删除视图 ${escapeHtml(view.name)}">删除</button></span>`).join('');
}

async function saveCurrentView() {
  const name = ui.savedViewName.value.trim();
  if (!name) return showToast('请先填写视图名称');
  if (!api?.save_saved_view) return showToast('当前版本暂不支持保存视图');
  try {
    const {limit: _displayLimit, ...resourceCriteria} = resourceCriteriaFromInputs();
    const criteria = {
      ...resourceCriteria,
      query: ui.serverNavigatorSearch.value.trim(),
      filter: ['all', 'available', 'tasks', 'issues'].includes(serverNavigatorFilter) ? serverNavigatorFilter : 'all',
    };
    const result = await api.save_saved_view(name, criteria);
    if (!result?.ok) throw new Error(result?.error || '无法保存视图');
    if (result.profile) acceptProfile(result.profile);
    ui.savedViewName.value = '';
    renderSavedViews();
    showToast('筛选视图已保存');
  } catch (error) {
    showToast(error.message || String(error));
  }
}

async function deleteSavedView(name) {
  if (!api?.delete_saved_view) return;
  try {
    const result = await api.delete_saved_view(name);
    if (!result?.ok) throw new Error(result?.error || '无法删除视图');
    if (result.profile) acceptProfile(result.profile);
    renderSavedViews();
    showToast('筛选视图已删除');
  } catch (error) {
    showToast(error.message || String(error));
  }
}

async function requestResourceRecommendations(criteria) {
  if (!api?.recommend_resources) throw new Error('当前桌面组件不支持资源匹配，请重新安装最新版本');
  const result = await api.recommend_resources(
    criteria.gpu_count, criteria.min_memory_gib, criteria.gpu_type, criteria.partition, criteria.same_node, criteria.limit,
  );
  const candidates = result?.candidates || result?.results || result?.recommendations || (result?.ok && result?.result ? [result.result] : []);
  const recommendations = candidates.slice(0, criteria.limit).map(candidate => {
    const allocations = candidate.allocations || [];
    return {
      ...candidate,
      backend: candidate.backend || (allocations.some(allocation => allocation.node) ? 'slurm_ssh' : 'direct_ssh'),
      available_memory_gib: candidate.available_memory_gib ?? candidate.minimum_memory_gib,
      gpu_type: candidate.gpu_type || (candidate.gpu_types || []).join(' / '),
      partition: candidate.partition || (candidate.partitions || []).join(' / '),
      location: candidate.location || allocations.map(allocation => allocation.location).filter(Boolean).join(' + '),
      free_units: candidate.free_units ?? candidate.available_units,
    };
  });
  return {...result, recommendations};
}

function renderRecommendationResult(result, index) {
  const locationLabel = result.backend === 'slurm_ssh' ? '节点' : '设备';
  const partition = result.partition
    ? `<div class="recommendation-fact"><dt>分区</dt><dd>${escapeHtml(result.partition)}</dd></div>`
    : '';
  return `<div class="recommendation-result"><div class="recommendation-rank">${index + 1}</div><div class="recommendation-main"><span>推荐服务器</span><strong>${escapeHtml(result.display_name)}</strong></div><div class="recommendation-memory"><span>单卡可用显存</span><strong>${number(result.available_memory_gib)} <small>GiB</small></strong></div><dl class="recommendation-facts">${partition}<div class="recommendation-fact"><dt>卡型</dt><dd>${escapeHtml(result.gpu_type)}</dd></div><div class="recommendation-fact"><dt>${locationLabel}</dt><dd>${escapeHtml(result.location)}</dd></div><div class="recommendation-fact"><dt>空闲 GPU</dt><dd>${number(result.free_units)} 张</dd></div></dl></div>`;
}

async function updateRecommendation() {
  recommendationRequested = true;
  ui.recommend.disabled = true;
  ui.recommendation.hidden = false;
  ui.recommendation.innerHTML = '<div class="recommendation-pending">正在匹配…</div>';
  try {
    const result = await requestResourceRecommendations(resourceCriteriaFromInputs());
    const recommendations = result.recommendations || [];
    if (!result.ok || !recommendations.length) {
      const reason = result.reason || result.error || '当前没有满足条件的资源';
      ui.recommendation.innerHTML = `<div class="recommendation-empty"><strong>没有匹配结果</strong><span>${escapeHtml(reason)}</span></div>`;
      return;
    }
    ui.recommendation.innerHTML = `<div class="recommendation-results">${recommendations.map(renderRecommendationResult).join('')}</div>`;
  } catch (error) {
    ui.recommendation.innerHTML = `<div class="recommendation-empty"><strong>匹配失败</strong><span>${escapeHtml(error.message || String(error))}</span></div>`;
  } finally {
    ui.recommend.disabled = false;
  }
}

function clearRecommendation() {
  recommendationRequested = false;
  ui.recommendation.hidden = true;
  ui.recommendation.replaceChildren();
}

async function evaluateResourceWatch() {
  if (!ui.resourceWatchEnabled.checked || monitoringPaused || resourceWatchEvaluation) return;
  const criteriaRevision = resourceWatchCriteriaRevision;
  const criteria = resourceCriteriaFromInputs();
  resourceWatchEvaluation = (async () => {
    try {
      const result = await requestResourceRecommendations(criteria);
      if (criteriaRevision !== resourceWatchCriteriaRevision) return;
      const matched = Boolean(result?.ok && result.recommendations?.length);
      ui.resourceWatchStatus.textContent = matched ? '当前已有匹配资源' : '等待满足条件';
      const now = Date.now();
      if (matched && !resourceWatchMatched && now - resourceWatchLastNotificationAt >= RESOURCE_WATCH_COOLDOWN_MS) {
        resourceWatchLastNotificationAt = now;
        if (api?.show_notification) await api.show_notification(
          localizedText('显存雷达：资源可用'),
          localizedText('已有符合所设 GPU 条件的结果。'),
          'resource_available',
        );
      }
      resourceWatchMatched = matched;
    } catch (_error) {
      if (criteriaRevision === resourceWatchCriteriaRevision) ui.resourceWatchStatus.textContent = '提醒检查失败，将在下次刷新重试';
    } finally {
      resourceWatchEvaluation = null;
      if (criteriaRevision !== resourceWatchCriteriaRevision && ui.resourceWatchEnabled.checked) void evaluateResourceWatch();
    }
  })();
  await resourceWatchEvaluation;
}

function scheduleResourceWatchEvaluation() {
  resourceWatchCriteriaRevision += 1;
  resourceWatchMatched = false;
  if (!ui.resourceWatchEnabled.checked) return;
  ui.resourceWatchStatus.textContent = '正在检查新条件';
  clearTimeout(resourceWatchDebounceTimer);
  resourceWatchDebounceTimer = setTimeout(() => void evaluateResourceWatch(), 250);
}

function acpProfileFromDraft(draft, existing = {}) {
  const text = key => String(draft[key] || '').trim();
  return {id: text('id'), display_name: text('display_name'), backend: 'sensecore_acp',
    enabled: draft.enabled !== false, connect_timeout_seconds: Number(existing.connect_timeout_seconds || 30),
    acp_workspace: text('acp_workspace'), acp_cluster: text('acp_cluster'),
    acp_zone: text('acp_zone'), acp_sco_path: text('acp_sco_path') || 'sco',
    acp_profile: text('acp_profile') || 'default',
    acp_protected_auth: existing.acp_protected_auth === true || draft.acp_protected_auth === true};
}

function serverDraftFromValue(server = {}, options = {}) {
  return {
    ...server,
    backend: server.auto_detect_backend ? 'auto' : (server.backend || 'auto'),
    _detected_backend: server.backend === 'sensecore_acp' ? 'sensecore_acp' : server.backend === 'local' ? 'local' : server.backend === 'slurm_ssh' ? 'slurm_ssh' : 'direct_ssh',
    _original_id: server.id || '',
    _original_ssh_alias: server.ssh_alias || '',
    _imported_candidate: options.importedCandidate === true,
    _password: '',
    _clear_password: false,
  };
}

function serverDraftIndexFromEditor(editor) {
  const indexed = Number(editor.dataset.draftIndex);
  const originalId = String(editor.dataset.originalId || '');
  const indexedDraft = settingsServerDrafts[indexed];
  if (indexedDraft && String(indexedDraft._original_id || '') === originalId) return indexed;
  return settingsServerDrafts.findIndex(draft => String(draft._original_id || '') === originalId);
}

function syncServerDraftFromEditor(editor) {
  const draftIndex = serverDraftIndexFromEditor(editor);
  const draft = settingsServerDrafts[draftIndex];
  if (!draft) return;
  editor.dataset.draftIndex = String(draftIndex);
  editor.querySelectorAll('[data-field]').forEach(input => {
    const field = input.dataset.field;
    if (field === 'password') draft._password = input.value;
    else if (field === 'clear_password') draft._clear_password = Boolean(input.checked);
    else if (input.type === 'checkbox') draft[field] = input.checked;
    else if (field === 'port') draft[field] = Number(input.value || 22);
    else draft[field] = input.value.trim();
  });
  draft.enabled = editor.dataset.enabled !== 'false';
  draft.has_password = Boolean(editor.dataset.hasPassword === 'true');
  draft.prefer_identity_auth = editor.dataset.preferIdentityAuth === 'true';
  draft.gpu_memory_gib = JSON.parse(editor.dataset.gpuMemoryGib || '{}');
}

function syncVisibleServerDrafts() {
  ui.editorList.querySelectorAll('.server-editor').forEach(syncServerDraftFromEditor);
}

function filteredServerDraftIndices() {
  const query = settingsServerQuery.trim().toLowerCase();
  return settingsServerDrafts.map((_draft, index) => index).filter(index => {
    if (!query) return true;
    const draft = settingsServerDrafts[index];
    return [draft.display_name, draft.id, draft.ssh_alias, draft.host, draft.username]
      .some(value => String(value || '').toLowerCase().includes(query));
  });
}

function refreshServerEditorOrder() {
  const editors = [...ui.editorList.querySelectorAll('.server-editor')];
  editors.forEach(editor => {
    const index = serverDraftIndexFromEditor(editor);
    const position = index + 1;
    editor.querySelector('.server-position').textContent = String(position).padStart(2, '0');
    const handle = editor.querySelector('.server-drag-handle');
    const sortable = !settingsServerMultiSelect && !settingsServerQuery && settingsServerDrafts.length > 1 && index >= 0;
    handle.draggable = sortable;
    handle.tabIndex = sortable ? 0 : -1;
    handle.setAttribute('aria-disabled', String(!sortable));
    handle.setAttribute('aria-label', settingsServerMultiSelect
      ? '多选整理时不可拖动'
      : settingsServerQuery
        ? '清除搜索后可排序'
        : settingsServerDrafts.length <= 1
          ? '仅一台服务器，无需排序'
          : `拖动以调整第 ${position} 台服务器的顺序`);
  });
}

function announceServerOrder(index) {
  const draft = settingsServerDrafts[index];
  if (!draft) return;
  const name = String(draft.display_name || draft.ssh_alias || draft.id || '服务器');
  ui.serverOrderStatus.textContent = `${name} 已移动到第 ${number(index + 1)} 位`;
}

function reorderServerDraft(sourceIndex, insertionIndex) {
  if (sourceIndex < 0 || sourceIndex >= settingsServerDrafts.length) return -1;
  const boundedInsertion = Math.max(0, Math.min(insertionIndex, settingsServerDrafts.length));
  const [draft] = settingsServerDrafts.splice(sourceIndex, 1);
  const adjustedInsertion = sourceIndex < boundedInsertion ? boundedInsertion - 1 : boundedInsertion;
  settingsServerDrafts.splice(adjustedInsertion, 0, draft);
  if (settingsServerSelectedDrafts.size) {
    const nextSelected = new Set();
    settingsServerSelectedDrafts.forEach(index => {
      if (index === sourceIndex) nextSelected.add(adjustedInsertion);
      else if (sourceIndex < adjustedInsertion && index > sourceIndex && index <= adjustedInsertion) nextSelected.add(index - 1);
      else if (adjustedInsertion < sourceIndex && index >= adjustedInsertion && index < sourceIndex) nextSelected.add(index + 1);
      else nextSelected.add(index);
    });
    settingsServerSelectedDrafts = nextSelected;
  }
  return adjustedInsertion;
}

function moveServerEditor(editor, direction) {
  syncVisibleServerDrafts();
  const index = serverDraftIndexFromEditor(editor);
  const target = index + direction;
  if (!settingsServerDrafts[index] || !settingsServerDrafts[target]) return;
  const movedIndex = reorderServerDraft(index, direction > 0 ? target + 1 : target);
  settingsServerQuery = '';
  ui.editorSearch.value = '';
  settingsServerPageOffset = Math.floor(movedIndex / SERVER_EDITOR_PAGE_SIZE) * SERVER_EDITOR_PAGE_SIZE;
  renderServerEditorPage({focusDraftIndex: movedIndex, focusDragHandle: true});
  announceServerOrder(movedIndex);
}

function clearServerEditorDropIndicators() {
  ui.editorList.querySelectorAll('.server-editor').forEach(editor => {
    editor.classList.remove('drag-over-before', 'drag-over-after');
  });
}

function clearServerEditorDraggingState() {
  ui.editorList.querySelectorAll('.server-editor.dragging').forEach(editor => editor.classList.remove('dragging'));
}

function setupServerEditorDrag(editor) {
  const handle = editor.querySelector('.server-drag-handle');
  handle.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
  });
  handle.addEventListener('keydown', event => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    event.stopPropagation();
    moveServerEditor(editor, event.key === 'ArrowUp' ? -1 : 1);
  });
  handle.addEventListener('dragstart', event => {
    if (settingsServerMultiSelect || handle.getAttribute('aria-disabled') === 'true') {
      event.preventDefault();
      return;
    }
    syncVisibleServerDrafts();
    draggedServerDraftIndex = serverDraftIndexFromEditor(editor);
    editor.classList.add('dragging');
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', String(editor.dataset.originalId || draggedServerDraftIndex));
    }
  });
  handle.addEventListener('dragend', () => {
    draggedServerDraftIndex = -1;
    clearServerEditorDropIndicators();
    clearServerEditorDraggingState();
  });
  editor.addEventListener('dragover', event => {
    if (draggedServerDraftIndex < 0 || settingsServerQuery || settingsServerMultiSelect) return;
    const targetIndex = serverDraftIndexFromEditor(editor);
    if (targetIndex < 0 || targetIndex === draggedServerDraftIndex) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    const after = event.clientY >= editor.getBoundingClientRect().top + editor.getBoundingClientRect().height / 2;
    clearServerEditorDropIndicators();
    editor.classList.add(after ? 'drag-over-after' : 'drag-over-before');
  });
  editor.addEventListener('drop', event => {
    if (draggedServerDraftIndex < 0 || settingsServerQuery || settingsServerMultiSelect) return;
    event.preventDefault();
    syncVisibleServerDrafts();
    const targetIndex = serverDraftIndexFromEditor(editor);
    const after = event.clientY >= editor.getBoundingClientRect().top + editor.getBoundingClientRect().height / 2;
    const movedIndex = reorderServerDraft(draggedServerDraftIndex, targetIndex + (after ? 1 : 0));
    draggedServerDraftIndex = -1;
    clearServerEditorDropIndicators();
    clearServerEditorDraggingState();
    settingsServerPageOffset = Math.floor(movedIndex / SERVER_EDITOR_PAGE_SIZE) * SERVER_EDITOR_PAGE_SIZE;
    renderServerEditorPage({focusDraftIndex: movedIndex, focusDragHandle: true});
    announceServerOrder(movedIndex);
  });
}

function sshAliasKey(value) {
  return String(value || '').trim().toLowerCase();
}

function rememberIgnoredSshAlias(value) {
  const alias = String(value || '').trim();
  const key = sshAliasKey(alias);
  if (!key) return;
  const existing = [...pendingIgnoredSshAliases].find(item => sshAliasKey(item) === key);
  if (!existing) pendingIgnoredSshAliases.add(alias);
}

function clearConnectionTestResult(editor) {
  delete editor.dataset.connectionTest;
  const output = editor.querySelector('.connection-test-result');
  output.hidden = true;
  output.replaceChildren();
}

function clearSshKeySetupResult(editor) {
  const output = editor.querySelector('.ssh-key-setup-result');
  output.hidden = true;
  output.replaceChildren();
}

function renderSshKeySetupResult(output, result) {
  const stages = (result?.stages || []).slice(0, 8);
  output.innerHTML = `<strong>${result?.ok ? 'SSH 免密登录已就绪' : 'SSH Key 配置未完成'}</strong>${stages.length ? `<ol>${stages.map(stage => `<li class="${escapeHtml(stage.state || '')}"><span>${escapeHtml(stage.label || stage.id)}</span><small>${escapeHtml(stage.message || '')}</small></li>`).join('')}</ol>` : `<span>${escapeHtml(result?.error || '未收到配置结果')}</span>`}`;
  output.hidden = false;
}

function serverEditorHasUnsavedConnectionChanges(editor, savedServer) {
  if (!savedServer) return true;
  const value = name => editor.querySelector(`[data-field="${name}"]`).value.trim();
  return value('id') !== String(savedServer.id || '')
    || value('backend') !== (savedServer.auto_detect_backend ? 'auto' : String(savedServer.backend || ''))
    || (!['local', 'sensecore_acp'].includes(value('backend')) &&
        (Number(value('connect_timeout_seconds')) !== Number(savedServer.connect_timeout_seconds ?? 10)
         || ['slurm_module', 'slurm_bin_directory', 'slurm_init_script'].some(field => value(field) !== String(savedServer[field] || ''))))
    || ['acp_workspace', 'acp_cluster', 'acp_zone', 'acp_sco_path', 'acp_profile'].some(field => value(field) !== String(savedServer[field] || ''))
    || value('ssh_alias') !== String(savedServer.ssh_alias || '')
    || value('host') !== String(savedServer.host || '')
    || Number(value('port') || 22) !== Number(savedServer.port || 22)
    || editor.querySelector('[data-field="port_override"]').checked !== Boolean(savedServer.port_override)
    || value('username') !== String(savedServer.username || '')
    || value('identity_file') !== String(savedServer.identity_file || '')
    || value('ssh_config_file') !== String(savedServer.ssh_config_file || '')
    || Boolean(value('password'))
    || editor.querySelector('[data-field="clear_password"]').checked;
}

async function configureServerSshKey(editor) {
  const serverId = editor.dataset.originalId || '';
  const output = editor.querySelector('.ssh-key-setup-result');
  const button = editor.querySelector('.configure-ssh-key');
  if (!serverId || !api?.configure_ssh_key) {
    output.textContent = '请先保存这台服务器，再配置 SSH 免密登录。';
    output.hidden = false;
    return;
  }
  const savedServer = currentProfile?.servers?.find(server => server.id === serverId);
  if (serverEditorHasUnsavedConnectionChanges(editor, savedServer)) {
    output.textContent = '服务器地址、账号或密码有尚未保存的修改。请先保存设置，再配置 SSH Key。';
    output.hidden = false;
    return;
  }
  const mode = editor.querySelector('[data-key-mode="generate"]').checked ? 'generate' : 'existing';
  const privatePath = editor.querySelector('[data-key-field="private_key_path"]').value.trim();
  const publicPath = editor.querySelector('[data-key-field="public_key_path"]').value.trim();
  if (mode === 'existing' && !privatePath) {
    output.textContent = '请选择现有私钥路径。';
    output.hidden = false;
    return;
  }
  const targetName = editor.querySelector('[data-server-editor-name]').textContent || '这台服务器';
  const confirmation = mode === 'generate'
    ? `将为“${targetName}”生成一把独立的 Ed25519 密钥。\n\n私钥只保存在本机且不会覆盖现有密钥；公钥只会追加到服务器，不替换 authorized_keys。若追加后验证或本地保存失败，为避免误删并发修改，应用会保留远端公钥和配套本地私钥，并提示重试或精确手动移除。是否继续？`
    : `将为“${targetName}”部署所选密钥的公钥。\n\n私钥不会上传；公钥只在无重复项时追加，不替换 authorized_keys。若追加后验证或本地保存失败，应用不会自动改写远端文件，会报告需要恢复并提示重试或精确手动移除。是否继续？`;
  if (!window.confirm(localizedText(confirmation))) return;

  const controls = [...editor.querySelectorAll('.ssh-key-setup-body input, .ssh-key-setup-body button')];
  controls.forEach(control => { control.disabled = true; });
  output.textContent = '正在核对本地密钥、部署公钥并验证登录…';
  output.hidden = false;
  try {
    const result = await api.configure_ssh_key(serverId, {
      mode,
      private_key_path: privatePath,
      public_key_path: publicPath,
    });
    renderSshKeySetupResult(output, result);
    if (result?.ok && result.profile) {
      acceptProfile(result.profile);
      const saved = currentProfile.servers.find(server => server.id === serverId);
      if (saved) {
        editor.querySelector('[data-field="identity_file"]').value = saved.identity_file || '';
        editor.querySelector('[data-key-field="private_key_path"]').value = saved.identity_file || '';
        editor.dataset.preferIdentityAuth = String(Boolean(saved.prefer_identity_auth));
      }
      syncServerDraftFromEditor(editor);
      editor.refreshPasswordState?.();
      editor.querySelector('[data-key-setup-overview]').textContent = '已验证；SSH Key 优先，保存的密码仅在密钥不可用时使用';
      showToast('SSH 免密登录已配置并验证');
    }
  } catch (error) {
    renderSshKeySetupResult(output, {ok: false, error: error.message || String(error), stages: []});
  } finally {
    controls.forEach(control => { control.disabled = false; });
  }
}

async function testServerEditorConnection(editor) {
  const serverId = editor.dataset.originalId || '';
  const output = editor.querySelector('.connection-test-result');
  const button = editor.querySelector('.test-server-connection');
  if (!serverId || !api?.test_connection) {
    output.textContent = '请先保存这台服务器，再测试连接。';
    output.hidden = false;
    return;
  }
  const savedServer = currentProfile?.servers?.find(server => server.id === serverId);
  if (serverEditorHasUnsavedConnectionChanges(editor, savedServer)) {
    output.textContent = '连接信息有尚未保存的修改，请先保存后再验证当前配置。';
    output.hidden = false;
    return;
  }
  button.disabled = true;
  editor.dataset.connectionTest = 'pending';
  output.textContent = '正在测试已保存的连接配置…';
  output.hidden = false;
  try {
    const result = await api.test_connection(serverId);
    if (result?.profile) acceptProfile(result.profile);
    if (editor.dataset.connectionTest !== 'pending') return;
    editor.dataset.connectionTest = result?.ok ? 'passed' : 'failed';
    const stages = (result?.stages || []).slice(0, 8);
    output.innerHTML = `<strong>${result?.ok ? '连接测试通过' : '连接测试未通过'}</strong>${stages.length ? `<ol>${stages.map(stage => `<li class="${escapeHtml(stage.state || '')}"><span>${escapeHtml(stage.label || stage.id)}</span><small>${escapeHtml(stage.message || '')}</small></li>`).join('')}</ol>` : `<span>${escapeHtml(result?.error || '')}</span>`}`;
  } catch (error) {
    if (editor.dataset.connectionTest !== 'pending') return;
    editor.dataset.connectionTest = 'failed';
    output.textContent = error.message || String(error);
  } finally {
    button.disabled = false;
  }
}

function refreshEditorEnabledState(editor) {
  const enabled = editor.dataset.enabled !== 'false';
  const button = editor.querySelector('.toggle-server-enabled');
  button.setAttribute('aria-pressed', String(enabled));
  button.textContent = enabled ? '暂停监控' : '恢复监控';
  editor.classList.toggle('paused', !enabled);
}

async function toggleEditorEnabled(editor) {
  const enabled = editor.dataset.enabled !== 'false';
  const serverId = editor.dataset.originalId || '';
  if (serverId && api?.set_server_enabled) {
    await setServerEnabled(serverId, !enabled);
    const saved = currentProfile?.servers?.find(server => server.id === serverId);
    editor.dataset.enabled = String(saved?.enabled !== false);
  } else {
    editor.dataset.enabled = String(!enabled);
  }
  clearConnectionTestResult(editor);
  refreshEditorEnabledState(editor);
  syncServerDraftFromEditor(editor);
}


function selectedServerDraftIndices() {
  return [...settingsServerSelectedDrafts]
    .filter(index => Number.isInteger(index) && index >= 0 && index < settingsServerDrafts.length)
    .sort((left, right) => left - right);
}

function refreshServerMultiSelectUi() {
  const active = settingsServerMultiSelect;
  const listHidden = Boolean(ui.editorList?.hidden);
  const hideChrome = listHidden || (settingsMode === 'onboarding' && onboardingStep !== 3);
  if (ui.serverHeadingNormalActions) ui.serverHeadingNormalActions.hidden = active || hideChrome;
  if (ui.serverMultiSelectBar) ui.serverMultiSelectBar.hidden = !active || listHidden;
  if (ui.serverMultiSelectToggle) {
    ui.serverMultiSelectToggle.setAttribute('aria-pressed', String(active));
  }
  ui.editorList?.classList.toggle('server-editor-list--selecting', active);
  if (ui.serverOrderInstructions) {
    ui.serverOrderInstructions.textContent = active
      ? '勾选后可批量整理'
      : (settingsServerQuery ? '清除搜索后可排序' : '拖动调整顺序');
  }
  const selected = selectedServerDraftIndices();
  if (ui.serverMultiSelectStatus) {
    ui.serverMultiSelectStatus.textContent = selected.length
      ? `已选 ${number(selected.length)} 台`
      : '未选择';
    ui.serverMultiSelectStatus.classList.toggle('is-active', selected.length > 0);
  }
  const disableActions = !selected.length;
  [ui.serverBatchPause, ui.serverBatchResume, ui.serverBatchRemove].forEach(button => {
    if (button) button.disabled = !active || disableActions;
  });
  [ui.serverSelectAll, ui.serverSelectNone].forEach(button => {
    if (button) button.disabled = !active || !settingsServerDrafts.length;
  });
  ui.editorList?.querySelectorAll('.server-editor').forEach(editor => {
    const draftIndex = serverDraftIndexFromEditor(editor);
    const checked = settingsServerSelectedDrafts.has(draftIndex);
    const box = editor.querySelector('[data-server-select]');
    if (box) box.checked = checked;
    editor.classList.toggle('is-selected', active && checked);
  });
}

function setServerMultiSelectMode(enabled) {
  syncVisibleServerDrafts();
  settingsServerMultiSelect = Boolean(enabled);
  if (!settingsServerMultiSelect) settingsServerSelectedDrafts.clear();
  if (settingsServerMultiSelect && draggedServerDraftIndex >= 0) {
    draggedServerDraftIndex = -1;
    clearServerEditorDropIndicators();
    clearServerEditorDraggingState();
  }
  refreshServerMultiSelectUi();
  refreshServerEditorOrder();
}

function setServerDraftSelection(all) {
  if (!settingsServerMultiSelect) return;
  syncVisibleServerDrafts();
  if (all) {
    filteredServerDraftIndices().forEach(index => settingsServerSelectedDrafts.add(index));
  } else {
    settingsServerSelectedDrafts.clear();
  }
  refreshServerMultiSelectUi();
}

function toggleServerDraftSelection(draftIndex, selected) {
  if (!settingsServerMultiSelect || draftIndex < 0) return;
  if (selected) settingsServerSelectedDrafts.add(draftIndex);
  else settingsServerSelectedDrafts.delete(draftIndex);
  refreshServerMultiSelectUi();
}

async function batchSetSelectedServersEnabled(enabled) {
  if (!settingsServerMultiSelect) return;
  syncVisibleServerDrafts();
  const selected = selectedServerDraftIndices();
  if (!selected.length) {
    showToast('请至少选择一台服务器');
    return;
  }
  let changed = 0;
  let apiFailures = 0;
  for (const index of selected) {
    const draft = settingsServerDrafts[index];
    if (!draft) continue;
    const currentlyEnabled = draft.enabled !== false;
    if (currentlyEnabled === enabled) continue;
    draft.enabled = enabled;
    changed += 1;
    const serverId = String(draft._original_id || '').trim();
    const saved = serverId && (currentProfile?.servers || []).some(item => item.id === serverId);
    if (saved && api?.set_server_enabled) {
      try {
        const result = await api.set_server_enabled(serverId, enabled);
        if (!result?.ok) throw new Error(result?.error || '无法更新服务器状态');
        if (result.profile) acceptProfile(result.profile);
      } catch (error) {
        apiFailures += 1;
        draft.enabled = currentlyEnabled;
      }
    }
  }
  renderServerEditorPage();
  refreshServerMultiSelectUi();
  if (!changed) {
    showToast(enabled ? '所选服务器已在监控中' : '所选服务器已暂停监控');
    return;
  }
  if (apiFailures) showToast(`已更新 ${number(changed - apiFailures)} 台；${number(apiFailures)} 台未能立即同步`);
  else showToast(enabled ? `已恢复 ${number(changed)} 台服务器的监控` : `已暂停 ${number(changed)} 台服务器的监控`);
  if (api?.refresh) await refresh(true);
}

function batchRemoveSelectedServers() {
  if (!settingsServerMultiSelect) return;
  if (ui.serverBatchRemove?.dataset.busy === '1') return;
  syncVisibleServerDrafts();
  const selected = selectedServerDraftIndices();
  if (!selected.length) {
    showToast('请至少选择一台服务器');
    return;
  }
  const confirmation = `将移除已选的 ${number(selected.length)} 台服务器。从列表删除后，保存设置才会写入配置。是否继续？`;
  if (!window.confirm(localizedText(confirmation))) return;
  if (ui.serverBatchRemove) ui.serverBatchRemove.dataset.busy = '1';
  const scrollRoot = ui.editorList?.closest('.dialog-content') || ui.editorList?.parentElement;
  const scrollTop = scrollRoot ? scrollRoot.scrollTop : 0;
  try {
    for (const index of [...selected].reverse()) {
      const draft = settingsServerDrafts[index];
      if (!draft) continue;
      const originalId = String(draft._original_id || draft.id || '').trim();
      const originalAlias = String(draft._original_ssh_alias || draft.ssh_alias || '').trim();
      const wasSaved = (currentProfile?.servers || []).some(item => item.id === originalId);
      const wasImportedCandidate = draft._imported_candidate === true;
      if (wasSaved || wasImportedCandidate) rememberIgnoredSshAlias(originalAlias);
      settingsServerDrafts.splice(index, 1);
    }
    settingsServerSelectedDrafts.clear();
    // Keep multi-select mode for further tidy.
    renderServerEditorPage();
    refreshServerMultiSelectUi();
    if (scrollRoot) scrollRoot.scrollTop = scrollTop;
    showToast(`已移除 ${number(selected.length)} 台服务器`);
  } finally {
    if (ui.serverBatchRemove) delete ui.serverBatchRemove.dataset.busy;
  }
}

function addServerEditor(server = {}, options = {}) {
  const fragment = ui.editorTemplate.content.cloneNode(true);
  const editor = fragment.querySelector('.server-editor');
  const target = options.target || ui.editorList;
  const usedIds = options.usedIds || new Set(
    [...ui.editorList.querySelectorAll('[data-field="id"]')].map(input => input.value.trim()),
  );
  let generatedIndex = 1;
  while (usedIds.has(`server-${generatedIndex}`)) generatedIndex += 1;
  const defaults = {id: `server-${generatedIndex}`, display_name: '', backend: 'auto', auto_detect_backend: true, ssh_alias: '', host: '', port: 22, port_override: false, username: '', identity_file: '', ssh_config_file: '', slurm_module: '', slurm_bin_directory: '', slurm_init_script: '', has_password: false, show_other_user_commands: true, prefer_identity_auth: false, connect_timeout_seconds: 10};
  const values = {...defaults, ...server};
  usedIds.add(values.id);
  editor.dataset.draftIndex = String(options.draftIndex ?? settingsServerDrafts.length);
  editor.dataset.gpuMemoryGib = JSON.stringify(values.gpu_memory_gib || {});
  editor.dataset.enabled = String(values.enabled !== false);
  editor.dataset.hasPassword = String(Boolean(values.has_password));
  editor.dataset.originalId = values._original_id ?? values.id ?? '';
  editor.dataset.originalSshAlias = values._original_ssh_alias ?? values.ssh_alias ?? '';
  editor.dataset.importedCandidate = String(values._imported_candidate === true || options.importedCandidate === true);
  editor.dataset.sshConfigFile = values.ssh_config_file || '';
  editor.dataset.preferIdentityAuth = String(Boolean(values.prefer_identity_auth));
  editor.querySelectorAll('[data-field]').forEach(input => {
    if (input.type === 'checkbox') input.checked = Boolean(values[input.dataset.field]);
    else input.value = values[input.dataset.field] ?? '';
    input.addEventListener('input', () => {
      clearConnectionTestResult(editor);
      syncServerDraftFromEditor(editor);
    });
    input.addEventListener('change', () => {
      clearConnectionTestResult(editor);
      syncServerDraftFromEditor(editor);
    });
  });
  editor.querySelector('[data-field="port"]').addEventListener('input', () => {
    editor.querySelector('[data-field="port_override"]').checked = true;
    syncServerDraftFromEditor(editor);
  });
  const passwordInput = editor.querySelector('[data-field="password"]');
  const clearControl = editor.querySelector('[data-field="clear_password"]');
  passwordInput.value = values._password || '';
  clearControl.checked = Boolean(values._clear_password);
  const passwordStatus = editor.querySelector('[data-password-status]');
  const authOverview = editor.querySelector('[data-auth-overview]');
  const refreshPasswordState = () => {
    const replacing = Boolean(passwordInput.value);
    const keyPreferred = editor.dataset.preferIdentityAuth === 'true' && Boolean(editor.querySelector('[data-field="identity_file"]').value.trim());
    clearControl.disabled = replacing || editor.dataset.hasPassword !== 'true';
    if (replacing) {
      passwordStatus.textContent = '保存后将更新系统凭据';
      authOverview.textContent = keyPreferred ? 'SSH Key 优先；新密码仅在密钥不可用时使用' : '将使用系统凭据中保存的新密码';
    } else if (clearControl.checked) {
      passwordStatus.textContent = '保存后将删除系统凭据';
      authOverview.textContent = '保存后恢复 ssh-agent 或私钥登录';
    } else if (editor.dataset.hasPassword === 'true') {
      passwordStatus.textContent = '系统凭据中已有密码';
      authOverview.textContent = keyPreferred ? 'SSH Key 优先；仅在认证失败时改用密码' : '登录密码已安全保存在系统凭据库';
    } else {
      passwordStatus.textContent = '未保存密码';
      authOverview.textContent = '默认使用 OpenSSH、ssh-agent 或私钥';
    }
  };
  editor.refreshPasswordState = refreshPasswordState;
  passwordInput.addEventListener('input', refreshPasswordState);
  clearControl.addEventListener('change', refreshPasswordState);
  refreshPasswordState();
  const displayName = editor.querySelector('[data-field="display_name"]');
  const editorName = editor.querySelector('[data-server-editor-name]');
  const refreshEditorName = () => {
    editorName.textContent = displayName.value.trim() || editor.querySelector('[data-field="ssh_alias"]').value.trim() || '新服务器';
  };
  displayName.addEventListener('input', refreshEditorName);
  editor.querySelector('[data-field="ssh_alias"]').addEventListener('input', refreshEditorName);
  refreshEditorName();
  const keyModeName = `ssh-key-mode-${++serverEditorSequence}`;
  editor.querySelectorAll('[data-key-mode]').forEach(input => { input.name = keyModeName; });
  const keyPrivatePath = editor.querySelector('[data-key-field="private_key_path"]');
  const keyPublicPath = editor.querySelector('[data-key-field="public_key_path"]');
  keyPrivatePath.value = values.identity_file || '';
  const refreshKeyMode = () => {
    const existing = editor.querySelector('[data-key-mode="existing"]').checked;
    editor.querySelector('.existing-key-fields').hidden = !existing;
    editor.querySelector('[data-key-setup-overview]').textContent = existing
      ? '复用现有密钥，部署后自动验证'
      : '生成独立密钥，部署后自动验证';
    clearSshKeySetupResult(editor);
  };
  editor.querySelectorAll('[data-key-mode]').forEach(input => input.addEventListener('change', refreshKeyMode));
  keyPrivatePath.addEventListener('input', () => clearSshKeySetupResult(editor));
  keyPublicPath.addEventListener('input', () => clearSshKeySetupResult(editor));
  editor.querySelector('.configure-ssh-key').addEventListener('click', () => void configureServerSshKey(editor));
  refreshKeyMode();
  const refreshCapabilities = () => {
    const backend = editor.querySelector('[data-field="backend"]').value;
    const acp = backend === 'sensecore_acp';
    const local = backend === 'local';
    editor.querySelectorAll('[data-acp-setting]').forEach(field => { field.hidden = !acp; });
    ['ssh_alias', 'host'].forEach(field => {
      editor.querySelector(`[data-field="${field}"]`).closest('label').hidden = local || acp;
    });
    editor.querySelector('[data-field="backend"]').closest('label').querySelector('small').hidden = acp || local;
    editor.querySelector('[data-auth-overview]').hidden = acp;
    editor.querySelector('.server-editor-more > summary strong').textContent = acp ? '本地标识' : '登录与高级设置';
    editor.querySelector('.primary-help').hidden = local || acp;
    editor.querySelector('.ssh-key-setup').hidden = local || acp;
    editor.querySelector('.server-command-setting').hidden = local || acp;
    editor.querySelector('.server-editor-more-body > .editor-help').hidden = local || acp;
    editor.querySelector('.server-editor-more-body').querySelectorAll('label').forEach(label => {
      if (!label.querySelector('[data-field="id"]')) label.hidden = local || acp;
    });
    editor.querySelector('[data-field="connect_timeout_seconds"]').disabled = local || acp;
    const slurm = backend === 'slurm_ssh' || (backend === 'auto' && values._detected_backend === 'slurm_ssh');
    editor.querySelectorAll('[data-slurm-environment]').forEach(field => { field.hidden = !slurm; });
    editor.querySelector('[data-command-summary-help]').textContent = slurm
      ? 'Slurm：显示其他用户的任务名、状态与时间；调度器视图不读取完整 shell 命令。'
      : 'SSH 直连：显示其他用户的 GPU 进程与经本地遮盖、限长的命令摘要。';
  };
  editor.querySelector('[data-field="backend"]').addEventListener('change', refreshCapabilities);
  editor.querySelector('.test-server-connection').addEventListener('click', () => void testServerEditorConnection(editor));
  editor.querySelector('.toggle-server-enabled').addEventListener('click', () => void toggleEditorEnabled(editor));
  setupServerEditorDrag(editor);
  const selectBox = editor.querySelector('[data-server-select]');
  if (selectBox) {
    selectBox.checked = settingsServerSelectedDrafts.has(options.draftIndex ?? serverDraftIndexFromEditor(editor));
    editor.classList.toggle('is-selected', settingsServerMultiSelect && selectBox.checked);
    selectBox.addEventListener('click', event => event.stopPropagation());
    selectBox.addEventListener('change', () => {
      const draftIndex = serverDraftIndexFromEditor(editor);
      toggleServerDraftSelection(draftIndex, selectBox.checked);
    });
  }
  editor.querySelector('.remove-server').addEventListener('click', () => {
    syncVisibleServerDrafts();
    const wasSaved = (currentProfile?.servers || []).some(item => item.id === editor.dataset.originalId);
    const wasImportedCandidate = editor.dataset.importedCandidate === 'true';
    if (wasSaved || wasImportedCandidate) rememberIgnoredSshAlias(editor.dataset.originalSshAlias);
    const draftIndex = serverDraftIndexFromEditor(editor);
    if (draftIndex < 0) return;
    settingsServerDrafts.splice(draftIndex, 1);
    settingsServerSelectedDrafts.delete(draftIndex);
    const nextSelected = new Set();
    settingsServerSelectedDrafts.forEach(index => {
      if (index > draftIndex) nextSelected.add(index - 1);
      else if (index < draftIndex) nextSelected.add(index);
    });
    settingsServerSelectedDrafts = nextSelected;
    renderServerEditorPage();
    refreshServerMultiSelectUi();
  });
  target.appendChild(fragment);
  refreshEditorEnabledState(editor);
  refreshCapabilities();
  if (!options.deferOrder) refreshServerEditorOrder();
  return editor;
}

function populateServerEditors(servers, options = {}) {
  settingsServerDrafts = (servers.length ? servers : (options.allowEmpty ? [] : [{}]))
    .map(server => serverDraftFromValue(server, options));
  settingsServerQuery = '';
  settingsServerPageOffset = 0;
  settingsServerMultiSelect = false;
  settingsServerSelectedDrafts.clear();
  ui.editorSearch.value = '';
  renderServerEditorPage();
  refreshServerMultiSelectUi();
}

function renderServerEditorPage(options = {}) {
  ui.editorList.replaceChildren();
  const indices = filteredServerDraftIndices();
  const maximumOffset = Math.max(0, Math.floor(Math.max(0, indices.length - 1) / SERVER_EDITOR_PAGE_SIZE) * SERVER_EDITOR_PAGE_SIZE);
  settingsServerPageOffset = Math.min(settingsServerPageOffset, maximumOffset);
  const visibleIndices = indices.slice(settingsServerPageOffset, settingsServerPageOffset + SERVER_EDITOR_PAGE_SIZE);
  const target = document.createDocumentFragment();
  const usedIds = new Set(settingsServerDrafts.map(server => String(server.id || '').trim()).filter(Boolean));
  visibleIndices.forEach(draftIndex => addServerEditor(settingsServerDrafts[draftIndex], {
    target,
    usedIds,
    draftIndex,
    deferOrder: true,
  }));
  ui.editorList.appendChild(target);
  ui.editorToolbar.hidden = (settingsMode === 'onboarding' && onboardingStep !== 3)
    || (settingsServerDrafts.length <= SERVER_EDITOR_PAGE_SIZE && !settingsServerQuery);
  const first = indices.length ? settingsServerPageOffset + 1 : 0;
  const last = Math.min(settingsServerPageOffset + SERVER_EDITOR_PAGE_SIZE, indices.length);
  ui.editorPageStatus.textContent = settingsServerQuery
    ? `匹配 ${number(indices.length)} 台 · ${number(first)}--${number(last)}`
    : `${number(first)}--${number(last)} / ${number(settingsServerDrafts.length)}`;
  ui.editorPreviousPage.disabled = settingsServerPageOffset === 0;
  ui.editorNextPage.disabled = settingsServerPageOffset + SERVER_EDITOR_PAGE_SIZE >= indices.length;
  refreshServerEditorOrder();
  if (Number.isInteger(options.focusDraftIndex)) {
    const editor = ui.editorList.querySelector(`[data-draft-index="${options.focusDraftIndex}"]`);
    if (editor && !options.focusDragHandle) editor.open = true;
    editor?.scrollIntoView({behavior: 'smooth', block: 'center'});
    editor?.querySelector(options.focusDragHandle ? '.server-drag-handle' : '[data-field="display_name"]')?.focus({preventScroll: true});
  }
  refreshServerMultiSelectUi();
}

function invalidServerDraft() {
  syncVisibleServerDrafts();
  const seenIds = new Set();
  for (let index = 0; index < settingsServerDrafts.length; index += 1) {
    const draft = settingsServerDrafts[index];
    if (!String(draft.display_name || '').trim()) return {index, field: 'display_name', message: '显示名称不能为空'};
    const serverId = String(draft.id || '').trim();
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(serverId)) {
      return {index, field: 'id', message: '服务器 ID 格式不正确'};
    }
    const serverIdKey = serverId.toLowerCase();
    if (seenIds.has(serverIdKey)) return {index, field: 'id', message: '服务器 ID 与前面的服务器重复（不区分大小写）'};
    seenIds.add(serverIdKey);
    if (draft.backend !== 'local' && draft.backend !== 'sensecore_acp' && !String(draft.ssh_alias || '').trim() && !String(draft.host || '').trim()) {
      return {index, field: 'ssh_alias', message: 'OpenSSH 别名与主机地址至少填写一个'};
    }
    if (draft.backend === 'sensecore_acp') {
      for (const field of ['acp_workspace', 'acp_cluster', 'acp_zone']) {
        if (!String(draft[field] || '').trim()) return {index, field, message: '请填写 工作区、集群和可用区'};
      }
    }
    if (!['local', 'sensecore_acp'].includes(draft.backend)) {
      const timeout = Number(draft.connect_timeout_seconds ?? 10);
      if (!Number.isInteger(timeout) || timeout < 3 || timeout > 60) {
        return {index, field: 'connect_timeout_seconds', message: '连接超时必须是 3 到 60 之间的整数'};
      }
    }
    const port = Number(draft.port ?? 22);
    if (!Number.isInteger(port) || port < 1 || port > 65535) return {index, field: 'port', message: '端口必须在 1 到 65535 之间'};
    if (draft.slurm_module && !/^[A-Za-z0-9][A-Za-z0-9._+/@:-]{0,255}$/.test(draft.slurm_module)) {
      return {index, field: 'slurm_module', message: 'Slurm 模块名只能包含字母、数字和 . _ + / @ : -'};
    }
    for (const field of ['slurm_bin_directory', 'slurm_init_script']) {
      if (draft[field] && !String(draft[field]).startsWith('/')) {
        return {index, field, message: 'Slurm 远端路径必须是以 / 开头的绝对路径'};
      }
    }
  }
  return null;
}

function revealInvalidServerDraft(problem) {
  settingsServerQuery = '';
  ui.editorSearch.value = '';
  settingsServerPageOffset = Math.floor(problem.index / SERVER_EDITOR_PAGE_SIZE) * SERVER_EDITOR_PAGE_SIZE;
  renderServerEditorPage({focusDraftIndex: problem.index});
  const editor = ui.editorList.querySelector(`[data-draft-index="${problem.index}"]`);
  const input = editor?.querySelector(`[data-field="${problem.field}"]`);
  if (input?.closest('.server-editor-more')) input.closest('.server-editor-more').open = true;
  input?.focus({preventScroll: true});
}

function addAndFocusServerEditor() {
  syncVisibleServerDrafts();
  const usedIds = new Set(settingsServerDrafts.map(server => String(server.id || '').trim()));
  let generatedIndex = 1;
  while (usedIds.has(`server-${generatedIndex}`)) generatedIndex += 1;
  const draftIndex = settingsServerDrafts.length;
  settingsServerDrafts.push(serverDraftFromValue({id: `server-${generatedIndex}`}));
  settingsServerQuery = '';
  ui.editorSearch.value = '';
  settingsServerPageOffset = Math.floor(draftIndex / SERVER_EDITOR_PAGE_SIZE) * SERVER_EDITOR_PAGE_SIZE;
  renderServerEditorPage({focusDraftIndex: draftIndex});
}

function setDetailsOpen(details, open) {
  details.forEach(detail => {
    if (detail.open === open) return;
    detail.dataset.bulkDisclosure = 'true';
    detail.open = open;
  });
}

function applyDashboardDisclosureMode() {
  if (dashboardDisclosureMode === 'default' || ui.dashboardContent.hidden) return;
  setDetailsOpen(ui.dashboardContent.querySelectorAll('details'), false);
}

function collapseDashboardDisclosure() {
  dashboardDisclosureMode = 'collapsed';
  openClusters.clear();
  openTaskGroups.clear();
  openDirectoryNodes.clear();
  openContextNotes.clear();
  directoryTrees.forEach((_state, serverId) => repaintDirectory(serverId));
  applyDashboardDisclosureMode();
  showToast('已收起当前页面。');
}

function collapseSettingsDisclosure() {
  const visibleDetails = [...ui.dialog.querySelectorAll('.dialog-content details')]
    .filter(detail => !detail.closest('[hidden]'));
  setDetailsOpen(visibleDetails, false);
  showToast('已收起说明和高级设置。');
}

function prepareSettingsDisclosure() {
  const details = [...ui.dialog.querySelectorAll('.dialog-content details')]
    .filter(detail => !detail.closest('[hidden]'));
  setDetailsOpen(details, false);
  setDetailsOpen(details.filter(detail => detail.hasAttribute('data-default-open')), true);
}

function invalidateServerDiscovery() {
  serverDiscoveryGeneration += 1;
  ui.discoverServerConfig.disabled = false;
}


let activeSettingsPane = 'servers';

function showSettingsPane(paneId, options = {}) {
  const next = String(paneId || 'appearance');
  activeSettingsPane = next;
  const layout = ui.profileSettings;
  const flat = layout?.classList.contains('settings-layout--flat');
  if (layout && !flat) {
    layout.querySelectorAll('.settings-pane').forEach((pane) => {
      const match = pane.dataset.settingsPane === next;
      pane.hidden = !match;
    });
  }
  layout?.querySelectorAll('.settings-nav-item').forEach((item) => {
    const match = item.dataset.settingsPane === next;
    if (match) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
  if (options.scroll !== false) {
    const pane = layout?.querySelector(`.settings-pane[data-settings-pane="${next}"]`);
    pane?.scrollIntoView({ block: 'nearest' });
    ui.dialog?.querySelector('.dialog-content')?.scrollTo?.({ top: 0 });
  }
  if (typeof ensureMigrateQrForPane === 'function') ensureMigrateQrForPane(next);
}

function setOnboardingStep(step) {
  const nextStep = Math.max(1, Math.min(3, Number(step) || 1));
  const onboarding = settingsMode === 'onboarding';
  if (onboarding && onboardingStep === 2 && nextStep !== 2) {
    invalidateServerDiscovery();
    onboardingDiscoveryStarted = false;
  }
  onboardingStep = nextStep;
  ui.onboardingProgress.hidden = !onboarding;
  ui.onboardingWelcome.hidden = !onboarding || onboardingStep !== 1;
  if (ui.profileSettings) {
    ui.profileSettings.hidden = onboarding && onboardingStep === 1;
    ui.profileSettings.classList.toggle('settings-layout--flat', Boolean(onboarding && onboardingStep === 3));
  }
  if (ui.settingsNav) ui.settingsNav.hidden = Boolean(onboarding);
  if (onboarding && onboardingStep === 2) {
    showSettingsPane('servers', { scroll: false });
    if (ui.importPanel) {
      ui.importPanel.hidden = false;
      ui.importPanel.open = true;
    }
  } else if (onboarding && onboardingStep === 3) {
    // Flat stack: all preference panes + servers visible for review.
    ui.profileSettings?.querySelectorAll('.settings-pane').forEach((pane) => { pane.hidden = false; });
    if (ui.importPanel) {
      ui.importPanel.hidden = false;
      ui.importPanel.open = true;
    }
    const firstEditor = ui.editorList.querySelector('.server-editor');
    if (firstEditor) firstEditor.open = true;
  } else if (!onboarding) {
    showSettingsPane(activeSettingsPane || 'servers', { scroll: false });
  }
  ui.importPanel.hidden = onboarding && onboardingStep !== 2 && onboardingStep !== 3;
  ui.serverSettingsHeading.hidden = onboarding && onboardingStep !== 3;
  ui.editorList.hidden = onboarding && onboardingStep !== 3;
  ui.editorToolbar.hidden = (onboarding && onboardingStep !== 3)
    || (settingsServerDrafts.length <= SERVER_EDITOR_PAGE_SIZE && !settingsServerQuery);
  if (onboarding && onboardingStep !== 3 && settingsServerMultiSelect) setServerMultiSelectMode(false);
  else refreshServerMultiSelectUi();
  ui.onboardingBack.hidden = !onboarding || onboardingStep === 1;
  ui.onboardingNext.hidden = !onboarding || onboardingStep === 3;
  ui.onboardingLater.hidden = !onboarding;
  ui.saveSettings.hidden = onboarding && onboardingStep !== 3;
  ui.settingsDisclosureTools.hidden = true;
  ui.onboardingNext.textContent = onboardingStep === 1 ? '开始设置' : '手动填写或检查';
  [...ui.onboardingProgress.querySelectorAll('[data-onboarding-marker]')].forEach(marker => {
    const markerStep = Number(marker.dataset.onboardingMarker);
    marker.classList.toggle('current', markerStep === onboardingStep);
    marker.classList.toggle('complete', markerStep < onboardingStep);
    if (markerStep === onboardingStep) marker.setAttribute('aria-current', 'step');
    else marker.removeAttribute('aria-current');
  });
  ui.dialog.querySelector('.dialog-content').scrollTop = 0;
  if (onboarding && onboardingStep === 2 && !onboardingDiscoveryStarted) {
    onboardingDiscoveryStarted = true;
    void discoverServerConfig();
  }
}

function setSettingsMode(mode) {
  settingsMode = mode;
  const onboarding = mode === 'onboarding';
  ui.dialog.classList.toggle('onboarding-mode', onboarding);
  ui.dialogKicker.textContent = onboarding ? '首次使用引导' : '';
  ui.dialogTitle.textContent = onboarding ? '欢迎使用显存雷达' : '设置';
  ui.dialogDescription.textContent = onboarding
    ? '添加服务器后即可查看。'
    : '按左侧分类管理服务器与界面。';
  ui.settingsDisclosureTools.hidden = onboarding;
  ui.closeSettings.hidden = onboarding;
  ui.cancelSettings.hidden = onboarding;
  if (onboarding) {
    onboardingDiscoveryStarted = false;
    setOnboardingStep(1);
  } else {
    ui.onboardingProgress.hidden = true;
    ui.onboardingWelcome.hidden = true;
    ui.profileSettings.hidden = false;
    // Leaving onboarding must drop the step-3 flat stack; otherwise the next
    // normal Settings open keeps every pane visible and hides the left nav.
    ui.profileSettings.classList.remove('settings-layout--flat');
    if (ui.settingsNav) ui.settingsNav.hidden = false;
    ui.extensionsSettings.hidden = false;
    ui.importPanel.hidden = false;
    ui.serverSettingsHeading.hidden = false;
    ui.editorList.hidden = false;
    ui.editorToolbar.hidden = settingsServerDrafts.length <= SERVER_EDITOR_PAGE_SIZE && !settingsServerQuery;
    refreshServerMultiSelectUi();
    ui.onboardingLater.hidden = true;
    ui.onboardingBack.hidden = true;
    ui.onboardingNext.hidden = true;
    ui.saveSettings.hidden = false;
    prepareSettingsDisclosure();
  }
}


ui.settingsNav?.addEventListener('click', (event) => {
  const item = event.target.closest('.settings-nav-item');
  if (!item || !ui.settingsNav.contains(item)) return;
  event.preventDefault();
  showSettingsPane(item.dataset.settingsPane || 'appearance');
});

function openSettings(options = {}) {
  renderImportAliasChoices([]);
  renderRemovedServerChoices([]);
  const onboarding = options?.onboarding === true || (!currentProfile?.servers?.length && options?.forceNormal !== true);
  ui.settingsError.hidden = true;
  ui.profileName.value = currentProfile?.display_name || '我的 GPU';
  ui.refreshSeconds.value = currentProfile?.refresh_seconds || 15;
  ui.language.value = currentProfile?.ui_language === 'en' ? 'en' : 'zh-CN';
  ui.closeBehavior.value = currentProfile?.close_behavior === 'exit' ? 'exit' : 'tray';
  ui.codexEnabled.checked = Boolean(currentProfile?.codex_usage_enabled);
  renderQuotaMonitor();
  ui.favoriteAlertEnabled.checked = currentProfile?.favorite_alert_enabled !== false;
  ui.favoriteAlertMinMemory.value = Number(currentProfile?.favorite_alert_min_memory_gib) > 0
    ? String(currentProfile.favorite_alert_min_memory_gib)
    : '';
  ui.favoriteAlertMinMemory.disabled = !ui.favoriteAlertEnabled.checked;
  ui.taskCompletionAlertEnabled.checked = currentProfile?.task_completion_alert_enabled !== false;
  if (ui.cacheCleanupEnabled) {
    ui.cacheCleanupEnabled.checked = currentProfile?.cache_cleanup_enabled !== false;
  }
  if (ui.cacheCleanupInterval) {
    const hours = Number(currentProfile?.cache_cleanup_interval_hours) || 24;
    const allowed = ['6', '12', '24', '48', '168'];
    const value = String(hours);
    ui.cacheCleanupInterval.value = allowed.includes(value) ? value : '24';
    ui.cacheCleanupInterval.disabled = ui.cacheCleanupEnabled ? !ui.cacheCleanupEnabled.checked : false;
  }
  if (ui.cacheCleanupStatus && !ui.cacheCleanupStatus.dataset.locked) {
    ui.cacheCleanupStatus.textContent = '可随时手动清理一次';
  }
  ui.serverConfigPath.value = currentProfile?.server_config_path || '';
  ui.autoSyncServers.checked = Boolean(currentProfile?.auto_sync_servers);
  pendingIgnoredSshAliases = new Set(currentProfile?.ignored_ssh_aliases || []);
  ui.importStatus.hidden = true;
  populateServerEditors(currentProfile?.servers || []);
  setSettingsMode(onboarding ? 'onboarding' : 'settings');
  if (!onboarding) showSettingsPane('servers', { scroll: false });
  ui.dialog.showModal();
  void pollQuotaMonitor();
}

async function discoverServerConfig() {
  const generation = ++serverDiscoveryGeneration;
  const onboardingRequest = settingsMode === 'onboarding';
  const requestIsCurrent = () => generation === serverDiscoveryGeneration && (
    !onboardingRequest || (settingsMode === 'onboarding' && onboardingStep === 2 && ui.dialog.open)
  );
  ui.discoverServerConfig.disabled = true;
  ui.importStatus.hidden = false;
  ui.importStatus.textContent = '正在查找本机 SSH 配置…';
  try {
    const result = await api.discover_server_config();
    if (!requestIsCurrent()) return;
    if (!result.ok) {
      ui.importStatus.textContent = result.message;
      return;
    }
    const imported = await api.import_server_config(result.paths || [result.path]);
    if (!requestIsCurrent()) return;
    if (!imported.ok) throw new Error(imported.error);
    applyImportedServerConfig(imported);
  } catch (error) {
    if (requestIsCurrent()) ui.importStatus.textContent = error.message || String(error);
  } finally {
    if (generation === serverDiscoveryGeneration) ui.discoverServerConfig.disabled = false;
  }
}

function applyImportedServerConfig(result) {
  const paths = result.paths || (result.path ? [result.path] : []);
  ui.serverConfigPath.value = paths.length === 1 ? paths[0] : '';
  ui.autoSyncServers.checked = Boolean(result.auto_sync && paths.length === 1);
  const ignoredAliasKeys = new Set([...pendingIgnoredSshAliases].map(sshAliasKey));
  const visibleCandidates = result.servers.filter(server => !ignoredAliasKeys.has(sshAliasKey(server.ssh_alias)));
  populateServerEditors(visibleCandidates, {importedCandidate: true, allowEmpty: true});
  const pendingRemovalCount = result.servers.length - visibleCandidates.length;
  ui.importStatus.innerHTML = renderImportFeedback(visibleCandidates.length, paths, result.warnings || [], pendingRemovalCount);
  renderImportAliasChoices(result.pending_alias_choices || []);
  renderRemovedServerChoices([...(result.removed_servers || []),
    ...result.servers.filter(server => ignoredAliasKeys.has(sshAliasKey(server.ssh_alias)))]);
  if (settingsMode === 'onboarding' && visibleCandidates.length && !document.getElementById('removed-server-choices')) setOnboardingStep(3);
}

function renderImportFeedback(count, paths = [], warnings = [], removedCount = 0) {
  const summary = count
    ? `找到 ${count} 台服务器。还未保存，也未测试连接。`
    : '没有找到可导入的服务器。';
  const nextStep = count
    ? '检查下方列表，再点击“保存并验证”。'
    : '请换配置文件或手动添加。';
  const details = [
    ...(paths.length > 1 ? [`已合并读取 ${paths.length} 个配置文件。`, '多个配置文件不支持启动时自动同步。'] : []),
    ...(removedCount ? [`此前移除的 ${removedCount} 台服务器仍未添加。`] : []),
    ...warnings,
  ];
  const detailMarkup = details.length
    ? `<details class="import-details"><summary>导入详情</summary><ul>${details.map(detail => `<li>${escapeHtml(detail)}</li>`).join('')}</ul></details>`
    : '';
  return `<p class="import-result">${escapeHtml(summary)}</p><p class="import-next-step">${escapeHtml(nextStep)}</p>${detailMarkup}`;
}

function renderRemovedServerChoices(candidates) {
  document.getElementById('removed-server-choices')?.remove();
  const seen = new Set();
  const servers = candidates.filter(server => {
    const key = sshAliasKey(server.ssh_alias);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  if (!servers.length) return;
  const panel = document.createElement('details');
  panel.id = 'removed-server-choices';
  panel.className = 'removed-server-disclosure';
  panel.innerHTML = `<summary><span>发现曾主动移除的服务器</span><span class="removed-server-count">${servers.length}</span></summary><div class="removed-server-content">
    <p class="editor-help">勾选要恢复的服务器，再点击“添加所选服务器”。保存后生效，未勾选的不会恢复。</p>
    <div class="removed-server-list">${servers.map((server, index) => `<label class="removed-server-option"><input type="checkbox" value="${index}"><span>${escapeHtml(server.display_name || server.id)} · ${escapeHtml(server.ssh_alias)}<small>${escapeHtml(server.ssh_config_file || '')}</small></span></label>`).join('')}</div>
    <button type="button" class="button" disabled>添加所选服务器</button></div>`;
  const button = panel.querySelector('button');
  panel.addEventListener('change', () => {
    button.disabled = !panel.querySelector('input:checked');
  });
  button.addEventListener('click', () => {
    syncVisibleServerDrafts();
    const selected = new Set([...panel.querySelectorAll('input:checked')].map(input => Number(input.value)));
    const active = new Set(settingsServerDrafts.map(server => sshAliasKey(server.ssh_alias)));
    const ids = new Set(settingsServerDrafts.map(server => String(server.id).toLowerCase()));
    selected.forEach(index => {
      const server = servers[index];
      const key = sshAliasKey(server.ssh_alias);
      pendingIgnoredSshAliases = new Set([...pendingIgnoredSshAliases].filter(alias => sshAliasKey(alias) !== key));
      if (active.has(key)) return;
      let id = server.id;
      for (let suffix = 2; ids.has(String(id).toLowerCase()); suffix++) id = `${server.id}-${suffix}`;
      ids.add(String(id).toLowerCase());
      active.add(key);
      settingsServerDrafts.push(serverDraftFromValue({...server, id}, {importedCandidate: true}));
    });
    settingsServerQuery = '';
    ui.editorSearch.value = '';
    settingsServerPageOffset = 0;
    renderServerEditorPage();
    renderRemovedServerChoices(servers.filter((server, index) => !selected.has(index)));
    showToast('已添加，保存后生效。');
    if (settingsMode === 'onboarding') setOnboardingStep(3);
  });
  ui.importStatus.after(panel);
}

async function importServerConfig() {
  ui.importServerConfig.disabled = true;
  ui.importStatus.hidden = false;
  ui.importStatus.textContent = '正在读取配置文件…';
  try {
    const result = await api.import_server_config(ui.serverConfigPath.value.trim());
    if (!result.ok) throw new Error(result.error);
    applyImportedServerConfig(result);
  } catch (error) {
    ui.importStatus.textContent = error.message || String(error);
  } finally {
    ui.importServerConfig.disabled = false;
  }
}

function collectProfile() {
  syncVisibleServerDrafts();
  const servers = settingsServerDrafts.map(draft => {
    const value = field => String(draft[field] ?? '').trim();
    const existingId = draft._original_id || value('id');
    const existing = currentProfile?.servers?.find(item => item.id === existingId);
    const selectedBackend = value('backend');
    if (selectedBackend === 'sensecore_acp') {
      return acpProfileFromDraft(draft, existing);
    }
    if (selectedBackend === 'local') {
      return {id: value('id'), display_name: value('display_name'), backend: 'local',
        enabled: draft.enabled !== false, connect_timeout_seconds: 5};
    }
    const server = {
      id: value('id'), display_name: value('display_name'), backend: selectedBackend === 'auto' ? (draft._detected_backend || existing?.backend || 'direct_ssh') : selectedBackend, ssh_alias: value('ssh_alias'),
      host: value('host'), port: Number(value('port') || 22), username: value('username'), identity_file: value('identity_file'),
      ssh_config_file: value('ssh_config_file'),
      port_override: Boolean(draft.port_override),
      enabled: draft.enabled !== false,
      connect_timeout_seconds: Number(draft.connect_timeout_seconds ?? existing?.connect_timeout_seconds ?? 10),
      show_other_user_commands: Boolean(draft.show_other_user_commands),
      auto_detect_backend: selectedBackend === 'auto',
    };
    if (draft.default_work_directory || existing?.default_work_directory) server.default_work_directory = draft.default_work_directory || existing.default_work_directory;
    for (const field of ['slurm_module', 'slurm_bin_directory', 'slurm_init_script']) {
      if (draft[field] ?? existing?.[field]) server[field] = draft[field] ?? existing[field];
    }
    if (draft.prefer_identity_auth || existing?.prefer_identity_auth) server.prefer_identity_auth = true;
    if (server.backend === 'slurm_ssh') server.gpu_memory_gib = draft.gpu_memory_gib || {};
    return server;
  });
  const activeAliasKeys = new Set(servers.map(server => sshAliasKey(server.ssh_alias)).filter(Boolean));
  const ignoredSshAliases = [...pendingIgnoredSshAliases]
    .filter(alias => !activeAliasKeys.has(sshAliasKey(alias)));
  const aliasChoices = new Map((currentProfile.pending_alias_choices || [])
    .map(choice => [choice.group_key, choice]));
  importAliasChoiceDrafts.forEach(choice => aliasChoices.set(choice.group_key, choice));
  return {
    schema_version: 1,
    profile_revision: currentProfile.profile_revision,
    id: currentProfile.id,
    display_name: ui.profileName.value.trim(),
    refresh_seconds: Number(ui.refreshSeconds.value),
    server_config_path: ui.serverConfigPath.value.trim(),
    auto_sync_servers: ui.autoSyncServers.checked,
    ignored_ssh_aliases: ignoredSshAliases,
    pending_alias_choices: [...aliasChoices.values()]
      .filter(choice => servers.some(server => server.id === choice.kept_server_id)),
    navigator_side: serverNavigatorSide,
    close_behavior: ui.closeBehavior.value,
    ui_language: ui.language.value,
    codex_usage_enabled: ui.codexEnabled.checked,
    codex_executable: currentProfile?.codex_executable || '',
    favorite_alert_enabled: ui.favoriteAlertEnabled.checked,
    favorite_alert_min_memory_gib: Number(ui.favoriteAlertMinMemory.value || 0),
    task_completion_alert_enabled: ui.taskCompletionAlertEnabled.checked,
    task_completion_watches: (currentProfile.task_completion_watches || []).map(item => ({...item})),
    cache_cleanup_enabled: ui.cacheCleanupEnabled ? ui.cacheCleanupEnabled.checked : true,
    cache_cleanup_interval_hours: ui.cacheCleanupInterval
      ? Number(ui.cacheCleanupInterval.value || 24)
      : 24,
    servers,
  };
}

function collectPasswordUpdates() {
  syncVisibleServerDrafts();
  const updates = {};
  settingsServerDrafts.forEach(draft => {
    if (draft.backend === 'sensecore_acp' || draft.backend === 'local') return;
    const serverId = String(draft.id || '').trim();
    const enteredValue = draft._password || '';
    const clearRequested = Boolean(draft._clear_password);
    if (enteredValue) updates[serverId] = enteredValue;
    else if (clearRequested) updates[serverId] = null;
  });
  return updates;
}

function collectServerRenames() {
  syncVisibleServerDrafts();
  const renames = {};
  settingsServerDrafts.forEach(draft => {
    const oldId = draft._original_id || '';
    const newId = String(draft.id || '').trim();
    if (oldId && newId && oldId !== newId) renames[newId] = oldId;
  });
  return renames;
}

function directoryConnectionSignature(server) {
  if (!server) return '';
  return JSON.stringify([
    server.id,
    server.backend,
    Boolean(server.auto_detect_backend),
    server.ssh_alias,
    server.host,
    Number(server.port || 22),
    Boolean(server.port_override),
    server.username,
    server.identity_file,
    server.ssh_config_file,
    server.default_work_directory,
  ]);
}

function invalidateChangedServerCaches(previousProfile, nextProfile) {
  const previous = new Map((previousProfile?.servers || []).map(server => [server.id, server]));
  const next = new Map((nextProfile?.servers || []).map(server => [server.id, server]));
  const changedIds = new Set();
  previous.forEach((server, serverId) => {
    if (directoryConnectionSignature(server) !== directoryConnectionSignature(next.get(serverId))) {
      changedIds.add(serverId);
    }
  });
  next.forEach((server, serverId) => {
    if (!previous.has(serverId)) changedIds.add(serverId);
  });
  changedIds.forEach(serverId => {
    invalidateDirectoryRequests(serverId);
    directoryTrees.delete(serverId);
    clusterNodePages.delete(serverId);
    clusterNodeRequestGenerations.delete(serverId);
    renderedServerCardSignatures.delete(serverId);
    [...openDirectoryNodes].forEach(key => {
      if (key.startsWith(`${serverId}:`)) openDirectoryNodes.delete(key);
    });
  });
}

async function saveSettings(event) {
  event.preventDefault();
  if (settingsSaveInFlight) return;
  settingsSaveInFlight = true;
  ui.settingsError.hidden = true;
  const controls = [...ui.form.querySelectorAll('button, input, select')];
  const disabledStates = controls.map(control => control.disabled);
  controls.forEach(control => { control.disabled = true; });
  try {
    const previousProfile = currentProfile;
    const invalidDraft = invalidServerDraft();
    if (invalidDraft) {
      revealInvalidServerDraft(invalidDraft);
      throw new Error(`第 ${invalidDraft.index + 1} 台服务器：${invalidDraft.message}`);
    }
    const proposedProfile = collectProfile();
    const result = await api.save_profile(proposedProfile, collectPasswordUpdates(), collectServerRenames());
    if (!result.ok) {
      if (result.code === 'profile_changed') {
        const latest = result.profile || await api.get_profile();
        acceptProfile(latest);
        throw new Error('配置已在其他操作中更新；最新版本已载入，当前表单未覆盖，请核对后重新保存。');
      }
      throw new Error(result.error);
    }
    invalidateChangedServerCaches(previousProfile, result.profile);
    acceptProfile(result.profile);
    const importPanel = document.getElementById('import-alias-choices');
    if (importPanel && importAliasChoiceDrafts.length && api?.apply_alias_choice) {
      const collected = collectAliasChoiceSelections(importPanel, importAliasChoiceDrafts, 'import-alias-choice');
      if (collected.ok) {
        for (const item of collected.selections) {
          const applied = await api.apply_alias_choice(item.choice_id, item.selection);
          if (!applied?.ok) throw new Error(applied?.error || '无法保存别名选择');
          if (applied.profile) acceptProfile(applied.profile);
        }
      }
      importAliasChoiceDrafts = [];
      importPanel.remove();
    }
    renderSavedViews();
    // Drop any deferred live snapshot before close so the close-handler rAF
    // cannot paint a pre-save dashboard over the forced refresh below.
    deferredSnapshotWhileSettings = null;
    ui.dialog.close();
    const syncWarning = (result.warnings || [])[0];
    showToast(syncWarning ? `配置已保存并同步；${syncWarning}` : '配置已保存，正在连接服务器');
    const automaticServers = (currentProfile.servers || []).filter(
      server => server.enabled !== false && server.auto_detect_backend,
    );
    if (automaticServers.length && api?.test_connection) {
      let needsManualReview = 0;
      showToast(`配置已保存，正在自动识别 ${automaticServers.length} 台服务器`);
      for (const server of automaticServers) {
        const validation = await api.test_connection(server.id);
        if (validation?.profile) acceptProfile(validation.profile);
        if (!validation?.ok) needsManualReview += 1;
      }
      if (needsManualReview) showToast(`${needsManualReview} 台服务器未能自动识别，请在设置中手动确认连接类型或私钥路径`);
      else showToast('服务器连接类型已自动验证');
    }
    scheduleRefresh();
    await refresh(true);
  } catch (error) {
    ui.settingsError.textContent = error.message || String(error);
    ui.settingsError.hidden = false;
  } finally {
    controls.forEach((control, index) => { control.disabled = disabledStates[index]; });
    settingsSaveInFlight = false;
  }
}

async function loadApplication() {
  acceptProfile(await api.get_profile());
  renderSavedViews();
  applyServerNavigatorSide(currentProfile.navigator_side);
  const hasServers = currentProfile.servers.length > 0;
  ui.firstRunHome.hidden = hasServers;
  ui.dashboardContent.hidden = !hasServers;
  ui.refresh.hidden = !hasServers;
  ui.refreshClock.hidden = !hasServers;
  if (hasServers) {
    ui.list.innerHTML = '<div class="loading-skeleton" aria-label="正在读取服务器"><div class="skeleton-line"></div><div class="skeleton-line"></div></div>';
  }
  scheduleRefresh();
  await refresh(false);
  if (!hasServers) openSettings({onboarding: true});
}





let migrateExportBusy = false;
let migrateImportBusy = false;
let lastMigrateToken = '';
let lastMigrateFileText = '';
let lastMigrateFileName = '';
let lastMigrateQrReady = false;
let lastMigrateIncludesSecrets = false;
let lastMigratePreview = null;
let pendingMigrateImportText = '';
let migrateTargetsLoaded = false;
let migrateLanPollTimer = 0;
let migrateLanPollPending = false;

function setMigrateStatus(el, message, {error = false} = {}) {
  if (!el) return;
  const text = String(message || '').trim();
  if (!text) {
    el.hidden = true;
    el.textContent = '';
    el.classList.remove('is-error');
    return;
  }
  el.hidden = false;
  el.textContent = text;
  el.classList.toggle('is-error', Boolean(error));
}

function migrateWantsSecrets() {
  return Boolean(ui.migrateIncludeSecrets?.checked);
}

function migrateWantsKeys() {
  return Boolean(ui.migrateIncludeKeys?.checked);
}

function migrateWantsPrefs() {
  return ui.migrateIncludePrefs ? Boolean(ui.migrateIncludePrefs.checked) : true;
}

function migrateSelectedServerIds() {
  if (!ui.migrateServerList) return null;
  const boxes = [...ui.migrateServerList.querySelectorAll('input[type="checkbox"][data-server-id]')];
  if (!boxes.length) return null;
  return boxes.filter((box) => box.checked).map((box) => String(box.dataset.serverId || '')).filter(Boolean);
}

function migrateTtlSeconds() {
  const raw = Number(ui.migrateTtl?.value || 1800);
  return Number.isFinite(raw) && raw > 0 ? raw : 1800;
}

function syncMigrateSecretFields() {
  const on = migrateWantsSecrets();
  if (ui.migratePassphraseFields) ui.migratePassphraseFields.hidden = !on;
  if (!on && ui.migrateIncludeKeys) ui.migrateIncludeKeys.checked = false;
  if (ui.migratePanel) ui.migratePanel.classList.toggle('is-compact', on);
  if (ui.migratePrivacy) {
    ui.migratePrivacy.textContent = on
      ? (migrateWantsKeys()
        ? localizedText('已含密码和登录密钥（已加密）')
        : localizedText('已含密码（已加密）'))
      : localizedText('默认带走全部偏好和服务器，不含密码');
  }
  updateMigrateSummary(lastMigratePreview);
}

function readMigrateExportPassphrase() {
  if (!migrateWantsSecrets()) return '';
  const a = String(ui.migratePassphrase?.value || '');
  const b = String(ui.migratePassphraseConfirm?.value || '');
  if (a.length < 8) throw new Error(localizedText('保护密码至少 8 位'));
  if (a !== b) throw new Error(localizedText('两次保护密码不一致'));
  return a;
}

function drawMigrateQr(token) {
  const canvas = ui.migrateQrCanvas;
  if (!canvas || typeof qrcode !== 'function') return false;
  let qr;
  try {
    qr = qrcode(0, 'L');
    qr.addData(token);
    qr.make();
  } catch (_) {
    try {
      qr = qrcode(0, 'M');
      qr.addData(token);
      qr.make();
    } catch (error) {
      return false;
    }
  }
  const modules = qr.getModuleCount();
  const quiet = 4;
  const target = 304;
  const cell = Math.max(3, Math.floor(target / (modules + quiet * 2)));
  const size = cell * (modules + quiet * 2);
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#111111';
  for (let row = 0; row < modules; row += 1) {
    for (let col = 0; col < modules; col += 1) {
      if (qr.isDark(row, col)) {
        ctx.fillRect((col + quiet) * cell, (row + quiet) * cell, cell, cell);
      }
    }
  }
  return true;
}

function clearMigrateQr() {
  const canvas = ui.migrateQrCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = 256;
  canvas.height = 256;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 256, 256);
  lastMigrateQrReady = false;
}

function downloadMigrateBlob(fileName, blob) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName || 'vramradar-migrate.png';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadMigrateFile(fileName, text) {
  downloadMigrateBlob(fileName || 'vramradar-migrate.vramradar-migrate', new Blob([text], {type: 'application/json;charset=utf-8'}));
}

function migrateCanvasPngBlob() {
  const canvas = ui.migrateQrCanvas;
  if (!canvas || !lastMigrateQrReady) return Promise.resolve(null);
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob || null), 'image/png');
  });
}

async function copyMigrateQrImage() {
  const blob = await migrateCanvasPngBlob();
  if (!blob) return false;
  try {
    if (navigator.clipboard?.write && window.ClipboardItem) {
      await navigator.clipboard.write([new ClipboardItem({'image/png': blob})]);
      return true;
    }
  } catch (_) {}
  return false;
}

async function saveMigrateQrImage() {
  const blob = await migrateCanvasPngBlob();
  if (!blob) return false;
  downloadMigrateBlob('vramradar-migrate.png', blob);
  return true;
}

function updateMigrateSummary(preview) {
  if (!ui.migrateSummary) return;
  if (preview && typeof preview === 'object') {
    lastMigratePreview = preview;
  }
  const p = lastMigratePreview;
  if (!p || typeof p !== 'object') {
    ui.migrateSummary.textContent = migrateWantsSecrets()
      ? localizedText('先设置保护密码，再生成带密码的二维码')
      : localizedText('正在准备…');
    return;
  }
  const line = formatMigratePreview(p);
  const mode = migrateWantsSecrets()
    ? (migrateWantsKeys()
      ? localizedText('含密码和登录密钥（已加密）')
      : localizedText('含密码（已加密）'))
    : localizedText('不含密码和登录密钥');
  const ttl = migrateWantsSecrets() && p.expires_in_seconds != null
    ? `${localizedText('剩余时间')} ${Math.max(0, Math.round(Number(p.expires_in_seconds) / 60))} ${localizedText('分钟')}`
    : '';
  ui.migrateSummary.textContent = [line, mode, ttl].filter(Boolean).join(' · ');
}

function formatMigratePreview(preview) {
  if (!preview || typeof preview !== 'object') return '';
  const parts = [];
  const name = String(preview.display_name || '').trim();
  if (name) parts.push(name);
  const serverCount = Number(preview.server_count) || 0;
  parts.push(localizedText(`共 ${serverCount} 台服务器`));
  if (preview.includes_preferences === false) parts.push(localizedText('不含偏好'));
  if (preview.includes_secrets) {
    parts.push(preview.includes_private_keys
      ? localizedText('已含密码和登录密钥（已加密）')
      : localizedText('已含密码（已加密）'));
    if (preview.expired) parts.push(localizedText('已过期'));
  }
  return parts.join(' · ');
}

function renderMigrateImportPreview(preview, {needsPass = false} = {}) {
  if (!ui.migrateImportPreview) return;
  if (!preview || typeof preview !== 'object') {
    ui.migrateImportPreview.hidden = true;
    ui.migrateImportPreview.textContent = '';
    if (ui.migrateImportModeWrap) ui.migrateImportModeWrap.hidden = true;
    if (ui.migrateImportConfirm) ui.migrateImportConfirm.hidden = true;
    return;
  }
  const names = Array.isArray(preview.server_names) ? preview.server_names.slice(0, 8).join('、') : '';
  const lines = [
    `<strong>${localizedText('导入预览')}</strong>`,
    formatMigratePreview(preview),
  ];
  if (names) lines.push(`${localizedText('服务器')}：${names}`);
  if (preview.includes_secrets) {
    lines.push(localizedText('含密码：导入后原二维码失效，且有过期时间'));
  }
  if (needsPass) lines.push(localizedText('需要保护密码'));
  ui.migrateImportPreview.hidden = false;
  ui.migrateImportPreview.innerHTML = lines.filter(Boolean).join('<br>');
  if (ui.migrateImportModeWrap) ui.migrateImportModeWrap.hidden = false;
  if (ui.migrateImportConfirm) ui.migrateImportConfirm.hidden = false;
}

function renderMigrateCheck(check) {
  if (!ui.migrateImportCheck) return;
  if (!check || typeof check !== 'object') {
    ui.migrateImportCheck.hidden = true;
    ui.migrateImportCheck.textContent = '';
    return;
  }
  const rows = Array.isArray(check.servers) ? check.servers : [];
  const lines = [`<strong>${localizedText('导入后检查')}</strong>`];
  lines.push(`${localizedText('正常')} ${check.ok_count || 0} / ${check.server_count || 0}`);
  for (const row of rows.slice(0, 12)) {
    const flags = [];
    if (row.missing_pw) flags.push(localizedText('缺密码'));
    if (row.missing_key) flags.push(localizedText('缺登录密钥文件'));
    const cls = flags.length ? 'is-bad' : 'is-ok';
    const detail = flags.length ? flags.join(' · ') : localizedText('就绪');
    lines.push(`<span class="${cls}">${row.display_name || row.id} — ${detail}</span>`);
  }
  ui.migrateImportCheck.hidden = false;
  ui.migrateImportCheck.innerHTML = lines.join('<br>');
}

async function loadMigrateExportTargets() {
  if (!api?.list_migrate_export_targets || !ui.migrateServerList) return;
  try {
    const result = await api.list_migrate_export_targets();
    const servers = Array.isArray(result?.servers) ? result.servers : [];
    const previous = new Set(migrateSelectedServerIds() || []);
    ui.migrateServerList.innerHTML = '';
    if (!servers.length) {
      ui.migrateServerList.innerHTML = `<p class="migrate-aside-hint">${localizedText('还没有可带走的服务器')}</p>`;
      migrateTargetsLoaded = true;
      return;
    }
    for (const server of servers) {
      const id = String(server.id || '');
      const label = document.createElement('label');
      label.className = 'settings-pref check-label migrate-check';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.dataset.serverId = id;
      input.checked = previous.size ? previous.has(id) : true;
      const span = document.createElement('span');
      span.className = 'settings-pref-text';
      span.innerHTML = `<strong>${server.display_name || id}</strong><small>${server.host || ''}</small>`;
      label.appendChild(input);
      label.appendChild(span);
      ui.migrateServerList.appendChild(label);
      input.addEventListener('change', () => { void generateMigrateExport(); });
    }
    migrateTargetsLoaded = true;
  } catch (_) {
    migrateTargetsLoaded = false;
  }
}

function setMigrateServerSelection(all) {
  if (!ui.migrateServerList) return;
  for (const box of ui.migrateServerList.querySelectorAll('input[type="checkbox"][data-server-id]')) {
    box.checked = Boolean(all);
  }
  void generateMigrateExport();
}

async function generateMigrateExport({forceFile = false} = {}) {
  if (!api?.export_migrate_bundle || migrateExportBusy) return;
  migrateExportBusy = true;
  setMigrateStatus(ui.migrateExportStatus, localizedText('正在生成…'));
  try {
    const includeSecrets = migrateWantsSecrets();
    const includeKeys = includeSecrets && migrateWantsKeys();
    const passphrase = includeSecrets ? readMigrateExportPassphrase() : '';
    const serverIds = migrateSelectedServerIds();
    if (Array.isArray(serverIds) && serverIds.length === 0) {
      throw new Error(localizedText('请至少选择一台服务器'));
    }
    const result = await api.export_migrate_bundle(
      includeSecrets,
      passphrase,
      includeKeys,
      serverIds,
      migrateWantsPrefs(),
      includeSecrets ? migrateTtlSeconds() : null,
    );
    if (!result?.ok) throw new Error(localizedText(result?.error || '生成失败'));
    lastMigrateToken = String(result.token || '');
    lastMigrateFileText = String(result.file_text || '');
    lastMigrateFileName = String(result.file_name || 'vramradar-migrate.vramradar-migrate');
    lastMigrateIncludesSecrets = Boolean(result.includes_secrets);
    updateMigrateSummary(result.preview || null);
    const previewLine = formatMigratePreview(result.preview);
    if (ui.migrateExportFile) ui.migrateExportFile.hidden = Boolean(result.qr_eligible);
    if (result.qr_eligible && lastMigrateToken) {
      await ensureMigrateQrLibs();
      const drew = drawMigrateQr(lastMigrateToken);
      lastMigrateQrReady = drew;
      if (ui.migrateQrWrap) ui.migrateQrWrap.hidden = !drew;
      setMigrateStatus(
        ui.migrateExportStatus,
        drew
          ? [localizedText('请复制下方二维码'), previewLine].filter(Boolean).join('\n')
          : localizedText('无法生成二维码，请改为保存文件'),
        {error: !drew},
      );
      if (!drew && (forceFile || lastMigrateFileText)) {
        if (ui.migrateExportFile) ui.migrateExportFile.hidden = false;
      }
    } else {
      clearMigrateQr();
      if (ui.migrateQrWrap) ui.migrateQrWrap.hidden = true;
      if (ui.migrateExportFile) ui.migrateExportFile.hidden = false;
      setMigrateStatus(
        ui.migrateExportStatus,
        [localizedText('配置较大，二维码装不下'), localizedText('请先保存文件，再导入'), previewLine].filter(Boolean).join('\n'),
        {error: true},
      );
      if (forceFile && lastMigrateFileText) downloadMigrateFile(lastMigrateFileName, lastMigrateFileText);
    }
  } catch (error) {
    clearMigrateQr();
    if (ui.migrateQrWrap) ui.migrateQrWrap.hidden = true;
    setMigrateStatus(ui.migrateExportStatus, error?.message || localizedText('生成失败'), {error: true});
  } finally {
    migrateExportBusy = false;
  }
}

function migrateImportMode() {
  return ui.migrateModeMerge?.checked ? 'merge' : 'overwrite';
}

async function stageMigrateImportText(text) {
  const payload = String(text || '').trim();
  if (!payload) {
    setMigrateStatus(ui.migrateImportStatus, localizedText('请先导入或粘贴二维码'), {error: true});
    return;
  }
  pendingMigrateImportText = payload;
  let needsPass = false;
  let preview = null;
  try {
    if (api.preview_migrate_payload) {
      const result = await api.preview_migrate_payload(payload);
      if (!result?.ok) throw new Error(localizedText(result?.error || '无法读取配置内容'));
      needsPass = Boolean(result?.needs_passphrase);
      preview = result?.preview || null;
      if (ui.migrateImportPassWrap) ui.migrateImportPassWrap.hidden = !needsPass;
    }
  } catch (error) {
    pendingMigrateImportText = '';
    renderMigrateImportPreview(null);
    setMigrateStatus(ui.migrateImportStatus, error?.message || localizedText('无法读取配置内容'), {error: true});
    return;
  }
  renderMigrateImportPreview(preview, {needsPass});
  setMigrateStatus(ui.migrateImportStatus, localizedText('已就绪，请选择「替换」或「合并」后确认'));
}

async function confirmMigrateImport() {
  if (!api?.import_migrate_bundle || migrateImportBusy) return;
  const payload = String(pendingMigrateImportText || '').trim();
  if (!payload) {
    setMigrateStatus(ui.migrateImportStatus, localizedText('请先导入或粘贴二维码'), {error: true});
    return;
  }
  let needsPass = Boolean(ui.migrateImportPassWrap && !ui.migrateImportPassWrap.hidden);
  let passphrase = '';
  if (needsPass) {
    passphrase = String(ui.migrateImportPassphrase?.value || '');
    if (!passphrase) {
      setMigrateStatus(ui.migrateImportStatus, localizedText('请输入保护密码以导入'), {error: true});
      ui.migrateImportPassphrase?.focus();
      return;
    }
  }
  const mode = migrateImportMode();
  const applyPrefs = ui.migrateApplyPrefs ? Boolean(ui.migrateApplyPrefs.checked) : true;
  const confirmText = mode === 'merge'
    ? localizedText('将合并到本机配置，是否继续？')
    : localizedText('将替换本机配置，是否继续？');
  if (!window.confirm(confirmText)) return;
  migrateImportBusy = true;
  setMigrateStatus(ui.migrateImportStatus, localizedText('正在导入…'));
  try {
    const result = await api.import_migrate_bundle(payload, passphrase, mode, applyPrefs);
    if (!result?.ok) throw new Error(localizedText(result?.error || '导入失败'));
    if (result.profile) {
      acceptProfile(result.profile);
      openSettings({forceNormal: true});
      if (typeof showSettingsPane === 'function') showSettingsPane('migrate', {scroll: false});
    }
    const warnings = Array.isArray(result.warnings) ? result.warnings.filter(Boolean) : [];
    setMigrateStatus(
      ui.migrateImportStatus,
      [localizedText('导入完成'), formatMigratePreview(result.preview), ...warnings].filter(Boolean).join('\n'),
    );
    renderMigrateCheck(result.check || null);
    pendingMigrateImportText = '';
    showToast(localizedText('配置已导入'));
  } catch (error) {
    setMigrateStatus(ui.migrateImportStatus, error?.message || localizedText('导入失败'), {error: true});
  } finally {
    migrateImportBusy = false;
  }
}

function decodeQrFromImageData(imageData) {
  if (typeof jsQR !== 'function' || !imageData) return '';
  const code = jsQR(imageData.data, imageData.width, imageData.height, {inversionAttempts: 'dontInvert'});
  return code?.data ? String(code.data) : '';
}

async function decodeMigrateQrFromBlob(blob) {
  await ensureMigrateQrLibs();
  if (!blob) throw new Error(localizedText('无法读取二维码图片'));
  const bitmapUrl = URL.createObjectURL(blob);
  try {
    const image = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(localizedText('无法读取二维码图片')));
      img.src = bitmapUrl;
    });
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth || image.width;
    canvas.height = image.naturalHeight || image.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0);
    const payload = decodeQrFromImageData(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (!payload) throw new Error(localizedText('图片中未找到二维码'));
    return payload;
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

async function readMigrateImageFile(file) {
  if (!file) return;
  const lower = String(file.name || '').toLowerCase();
  const isImage = (file.type || '').startsWith('image/') || /\.(png|jpe?g|gif|webp|bmp)$/i.test(lower);
  if (isImage) {
    const token = await decodeMigrateQrFromBlob(file);
    setMigrateStatus(ui.migrateImportStatus, localizedText('已识别二维码'));
    await stageMigrateImportText(token);
    return;
  }
  const text = await file.text();
  await stageMigrateImportText(text);
}

async function pasteMigrateQrImage() {
  setMigrateStatus(ui.migrateImportStatus, localizedText('正在读取剪贴板…'));
  try {
    if (!navigator.clipboard?.read) throw new Error(localizedText('无法读取剪贴板图片'));
    const items = await navigator.clipboard.read();
    for (const item of items) {
      const type = (item.types || []).find((name) => String(name).startsWith('image/'));
      if (!type) continue;
      const blob = await item.getType(type);
      const token = await decodeMigrateQrFromBlob(blob);
      setMigrateStatus(ui.migrateImportStatus, localizedText('已识别二维码'));
      await stageMigrateImportText(token);
      return;
    }
    throw new Error(localizedText('剪贴板上没有图片'));
  } catch (error) {
    setMigrateStatus(ui.migrateImportStatus, error?.message || localizedText('读取失败'), {error: true});
  }
}

function renderLanTransferStatus(transfer) {
  if (!ui.migrateLanStatus) return;
  if (!transfer?.active) {
    ui.migrateLanStatus.hidden = true;
    ui.migrateLanStatus.textContent = '';
    return;
  }
  const mins = Math.max(1, Math.round(Number(transfer.expires_in_seconds || 0) / 60));
  ui.migrateLanStatus.hidden = false;
  ui.migrateLanStatus.textContent = [
    localizedText('同一 Wi‑Fi 内传送已开启（不经公网）'),
    transfer.url || '',
    `${localizedText('约')} ${mins} ${localizedText('分钟后失效')} · ${localizedText('剩余次数')} ${transfer.downloads_left || 0}`,
  ].filter(Boolean).join('\n');
}

async function refreshLanTransferStatus() {
  if (!api?.lan_migrate_transfer_status || migrateLanPollPending) return;
  const timer = migrateLanPollTimer;
  migrateLanPollPending = true;
  try {
    const result = await api.lan_migrate_transfer_status();
    if (timer !== migrateLanPollTimer) return;
    renderLanTransferStatus(result?.transfer);
    if (!result?.transfer?.active && migrateLanPollTimer) {
      clearInterval(migrateLanPollTimer);
      migrateLanPollTimer = 0;
    }
  } catch (_) {} finally {
    migrateLanPollPending = false;
  }
}

async function startLanMigrateTransfer() {
  if (!api?.start_lan_migrate_transfer) {
    showToast(localizedText('当前版本不支持同一 Wi‑Fi 内传送'));
    return;
  }
  try {
    const includeSecrets = migrateWantsSecrets();
    const includeKeys = includeSecrets && migrateWantsKeys();
    const passphrase = includeSecrets ? readMigrateExportPassphrase() : '';
    const serverIds = migrateSelectedServerIds();
    if (Array.isArray(serverIds) && serverIds.length === 0) {
      throw new Error(localizedText('请至少选择一台服务器'));
    }
    const result = await api.start_lan_migrate_transfer(
      includeSecrets,
      passphrase,
      includeKeys,
      serverIds,
      migrateWantsPrefs(),
      includeSecrets ? migrateTtlSeconds() : 600,
    );
    if (!result?.ok) throw new Error(localizedText(result?.error || '无法启动同一 Wi‑Fi 内传送'));
    renderLanTransferStatus(result.transfer);
    if (result.token) {
      lastMigrateToken = String(result.token || '');
      lastMigrateFileText = String(result.file_text || '');
      lastMigrateFileName = String(result.file_name || lastMigrateFileName);
      updateMigrateSummary(result.preview || null);
      if (result.qr_eligible && lastMigrateToken) {
        lastMigrateQrReady = drawMigrateQr(lastMigrateToken);
        if (ui.migrateQrWrap) ui.migrateQrWrap.hidden = !lastMigrateQrReady;
      }
    }
    showToast(localizedText('同一 Wi‑Fi 内传送已开启'));
    if (migrateLanPollTimer) clearInterval(migrateLanPollTimer);
    migrateLanPollTimer = setInterval(() => { void refreshLanTransferStatus(); }, 5000);
  } catch (error) {
    showToast(error?.message || localizedText('无法启动同一 Wi‑Fi 内传送'));
  }
}

async function fetchLanMigratePayload() {
  if (!api?.fetch_lan_migrate_payload) return;
  const url = String(ui.migrateLanUrl?.value || '').trim();
  if (!url) {
    setMigrateStatus(ui.migrateImportStatus, localizedText('请粘贴接收链接'), {error: true});
    return;
  }
  setMigrateStatus(ui.migrateImportStatus, localizedText('正在接收…'));
  try {
    const result = await api.fetch_lan_migrate_payload(url);
    if (!result?.ok) throw new Error(localizedText(result?.error || '无法从同一 Wi‑Fi 接收配置'));
    setMigrateStatus(ui.migrateImportStatus, localizedText('已收到配置'));
    await stageMigrateImportText(result.text || '');
  } catch (error) {
    setMigrateStatus(ui.migrateImportStatus, error?.message || localizedText('无法从同一 Wi‑Fi 接收配置'), {error: true});
  }
}


let migrateQrLibsPromise = null;

function ensureMigrateQrLibs() {
  if (typeof qrcode === 'function' && typeof jsQR === 'function') {
    return Promise.resolve();
  }
  if (migrateQrLibsPromise) return migrateQrLibsPromise;
  const load = (src) => new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-migrate-lib="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === '1') { resolve(); return; }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(src)), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.dataset.migrateLib = src;
    script.onload = () => { script.dataset.loaded = '1'; resolve(); };
    script.onerror = () => reject(new Error(src));
    document.head.appendChild(script);
  });
  migrateQrLibsPromise = Promise.all([
    load('vendor/qrcode.min.js'),
    load('vendor/jsQR.js'),
  ]).catch((error) => {
    migrateQrLibsPromise = null;
    throw error;
  });
  return migrateQrLibsPromise;
}

function ensureMigrateQrForPane(paneId) {
  if (String(paneId) !== 'migrate') return;
  if (!api?.export_migrate_bundle) return;
  syncMigrateSecretFields();
  void ensureMigrateQrLibs().catch(() => {}).then(() => loadMigrateExportTargets()).then(() => {
    if (migrateWantsSecrets()) {
      if (String(ui.migratePassphrase?.value || '').length < 8) {
        clearMigrateQr();
        if (ui.migrateQrWrap) ui.migrateQrWrap.hidden = true;
        setMigrateStatus(ui.migrateExportStatus, localizedText('请先设置保护密码'));
        return;
      }
    }
    void generateMigrateExport();
  });
  void refreshLanTransferStatus();
}


function syncCacheCleanupControls() {
  if (!ui.cacheCleanupInterval || !ui.cacheCleanupEnabled) return;
  ui.cacheCleanupInterval.disabled = !ui.cacheCleanupEnabled.checked;
}

async function runCacheCleanupNow() {
  if (!api?.run_cache_cleanup) {
    showToast('当前版本不支持缓存清理');
    return;
  }
  if (ui.runCacheCleanup) ui.runCacheCleanup.disabled = true;
  try {
    const result = await api.run_cache_cleanup();
    if (!result?.ok) throw new Error(result?.error || '清理未能完成');
    const message = result.message || `已清理 ${result.removed_items || 0} 项，约释放 ${result.freed_mb || 0} MB`;
    if (ui.cacheCleanupStatus) {
      ui.cacheCleanupStatus.textContent = message;
      ui.cacheCleanupStatus.dataset.locked = '1';
    }
    showToast(message);
  } catch (error) {
    showToast(error.message || String(error));
  } finally {
    if (ui.runCacheCleanup) ui.runCacheCleanup.disabled = false;
  }
}

function whatsNewLanguage() {
  return (window.VRAMRadarI18n?.language || currentProfile?.ui_language || 'zh-CN') === 'en' ? 'en' : 'zh';
}

function normalizeWhatsNew(notes) {
  if (!notes || typeof notes !== 'object' || !notes.show) return null;
  const version = String(notes.version || '').replace(/^v/, '').trim();
  if (!version) return null;
  const en = Array.isArray(notes.en) ? notes.en.map(item => String(item || '').trim()).filter(Boolean) : [];
  const zh = Array.isArray(notes.zh) ? notes.zh.map(item => String(item || '').trim()).filter(Boolean) : [];
  if (!en.length || !zh.length) return null;
  return {show: true, version, en, zh};
}

function openWhatsNewDialog(notes) {
  const normalized = normalizeWhatsNew(notes);
  if (!normalized || !ui.whatsNewDialog) return false;
  if (ui.dialog?.open || ui.aliasChoiceDialog?.open) return false;
  if (whatsNewPromptedVersion === normalized.version && ui.whatsNewDialog.open) return false;
  if (whatsNewPromptedVersion === normalized.version && !ui.whatsNewDialog.open) {
    // Already shown this session; wait for dismiss persistence on the next launch.
    return false;
  }
  const lang = whatsNewLanguage();
  const lines = lang === 'en' ? normalized.en : normalized.zh;
  if (ui.whatsNewTitle) {
    ui.whatsNewTitle.textContent = localizedText('新功能');
  }
  if (ui.whatsNewDescription) {
    ui.whatsNewDescription.textContent = normalized.version
      ? `VRAM Radar ${normalized.version}`
      : 'VRAM Radar';
  }
  if (ui.whatsNewList) {
    ui.whatsNewList.replaceChildren(
      ...lines.map(text => {
        const item = document.createElement('li');
        item.textContent = text;
        return item;
      }),
    );
  }
  whatsNewActiveVersion = normalized.version;
  whatsNewPromptedVersion = normalized.version;
  if (!ui.whatsNewDialog.open) ui.whatsNewDialog.showModal();
  window.VRAMRadarI18n?.localizeTree?.(ui.whatsNewDialog);
  return true;
}

async function dismissWhatsNewDialog() {
  const version = whatsNewActiveVersion || whatsNewPromptedVersion;
  if (ui.whatsNewDialog?.open) ui.whatsNewDialog.close();
  whatsNewActiveVersion = '';
  if (!version || !api?.dismiss_whats_new) return;
  try {
    await api.dismiss_whats_new(version);
  } catch (_error) {
    // Dismissal is best-effort; the next offer check still uses local session guard.
  }
}

async function maybeShowPendingWhatsNew() {
  if (!api?.pending_whats_new) return;
  try {
    const result = await api.pending_whats_new();
    if (result?.ok && result.offer && result.whats_new) {
      openWhatsNewDialog(result.whats_new);
    }
  } catch (_error) {
    // Ignore; update checks remain independent.
  }
}

function scheduleUpdateCheck(delayMilliseconds) {
  clearTimeout(updateCheckTimer);
  const delay = Math.max(0, Number(delayMilliseconds) || 0);
  nextUpdateCheckAt = Date.now() + delay;
  updateCheckTimer = setTimeout(() => {
    void checkForUpdates();
  }, delay);
}

function showUpdateCheckFailure(message = '暂时无法连接 GitHub', interactive = false) {
  if (!updateAvailableShown) {
    ui.updateNotice.replaceChildren();
    ui.updateNotice.hidden = true;
  }
  if (interactive) {
    const reason = localizedText(message || '暂时无法连接 GitHub');
    ui.updateCheckStatus.textContent = reason;
    showToast(reason);
  }
}

async function checkForUpdates({interactive = false} = {}) {
  if (!api?.check_for_updates) return;
  if (updateCheckInFlight) {
    if (interactive) showToast('正在检查更新');
    return;
  }
  updateCheckInFlight = true;
  if (interactive) {
    ui.checkForUpdates.disabled = true;
    ui.updateCheckStatus.textContent = '正在检查更新…';
  }
  lastUpdateCheckAt = Date.now();
  try {
    const result = await api.check_for_updates();
    if (result?.ok && result.update_available) {
      latestUpdateAction = result.update_action || 'browser';
      latestUpdateActionReason = String(result.update_action_reason || '');
    }
    if (result?.notifications && currentSnapshot) {
      currentSnapshot.notifications = result.notifications;
      currentSnapshot.task_completion_alerts = result.task_completion_alerts;
      renderTaskAlertIndicator(currentSnapshot);
    }
    if (!result?.ok) {
      showUpdateCheckFailure(result?.error, interactive);
      updateCheckFailures += 1;
      scheduleUpdateCheck(updateRetryDelay(updateCheckFailures, result?.code));
      return;
    }
    if (!result.update_available) {
      updateAvailableShown = false;
      ui.updateNotice.classList.remove('update-check-failed');
      ui.updateNotice.hidden = true;
      if (interactive) showToast(`当前已是最新版本 ${result.current_version}`);
      if (interactive) {
        ui.updateCheckStatus.textContent = `已是最新版本 ${result.current_version}`;
        window.setTimeout(() => {
          if (!updateCheckInFlight) ui.updateCheckStatus.textContent = '发现新版本后会进入通知中心';
        }, 4000);
      }
      updateCheckFailures = 0;
      scheduleUpdateCheck(UPDATE_CHECK_INTERVAL_MS);
      return;
    }
    updateAvailableShown = true;
    ui.updateNotice.classList.remove('update-check-failed');
    ui.updateNotice.replaceChildren();
    ui.updateNotice.hidden = true;
    if (interactive) ui.updateCheckStatus.textContent = `发现新版本 ${result.latest_version}`;
    if (result.whats_new_offer && result.whats_new) {
      openWhatsNewDialog(result.whats_new);
    }
    updateCheckFailures = 0;
    scheduleUpdateCheck(UPDATE_CHECK_INTERVAL_MS);
  } catch (error) {
    showUpdateCheckFailure(error?.message, interactive);
    updateCheckFailures += 1;
    const message = String(error?.message || '');
    const code = /超时|timeout/i.test(message) ? 'update_timeout' : undefined;
    scheduleUpdateCheck(updateRetryDelay(updateCheckFailures, code));
  } finally {
    updateCheckInFlight = false;
    if (interactive) ui.checkForUpdates.disabled = false;
  }
}

async function installLatestUpdate(button) {
  if (latestUpdateAction === 'browser') {
    const fallbackHint = updateBrowserFallbackLabel();
    const reason = String(latestUpdateActionReason || '').trim();
    const explanation = reason
      ? `${fallbackHint}\n${localizedText('将打开 GitHub 发布页下载安装包')}`
      : fallbackHint;
    if (!window.confirm(localizedText(explanation))) return;
    if (api?.open_latest_release) await api.open_latest_release();
    showToast(fallbackHint);
    return;
  }
  const explanation = latestUpdateAction === 'one_click'
    ? '将从官方 GitHub Release 下载并校验安装包。校验成功后应用会关闭、安装并自动重启；失败时保留当前版本。是否继续？'
    : '将从官方 GitHub Release 下载并校验更新包。校验成功后会在 Finder 中显示，仍需手动替换应用。是否继续？';
  if (!window.confirm(localizedText(explanation))) return;
  latestUpdateProgress = {state: 'running', phase: 'checking', percent: null, message: ''};
  renderNotificationCenter(currentSnapshot);
  try {
    if (api?.start_latest_update && api?.get_update_progress) {
      const result = await api.start_latest_update();
      if (!result?.ok) throw new Error(result?.error || '更新操作未完成');
      latestUpdateProgress = result;
      renderNotificationCenter(currentSnapshot);
      scheduleUpdateProgressPoll(0);
      return;
    }
    const result = await api.install_latest_update();
    latestUpdateProgress = result?.ok
      ? {state: 'completed', phase: result.scheduled ? 'scheduled' : 'completed', percent: 100, message: result.message || ''}
      : {state: 'failed', phase: 'failed', percent: null, message: result?.error || '更新操作未完成'};
    renderNotificationCenter(currentSnapshot);
    showToast(localizedText(result?.message || result?.error || '更新操作未完成'));
  } catch (error) {
    latestUpdateProgress = {state: 'failed', phase: 'failed', percent: null, message: error?.message || '更新失败，当前版本未被修改'};
    renderNotificationCenter(currentSnapshot);
    showToast(localizedText(error?.message || '更新失败，当前版本未被修改'));
  }
}

function scheduleUpdateProgressPoll(delay = 300) {
  window.clearTimeout(updateProgressPollTimer);
  updateProgressPollTimer = window.setTimeout(() => void pollUpdateProgress(), delay);
}

async function pollUpdateProgress() {
  if (!api?.get_update_progress) return;
  try {
    const status = await api.get_update_progress();
    if (!status?.ok) throw new Error(status?.error || '无法读取更新进度');
    latestUpdateProgress = status;
    renderNotificationCenter(currentSnapshot);
    if (status.state === 'running') {
      scheduleUpdateProgressPoll();
      return;
    }
    showToast(localizedText(status.message || updateProgressLabel(status) || '更新操作已结束'));
  } catch (error) {
    latestUpdateProgress = {state: 'failed', phase: 'failed', percent: null, message: error?.message || '无法读取更新进度'};
    renderNotificationCenter(currentSnapshot);
    showToast(localizedText(latestUpdateProgress.message));
  }
}

async function toggleTaskCompletionWatch(button) {
  if (!api?.set_task_completion_watch) return;
  const nextWatched = button.classList.contains('remove-task-watch')
    ? false
    : button.getAttribute('aria-pressed') !== 'true';
  button.disabled = true;
  try {
    const result = await api.set_task_completion_watch(
      button.dataset.serverId,
      button.dataset.taskKey,
      button.dataset.taskKind,
      button.dataset.taskId,
      button.dataset.taskLabel,
      nextWatched,
      button.dataset.taskOwner || '',
      button.dataset.taskOwnerScope || 'unknown',
    );
    if (!result?.ok) throw new Error(result?.error || '提醒设置保存失败');
    acceptProfile(result.profile);
    if (currentSnapshot) render(currentSnapshot);
    showToast(nextWatched ? '已单独关注该任务，结束时会提醒' : '已取消该任务的单独提醒');
  } catch (error) {
    showToast(error.message || String(error));
    button.disabled = false;
  }
}

async function clearTaskCompletionWatches(button) {
  if (!api?.clear_task_completion_watches) return;
  button.disabled = true;
  try {
    const result = await api.clear_task_completion_watches();
    if (!result?.ok) throw new Error(result?.error || '无法移除关注任务');
    acceptProfile(result.profile);
    if (currentSnapshot) render(currentSnapshot);
    showToast('已移除全部单独关注任务');
  } catch (error) {
    showToast(error.message || String(error));
    button.disabled = false;
  }
}

async function markAllNotificationsRead() {
  if (!currentSnapshot?.notifications) return;
  if (api?.mark_notifications_read) await api.mark_notifications_read();
  else if (api?.mark_task_completion_alerts_read) await api.mark_task_completion_alerts_read();
  currentSnapshot.notifications.unread_count = 0;
  currentSnapshot.notifications.read_sequence = currentSnapshot.notifications.latest_sequence || 0;
  if (currentSnapshot.task_completion_alerts) currentSnapshot.task_completion_alerts.unread_count = 0;
  renderTaskAlertIndicator(currentSnapshot);
}

async function clearAllNotifications() {
  if (!currentSnapshot?.notifications || !api?.clear_notifications) return;
  ui.clearNotifications.disabled = true;
  try {
    const result = await api.clear_notifications();
    if (!result?.ok) throw new Error(result?.error || '清空通知失败');
    const latestSequence = Number(result.latest_sequence ?? currentSnapshot.notifications.latest_sequence ?? 0);
    currentSnapshot.notifications.events = [];
    currentSnapshot.notifications.unread_count = 0;
    currentSnapshot.notifications.latest_sequence = latestSequence;
    currentSnapshot.notifications.read_sequence = latestSequence;
    if (currentSnapshot.task_completion_alerts) {
      currentSnapshot.task_completion_alerts.events = [];
      currentSnapshot.task_completion_alerts.unread_count = 0;
      currentSnapshot.task_completion_alerts.latest_sequence = latestSequence;
    }
    renderTaskAlertIndicator(currentSnapshot);
    renderNotificationCenter(currentSnapshot);
    showToast(localizedText('通知已清空'));
  } catch (error) {
    showToast(localizedText(error.message || String(error)));
    renderNotificationCenter(currentSnapshot);
  }
}

async function setNotificationCenterOpen(open) {
  ui.notificationCenter.hidden = !open;
  ui.taskAlertIndicator.setAttribute('aria-expanded', String(open));
  if (open) {
    renderNotificationCenter(currentSnapshot);
    if (Number(currentSnapshot?.notifications?.unread_count || 0) > 0) {
      await markAllNotificationsRead();
    }
  }
}

async function initialize() {
  api = window.pywebview.api;
  try {
    await loadApplication();
    // Feature-release notes (if the installed build opted in) before the
    // background update poll, so a post-install card is not raced away.
    await maybeShowPendingWhatsNew();
    // Do not compete with first paint and the initial SSH snapshot for DNS,
    // TLS and bridge workers. Update transport is independent and may start
    // only after the dashboard has completed its local initialization path.
    void checkForUpdates();
  } catch (error) {
    ui.notice.hidden = false;
    ui.notice.textContent = `应用初始化失败：${error.message || String(error)}`;
  }
}

function scheduleRefresh() {
  clearInterval(refreshTimer);
  const seconds = currentProfile?.refresh_seconds || 15;
  // Hidden window: keep alerts alive but wake less often (CPU / battery).
  const intervalSeconds = document.hidden ? Math.max(seconds, 60) : seconds;
  refreshTimer = setInterval(() => {
    if (document.hidden && api?.request_background_refresh) {
      refreshDeferredWhileHidden = true;
      void api.request_background_refresh().catch(() => {});
      return;
    }
    void refresh(false);
  }, intervalSeconds * 1000);
}

document.addEventListener('click', event => {
  const favoritesSummaryStrip = event.target.closest('#favorites-summary-strip');
  if (favoritesSummaryStrip) {
    serverNavigatorFilter = 'favorites';
    if (currentSnapshot) {
      renderServerNavigator(currentSnapshot.servers);
      renderFavoritesSummaryStrip(currentSnapshot);
    }
    return;
  }
  const favoriteGpuOnlyToggle = event.target.closest('.toggle-favorite-gpu-only');
  if (favoriteGpuOnlyToggle) {
    const serverId = favoriteGpuOnlyToggle.dataset.serverId;
    if (serverId) {
      favoriteGpuOnlyViewByServer.set(serverId, !favoriteGpuOnlyViewByServer.get(serverId));
      renderedServerCardSignatures.delete(serverId);
      if (currentSnapshot) render(currentSnapshot);
    }
    return;
  }
  const notificationJump = event.target.closest('.notification-item.notification-jump');
  if (notificationJump && !event.target.closest('.install-latest-update, .notification-actions, button')) {
    focusNotificationTarget(notificationJump);
    return;
  }
  const serverNavigatorFilterButton = event.target.closest('[data-server-navigator-filter]');
  if (serverNavigatorFilterButton) {
    serverNavigatorFilter = serverNavigatorFilterButton.dataset.serverNavigatorFilter;
    if (currentSnapshot) {
      renderServerNavigator(currentSnapshot.servers);
      renderFavoritesSummaryStrip(currentSnapshot);
    }
    return;
  }
  if (event.target.closest('.server-navigator-favorite, .favorite-server')) {
    // Favorites are siblings of the item button; let the favorite handler run.
  } else {
    const serverNavigatorItem = event.target.closest('.server-navigator-item');
    const serverNavigatorEntry = event.target.closest('.server-navigator-entry');
    const jumpId = serverNavigatorItem?.dataset?.serverId || serverNavigatorEntry?.dataset?.serverId;
    if (jumpId) {
      navigateToServer(jumpId);
      return;
    }
  }
  const locationHome = event.target.closest('.server-location-home');
  if (locationHome) {
    scrollServerCardUnderTitlebar(locationHome.dataset.serverId || activeServerId);
    return;
  }
  const serverCard = event.target.closest('.server-card');
  if (serverCard) setActiveServer(serverCard.dataset.serverId);
  const copyButton = event.target.closest('.copy-command');
  if (copyButton) void copyCommand(copyButton);
  const setupTerminal = event.target.closest('.open-setup-terminal');
  if (setupTerminal) void openSetupTerminal(setupTerminal.dataset.platform);
  const contextCopy = event.target.closest('[data-copy-value]');
  if (contextCopy) void copyContextValue(contextCopy);
  const copySsh = event.target.closest('.copy-server-ssh');
  if (copySsh) void copyServerSshCommand(copySsh.dataset.serverId);
  const favoriteGpu = event.target.closest('.favorite-gpu');
  if (favoriteGpu) {
    void setFavoriteGpu(favoriteGpu.dataset.serverId, favoriteGpu.dataset.gpuIndex);
    return;
  }
  const collapseModules = event.target.closest('.collapse-server-modules');
  if (collapseModules) {
    collapseServerModules(collapseModules.dataset.serverId);
    return;
  }
  const pinServer = event.target.closest('.pin-server');
  if (pinServer) {
    void setPinnedServer(pinServer.dataset.serverId);
    return;
  }
  const favorite = event.target.closest('.favorite-server');
  if (favorite) void setFavoriteServer(favorite.dataset.serverId);
  const toggleServer = event.target.closest('.toggle-server-monitoring');
  if (toggleServer) void setServerEnabled(toggleServer.dataset.serverId, !serverIsEnabled(toggleServer.dataset.serverId));
  const openTerminal = event.target.closest('.open-terminal');
  if (openTerminal) void openServerTerminal(openTerminal.dataset.serverId);
  const copyDiagnostics = event.target.closest('.copy-server-diagnostics');
  if (copyDiagnostics) void copyRedactedDiagnostics(copyDiagnostics.dataset.serverId);
  if (event.target.closest('.open-logs')) void openLogsDirectory();
  const loadCluster = event.target.closest('.load-cluster-nodes');
  if (loadCluster) void loadClusterNodes(loadCluster.dataset.serverId, 0);
  const clusterPage = event.target.closest('.cluster-node-page');
  if (clusterPage) void loadClusterNodes(clusterPage.dataset.serverId, Number(clusterPage.dataset.pageOffset));
  const savedView = event.target.closest('[data-apply-saved-view]');
  if (savedView) {
    const entry = savedViewEntries().find(view => view.name === savedView.dataset.applySavedView);
    if (entry) applyResourceCriteria(entry.criteria);
  }
  const deleteView = event.target.closest('[data-delete-saved-view]');
  if (deleteView) void deleteSavedView(deleteView.dataset.deleteSavedView);
  if (event.target.closest('.open-settings')) openSettings({onboarding: !currentProfile?.servers?.length});
  const installUpdate = event.target.closest('.install-latest-update');
  if (installUpdate) void installLatestUpdate(installUpdate);
  const taskWatch = event.target.closest('.task-watch-toggle, .remove-task-watch');
  if (taskWatch) void toggleTaskCompletionWatch(taskWatch);
  const clearTaskWatches = event.target.closest('.clear-task-watches');
  if (clearTaskWatches) void clearTaskCompletionWatches(clearTaskWatches);
  const retry = event.target.closest('.retry-server');
  if (retry) refresh(true, retry.dataset.serverId);
  const retryDirectory = event.target.closest('.retry-directory');
  if (retryDirectory) void loadDirectoryTree(retryDirectory.dataset.serverId, true);
  const refreshDirectory = event.target.closest('.refresh-directory');
  if (refreshDirectory) {
    void loadDirectoryTree(
      refreshDirectory.dataset.serverId,
      true,
      refreshDirectory.dataset.directoryPath || null,
    );
  }
  const loadDirectoryMore = event.target.closest('.load-directory-more');
  if (loadDirectoryMore) void loadDirectoryTree(loadDirectoryMore.dataset.serverId, false, loadDirectoryMore.dataset.directoryPath);
  const pinDirectory = event.target.closest('.pin-directory');
  if (pinDirectory) void pinDefaultDirectory(pinDirectory.dataset.serverId, pinDirectory.dataset.directoryPath);
  const resetDirectory = event.target.closest('.reset-directory-default');
  if (resetDirectory) void resetDefaultDirectory(resetDirectory.dataset.serverId);
  const expandDirectories = event.target.closest('.expand-loaded-directories');
  if (expandDirectories) expandLoadedDirectories(expandDirectories.dataset.serverId);
  const dismissNoticeButton = event.target.closest('.dismiss-notice');
  if (dismissNoticeButton) void dismissNotice(dismissNoticeButton.dataset.noticeCode);
  if (event.target.closest('.retry-all')) refresh(true);
  if (
    !ui.notificationCenter.hidden
    && !event.target.closest('#notification-center')
    && !event.target.closest('#task-alert-indicator')
  ) void setNotificationCenterOpen(false);
});
document.addEventListener('focusin', event => {
  const serverCard = event.target.closest?.('.server-card');
  if (serverCard) setActiveServer(serverCard.dataset.serverId);
});
document.addEventListener('click', event => {
  const summary = event.target.closest?.('details > summary');
  if (!summary || event.defaultPrevented) return;
  if (event.target.closest('button, a, input, label')) return;
  const details = summary.parentElement;
  if (!(details instanceof HTMLDetailsElement)) return;
  if (!details.open) userExpandedDetails.add(details);
  if (!details.matches('.cluster-module')) return;
  bumpViewportScrollGeneration();
  // Sticky <summary> hit-testing is unreliable in Chromium/WebView2; toggle once ourselves.
  event.preventDefault();
  const collapsing = details.open;
  const anchorTop = collapsing ? summary.getBoundingClientRect().top : null;
  details.open = !details.open;
  if (collapsing) {
    requestAnimationFrame(() => {
      if (!details.isConnected) return;
      preserveClusterCollapseAnchor(summary, anchorTop);
      updateStuckChrome();
    });
  }
}, true);
document.addEventListener('toggle', event => {
  const userExpanded = userExpandedDetails.delete(event.target);
  if (event.target.dataset?.bulkDisclosure === 'true') {
    const detail = event.target;
    // Keep the marker through the first paint so reconcile rebuilds do not
    // replay detail-enter opacity/transform on every monitoring tick.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (detail.isConnected) delete detail.dataset.bulkDisclosure;
      });
    });
    return;
  }
  if (ui.dashboardContent.contains(event.target)) dashboardDisclosureMode = 'default';
  const cluster = event.target.closest?.('.cluster-module');
  if (cluster && event.target === cluster) {
    const key = `${cluster.dataset.serverId}:${cluster.dataset.module || 'module'}`;
    if (cluster.open) {
      openClusters.add(key);
      openClusters.delete(`${key}:closed`);
      rememberOpenedClusterModule(cluster);
    } else {
      openClusters.delete(key);
      openClusters.add(`${key}:closed`);
    }
    if (cluster.open && userExpanded) {
      const generation = beginExpandFollowScroll();
      if (generation) {
        afterExpandLayout(() => {
          if (generation !== viewportScrollGeneration) return;
          if (!cluster.isConnected || !cluster.open) return;
          // Expand-top: after layout settles, force scroll so the expanded summary
          // sits at usable viewport top under sticky titlebar + stuck server head.
          forceScrollExpandedClusterToTop(cluster, generation);
        }, generation);
      }
    } else {
      updateLocationStrip();
    }
    if (cluster.open && cluster.dataset.module === 'account-directory') {
      void loadDirectoryTree(cluster.dataset.serverId);
    }
    if (cluster.open && cluster.dataset.module === 'cluster-nodes') {
      const page = clusterNodePageState(cluster.dataset.serverId);
      if (page.status === 'idle') void loadClusterNodes(cluster.dataset.serverId, 0);
    }
  }
  const processCommand = event.target.matches?.('.process-command-details') ? event.target : null;
  if (processCommand && event.target === processCommand) {
    const key = processCommandKey(
      processCommand.dataset.serverId,
      {pid: processCommand.dataset.processPid, started_at: processCommand.dataset.processStarted},
    );
    if (processCommand.open) openProcessCommands.add(key);
    else openProcessCommands.delete(key);
  }
  const group = event.target.matches?.('[data-task-group]') ? event.target : null;
  if (group && event.target === group) {
    const key = `${group.dataset.serverId}:${group.dataset.taskModule || 'cluster-tasks'}:${group.dataset.taskGroup}`;
    if (group.open) {
      openTaskGroups.add(key);
      openTaskGroups.delete(`${key}:closed`);
      // Job/task-group expand under a server: force first line into primary view.
      const generation = userExpanded ? beginExpandFollowScroll() : 0;
      if (generation) {
        afterExpandLayout(() => {
          if (generation !== viewportScrollGeneration) return;
          if (!group.isConnected || !group.open) return;
          forceScrollExpandedClusterToTop(group, generation);
        }, generation);
      }
    } else {
      openTaskGroups.delete(key);
      openTaskGroups.add(`${key}:closed`);
    }
  }
  const directoryNode = event.target.matches?.('[data-directory-path]') ? event.target : null;
  if (directoryNode && event.target === directoryNode) {
    const key = `${directoryNode.dataset.serverId}:${directoryNode.dataset.directoryPath}`;
    if (directoryNode.open) {
      openDirectoryNodes.add(key);
      const state = directoryTrees.get(directoryNode.dataset.serverId);
      if (state?.loadedRoots?.has(directoryNode.dataset.directoryPath)) {
        void loadDirectoryTree(
          directoryNode.dataset.serverId,
          false,
          directoryNode.dataset.directoryPath,
        );
      } else if (!patchDirectoryNodeChildren(directoryNode)) {
        repaintDirectory(directoryNode.dataset.serverId);
      }
    } else {
      openDirectoryNodes.delete(key);
      if (!releaseDirectoryNodeChildren(directoryNode)) {
        repaintDirectory(directoryNode.dataset.serverId);
      }
    }
  }
  const contextNote = event.target.matches?.('[data-context-note]') ? event.target : null;
  if (contextNote && event.target === contextNote) {
    const key = `${contextNote.dataset.serverId}:${contextNote.dataset.contextNote}`;
    if (contextNote.open) openContextNotes.add(key);
    else openContextNotes.delete(key);
  }
}, true);
document.addEventListener('submit', event => {
  const form = event.target.closest?.('.cluster-node-filters');
  if (!form) return;
  event.preventDefault();
  const values = new FormData(form);
  void loadClusterNodes(form.dataset.serverId, 0, {
    query: String(values.get('query') || '').trim(),
    gpuType: String(values.get('gpuType') || '').trim(),
    partition: String(values.get('partition') || '').trim(),
    onlyAvailable: values.get('onlyAvailable') === 'on',
    issuesOnly: values.get('issuesOnly') === 'on',
    revision: null,
  });
});
ui.refresh.addEventListener('click', () => refresh(true));
ui.monitoringToggle.addEventListener('click', toggleMonitoringPaused);
ui.recommend.addEventListener('click', updateRecommendation);
[ui.requiredGpuCount, ui.requiredMemory, ui.preferredGpu, ui.preferredPartition].forEach(control => {
  control.addEventListener('input', () => {
    clearRecommendation();
    scheduleResourceWatchEvaluation();
  });
});
[ui.requireSameNode, ui.recommendationLimit].forEach(control => {
  control.addEventListener('change', () => {
    clearRecommendation();
    scheduleResourceWatchEvaluation();
  });
});
ui.resourceWatchEnabled.addEventListener('change', () => {
  resourceWatchCriteriaRevision += 1;
  resourceWatchMatched = false;
  clearTimeout(resourceWatchDebounceTimer);
  if (ui.resourceWatchEnabled.checked) {
    ui.resourceWatchStatus.textContent = '正在检查条件';
    void evaluateResourceWatch();
  } else {
    ui.resourceWatchStatus.textContent = '';
  }
});
ui.saveView.addEventListener('click', saveCurrentView);
ui.copyDiagnostics.addEventListener('click', () => copyRedactedDiagnostics());
ui.openLogsDirectory.addEventListener('click', openLogsDirectory);
ui.checkForUpdates.addEventListener('click', () => void checkForUpdates({interactive: true}));
ui.cacheCleanupEnabled?.addEventListener('change', syncCacheCleanupControls);
ui.runCacheCleanup?.addEventListener('click', () => { void runCacheCleanupNow(); });
ui.migrateIncludeSecrets?.addEventListener('change', () => {
  syncMigrateSecretFields();
  void generateMigrateExport();
});
ui.migrateIncludeKeys?.addEventListener('change', () => {
  syncMigrateSecretFields();
  void generateMigrateExport();
});
ui.migrateIncludePrefs?.addEventListener('change', () => { void generateMigrateExport(); });
ui.migrateTtl?.addEventListener('change', () => {
  if (migrateWantsSecrets()) void generateMigrateExport();
});
ui.migrateSelectAll?.addEventListener('click', () => setMigrateServerSelection(true));
ui.migrateSelectNone?.addEventListener('click', () => setMigrateServerSelection(false));
const remakeMigrateQr = () => {
  if (!migrateWantsSecrets()) return;
  void generateMigrateExport();
};
ui.migratePassphrase?.addEventListener('change', remakeMigrateQr);
ui.migratePassphraseConfirm?.addEventListener('change', remakeMigrateQr);
ui.migrateCopyImage?.addEventListener('click', async () => {
  if (!lastMigrateQrReady) {
    await generateMigrateExport();
  }
  const ok = await copyMigrateQrImage();
  showToast(ok ? localizedText('已复制二维码') : localizedText('复制失败'));
});
ui.migrateSaveImage?.addEventListener('click', async () => {
  if (!lastMigrateQrReady) {
    await generateMigrateExport();
  }
  const ok = await saveMigrateQrImage();
  showToast(ok ? localizedText('已保存图片') : localizedText('保存失败'));
});
ui.migrateExportFile?.addEventListener('click', () => {
  if (lastMigrateFileText) {
    downloadMigrateFile(lastMigrateFileName, lastMigrateFileText);
    showToast(localizedText('已保存文件'));
    return;
  }
  void generateMigrateExport({forceFile: true});
});
ui.migrateLanStart?.addEventListener('click', () => { void startLanMigrateTransfer(); });
ui.migrateLanFetch?.addEventListener('click', () => { void fetchLanMigratePayload(); });
ui.migratePasteImage?.addEventListener('click', () => { void pasteMigrateQrImage(); });
ui.migrateImportConfirm?.addEventListener('click', () => { void confirmMigrateImport(); });
ui.migrateImportFile?.addEventListener('change', async (event) => {
  const file = event.target?.files?.[0];
  try {
    await readMigrateImageFile(file);
  } catch (error) {
    setMigrateStatus(ui.migrateImportStatus, error?.message || localizedText('读取失败'), {error: true});
  } finally {
    event.target.value = '';
  }
});

ui.taskAlertIndicator.addEventListener('click', () => {
  void setNotificationCenterOpen(ui.notificationCenter.hidden);
});
ui.markNotificationsRead.addEventListener('click', () => void markAllNotificationsRead());
ui.clearNotifications.addEventListener('click', () => void clearAllNotifications());
ui.uiZoomOut?.addEventListener('click', () => nudgeUiZoom(-UI_ZOOM_STEP));
ui.uiZoomIn?.addEventListener('click', () => nudgeUiZoom(UI_ZOOM_STEP));
ui.uiZoomReset?.addEventListener('click', () => applyUiZoom(1, {announce: true}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !ui.notificationCenter.hidden) {
    void setNotificationCenterOpen(false);
    ui.taskAlertIndicator.focus();
  }
  if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
  const target = event.target;
  if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return;
  const key = event.key;
  if (key === '=' || key === '+' || key === 'Add') {
    event.preventDefault();
    nudgeUiZoom(UI_ZOOM_STEP);
  } else if (key === '-' || key === '_' || key === 'Subtract') {
    event.preventDefault();
    nudgeUiZoom(-UI_ZOOM_STEP);
  } else if (key === '0' || key === 'Digit0' || key === 'Numpad0') {
    event.preventDefault();
    applyUiZoom(1, {announce: true});
  }
});
document.addEventListener('wheel', event => {
  if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
  event.preventDefault();
  nudgeUiZoom(event.deltaY < 0 ? UI_ZOOM_STEP : -UI_ZOOM_STEP);
}, {passive: false});
ui.language.addEventListener('change', () => {
  // Preview only the open Settings dialog; a full document TreeWalker janks the
  // main dashboard behind the modal. Closing (or saving) applies the real language.
  if (ui.dialog?.open) window.VRAMRadarI18n?.setLanguage(ui.language.value, {root: ui.dialog});
  else window.VRAMRadarI18n?.setLanguage(ui.language.value);
  if (currentSnapshot) renderNotificationCenter(currentSnapshot);
});
ui.favoriteAlertEnabled.addEventListener('change', () => {
  ui.favoriteAlertMinMemory.disabled = !ui.favoriteAlertEnabled.checked;
});
ui.editorSearch.addEventListener('input', () => {
  syncVisibleServerDrafts();
  settingsServerQuery = ui.editorSearch.value;
  settingsServerPageOffset = 0;
  renderServerEditorPage();
});
ui.editorPreviousPage.addEventListener('click', () => {
  syncVisibleServerDrafts();
  settingsServerPageOffset = Math.max(0, settingsServerPageOffset - SERVER_EDITOR_PAGE_SIZE);
  renderServerEditorPage();
});
ui.editorNextPage.addEventListener('click', () => {
  syncVisibleServerDrafts();
  settingsServerPageOffset += SERVER_EDITOR_PAGE_SIZE;
  renderServerEditorPage();
});
ui.serverListPreviousPage.addEventListener('click', () => changeServerFleetPage(-1));
ui.serverListNextPage.addEventListener('click', () => changeServerFleetPage(1));
ui.serverNavigatorSearch.addEventListener('input', () => {
  serverNavigatorQuery = ui.serverNavigatorSearch.value.trim().toLocaleLowerCase();
  scheduleServerNavigatorSearchRender();
});
ui.serverNavigatorDrag.addEventListener('pointerdown', beginServerNavigatorDrag);
ui.serverNavigatorDrag.addEventListener('pointermove', moveServerNavigatorDrag);
ui.serverNavigatorDrag.addEventListener('pointerup', event => finishServerNavigatorDrag(event));
ui.serverNavigatorDrag.addEventListener('pointercancel', event => finishServerNavigatorDrag(event, true));
ui.serverNavigatorDrag.addEventListener('lostpointercapture', event => finishServerNavigatorDrag(event, true));
ui.serverNavigatorDrag.addEventListener('click', () => {
  if (suppressServerNavigatorDragClick) return;
  void persistServerNavigatorSide(serverNavigatorSide === 'left' ? 'right' : 'left');
});
ui.previousServer.addEventListener('click', () => navigateRelativeServer(-1));
ui.nextServer.addEventListener('click', () => navigateRelativeServer(1));
ui.settings.addEventListener('click', () => openSettings({forceNormal: true}));
ui.codexEnabled.addEventListener('change', () => void applyCodexSettings());
ui.startOnboarding.addEventListener('click', () => openSettings({onboarding: true}));
ui.collapseDashboard.addEventListener('click', collapseDashboardDisclosure);
document.getElementById('collapse-settings').addEventListener('click', collapseSettingsDisclosure);
ui.closeSettings.addEventListener('click', () => ui.dialog.close());
ui.cancelSettings.addEventListener('click', () => ui.dialog.close());
ui.onboardingLater.addEventListener('click', () => ui.dialog.close());
ui.dialog.addEventListener('close', () => {
  // Chromium may deliver a close event after callers have already reopened
  // the same dialog.  Never let that stale event discard the new session's
  // drafts or invalidate its discovery request.
  if (ui.dialog.open) return;
  stopQuotaMonitor();
  window.VRAMRadarI18n?.setLanguage(currentProfile?.ui_language || 'zh-CN');
  invalidateServerDiscovery();
  ui.profileSettings?.classList.remove('settings-layout--flat');
  if (ui.settingsNav) ui.settingsNav.hidden = false;
  ui.editorList.replaceChildren();
  settingsServerDrafts = [];
  settingsServerQuery = '';
  settingsServerPageOffset = 0;
  const pending = deferredSnapshotWhileSettings;
  deferredSnapshotWhileSettings = null;
  if (pending) {
    requestAnimationFrame(() => {
      if (!ui.dialog.open) render(pending);
    });
  }
});
ui.onboardingBack.addEventListener('click', () => setOnboardingStep(onboardingStep - 1));
ui.onboardingNext.addEventListener('click', () => setOnboardingStep(onboardingStep + 1));
document.getElementById('add-server').addEventListener('click', addAndFocusServerEditor);
ui.serverMultiSelectToggle?.addEventListener('click', () => {
  setServerMultiSelectMode(!settingsServerMultiSelect);
});
ui.serverMultiSelectDone?.addEventListener('click', () => setServerMultiSelectMode(false));
ui.serverSelectAll?.addEventListener('click', () => setServerDraftSelection(true));
ui.serverSelectNone?.addEventListener('click', () => setServerDraftSelection(false));
ui.serverBatchPause?.addEventListener('click', () => void batchSetSelectedServersEnabled(false));
ui.serverBatchResume?.addEventListener('click', () => void batchSetSelectedServersEnabled(true));
ui.serverBatchRemove?.addEventListener('click', () => batchRemoveSelectedServers());
ui.discoverServerConfig.addEventListener('click', discoverServerConfig);
ui.importServerConfig.addEventListener('click', importServerConfig);
ui.aliasChoiceConfirm?.addEventListener('click', () => { void confirmAliasChoices(); });
ui.aliasChoiceLater?.addEventListener('click', deferAliasChoices);
ui.aliasChoiceClose?.addEventListener('click', deferAliasChoices);
ui.whatsNewConfirm?.addEventListener('click', () => { void dismissWhatsNewDialog(); });
ui.whatsNewClose?.addEventListener('click', () => { void dismissWhatsNewDialog(); });
ui.whatsNewDialog?.addEventListener('cancel', event => {
  event.preventDefault();
  void dismissWhatsNewDialog();
});
ui.form.addEventListener('invalid', event => {
  const collapsedSection = event.target.closest?.('details:not([open])');
  if (collapsedSection) collapsedSection.open = true;
}, true);
ui.form.addEventListener('submit', saveSettings);
function syncStickyLayoutOffsets() {
  const titlebar = document.querySelector('.titlebar');
  if (titlebar) {
    const height = Math.ceil(layoutPxFromViewportRect(titlebar.getBoundingClientRect().height));
    document.documentElement.style.setProperty('--titlebar-height', `${height}px`);
    if (height > 0) cachedTitlebarHeightPx = height;
  } else {
    refreshCachedTitlebarHeight();
  }
  document.querySelectorAll('.server-card').forEach(card => {
    const head = card.querySelector('.server-head');
    if (!head) return;
    setServerHeadHeight(card, head);
  });
}

let stickyLayoutObserver = null;
function observeStickyLayoutTargets() {
  if (!window.ResizeObserver) return;
  if (!stickyLayoutObserver) {
    stickyLayoutObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        if (entry.target.classList.contains('titlebar')) {
          const height = Math.ceil(layoutPxFromViewportRect(entry.target.getBoundingClientRect().height));
          if (height > 0 && height !== cachedTitlebarHeightPx) {
            cachedTitlebarHeightPx = height;
            document.documentElement.style.setProperty('--titlebar-height', `${height}px`);
          }
        }
        else {
          const card = entry.target.closest('.server-card');
          if (card?.isConnected) setServerHeadHeight(card, entry.target);
        }
      }
      scheduleStuckChromeUpdate();
    });
  }
  stickyLayoutObserver.disconnect();
  const titlebar = document.querySelector('.titlebar');
  if (titlebar) stickyLayoutObserver.observe(titlebar);
  document.querySelectorAll('.server-head').forEach(head => stickyLayoutObserver.observe(head));
}

syncStickyLayoutOffsets();
observeStickyLayoutTargets();
for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
  window.addEventListener(type, bumpViewportScrollGeneration, {passive: true, capture: true});
}
window.addEventListener('scroll', () => {
  scheduleServerNavigationSync();
  scheduleStuckChromeUpdate();
  if (isSidebarJumpActive()) scheduleSidebarJumpAssert();
}, {passive: true});
window.addEventListener('resize', () => {
  syncStickyLayoutOffsets();
  scheduleServerNavigationSync();
  scheduleStuckChromeUpdate();
  if (!navigatorResizeState && !navigatorSizeSaving) {
    applyNavigatorSize(currentProfile?.navigator_width || 0, currentProfile?.navigator_height || 0);
    void repairNavigatorSizeIfNeeded(currentProfile);
  }
}, {passive: true});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopQuotaMonitor();
  else if (ui.dialog.open) void pollQuotaMonitor();
  scheduleRefresh();
  if (!document.hidden) {
    scheduleDirectoryFreshnessValidation();
    if (refreshDeferredWhileHidden) {
      refreshDeferredWhileHidden = false;
      void refresh(false);
    }
  }
});
window.addEventListener('focus', () => {
  // Do not cut short an in-progress backoff (timeouts / rate limits).
  if (nextUpdateCheckAt && Date.now() < nextUpdateCheckAt) return;
  if (Date.now() - lastUpdateCheckAt >= UPDATE_CHECK_ON_FOCUS_AFTER_MS) {
    void checkForUpdates();
  }
});
window.addEventListener('pywebviewready', initialize, {once: true});

document.addEventListener('toggle', () => scheduleStuckChromeUpdate(), true);

pinnedServerIds = loadPinnedFromStorage();

applyUiZoom(loadUiZoomPreference(), {persist: false});
