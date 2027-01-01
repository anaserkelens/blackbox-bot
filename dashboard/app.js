const loginView = document.querySelector('#login-view');
const dashboardView = document.querySelector('#dashboard-view');
const dashboardTopbar = document.querySelector('.topbar');
const dashboardSidebar = document.querySelector('.dashboard-tabs');
const serverNavigation = document.getElementById('server-navigation');
const navigationToggle = document.querySelector('.nav-toggle');
const channelSelection = document.querySelector('.channel-selection');
const compactScreen = window.matchMedia('(max-width: 1080px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const switcher = document.getElementById('channel-switcher');
const quickSwitch = document.getElementById('quick-switch');
const loginError = document.querySelector('#login-error');
const discordLoginWrap = document.querySelector('#discord-login-wrap');
const discordLoginButton = document.querySelector('#discord-login-button');
const discordLoginStatus = document.querySelector('#discord-login-status');
const apiStatus = document.querySelector('#api-status');
const logoutButton = document.querySelector('#logout');
const botStatus = document.querySelector('#bot-status');
const dashboardClock = document.querySelector('#dashboard-clock');
const sessionAvatar = document.querySelector('#session-avatar');
const sessionName = document.querySelector('#session-name');
const sessionRole = document.querySelector('#session-role');
const notificationTrigger = document.querySelector('#notification-trigger');
const notificationBadge = document.querySelector('#notification-badge');
const notificationCenter = document.querySelector('#notification-center');
const notificationCenterList = document.querySelector('#notification-center-list');
const notificationCenterSummary = document.querySelector('#notification-center-summary');
const notificationCloseButtons = [...document.querySelectorAll('[data-notification-close]')];
const markNotificationsReadButton = document.querySelector('#mark-notifications-read');
const overviewStateLine = document.querySelector('#overview-state-line');
const overviewJoinsList = document.querySelector('#ov-joins-list');
const overviewJoinsCount = document.querySelector('#ov-joins-count');
const overviewNotice = document.querySelector('#overview-notice');
const overviewNoticeIcon = document.querySelector('#overview-notice-icon');
const overviewNoticeTitle = document.querySelector('#overview-notice-title');
const overviewNoticeMessage = document.querySelector('#overview-notice-message');
const overviewNoticeCount = document.querySelector('#overview-notice-count');
const overviewNoticeAction = document.querySelector('#overview-notice-action');
const overviewHealth = document.querySelector('#overview-health');
const overviewHealthSummary = document.querySelector('#overview-health-summary');
const roomHeading = document.querySelector('#room-heading');
const overviewCommandSearch = document.querySelector('#overview-command-search');
const overviewCommandPalette = document.querySelector('#overview-command-palette');
const healthStatus = document.querySelector('#health-status');
const refreshHealthButton = document.querySelector('#refresh-health');
const healthUptime = document.querySelector('#health-uptime');
const healthLatency = document.querySelector('#health-latency');
const healthApi = document.querySelector('#health-api');
const healthStorageSummary = document.querySelector('#health-storage-summary');
const healthStorageList = document.querySelector('#health-storage-list');
const healthErrorList = document.querySelector('#health-error-list');
const activityStorageStatus = document.querySelector('#activity-storage-status');
const refreshActivityButton = document.querySelector('#refresh-activity');
const activityFilterButtons = [...document.querySelectorAll('.activity-filter')];
const activityFeed = document.querySelector('#activity-feed');
const activityScroller = document.querySelector('.ov-channel-scroll');
const newActivityButton = document.querySelector('#new-activity');
const activityClock = new Intl.DateTimeFormat(undefined, { timeStyle: 'short' });
const journalDate = document.querySelector('#journal-date');
const memberSearchForm = document.querySelector('#member-search-form');
const memberSearchInput = document.querySelector('#member-search');
const memberSearchButton = document.querySelector('#member-search-button');
const memberResultCount = document.querySelector('#member-result-count');
const memberSearchResults = document.querySelector('#member-search-results');
const memberProfileEmpty = document.querySelector('#member-profile-empty');
const memberProfileContent = document.querySelector('#member-profile-content');
const memberProfilePanel = memberProfileContent?.closest('.member-profile-panel');
const memberProfileAvatar = document.querySelector('#member-profile-avatar');
const memberProfileAvatarFallback = document.querySelector('#member-profile-avatar-fallback');
const memberProfileStatus = document.querySelector('#member-profile-status');
const memberProfileName = document.querySelector('#member-profile-name');
const memberProfileUsername = document.querySelector('#member-profile-username');
const memberProfilePresence = document.querySelector('#member-profile-presence');
const memberProfileMetrics = document.querySelector('#member-profile-metrics');
const memberProfileFacts = document.querySelector('#member-profile-facts');
const memberJoinHistory = document.querySelector('#member-join-history');
const memberModerationHistory = document.querySelector('#member-moderation-history');
const memberRoomHistory = document.querySelector('#member-room-history');
const memberInteractionHistory = document.querySelector('#member-interaction-history');
const analyticsRangeInput = document.querySelector('#analytics-range');
const refreshAnalyticsButton = document.querySelector('#refresh-analytics');
const analyticsActiveMembers = document.querySelector('#analytics-active-members');
const analyticsActiveCaption = document.querySelector('#analytics-active-caption');
const analyticsNetGrowth = document.querySelector('#analytics-net-growth');
const analyticsGrowthCaption = document.querySelector('#analytics-growth-caption');
const analyticsVoicePeak = document.querySelector('#analytics-voice-peak');
const analyticsVoiceCaption = document.querySelector('#analytics-voice-caption');
const analyticsMailboxReactions = document.querySelector('#analytics-mailbox-reactions');
const analyticsMailboxCaption = document.querySelector('#analytics-mailbox-caption');
const analyticsGrowthTotal = document.querySelector('#analytics-growth-total');
const analyticsGrowthChart = document.querySelector('#analytics-growth-chart');
const analyticsVoiceChart = document.querySelector('#analytics-voice-chart');
const analyticsModerationTotal = document.querySelector('#analytics-moderation-total');
const analyticsModerationPatterns = document.querySelector('#analytics-moderation-patterns');
const analyticsPresenceStatus = document.querySelector('#analytics-presence-status');
const analyticsMemberBreakdown = document.querySelector('#analytics-member-breakdown');
const analyticsMailboxStatus = document.querySelector('#analytics-mailbox-status');
const analyticsMailboxBreakdown = document.querySelector('#analytics-mailbox-breakdown');
const refreshCommunityGrowthButton = document.querySelector('#refresh-community-growth');
const growthSystemStatus = document.querySelector('#growth-system-status');
const growthActiveProfiles = document.querySelector('#growth-active-profiles');
const growthProfileCaption = document.querySelector('#growth-profile-caption');
const growthSeasonTotal = document.querySelector('#growth-season-total');
const growthSeasonCaption = document.querySelector('#growth-season-caption');
const growthSeasonKudos = document.querySelector('#growth-season-kudos');
const growthActivitySeven = document.querySelector('#growth-activity-seven');
const growthTraitGrid = document.querySelector('#growth-trait-grid');
const growthLeaderboardTrait = document.querySelector('#growth-leaderboard-trait');
const growthLeaderboardList = document.querySelector('#growth-leaderboard-list');
const growthProfileEmpty = document.querySelector('#growth-profile-empty');
const growthProfileContent = document.querySelector('#growth-profile-content');
const growthProfileAvatarFallback = document.querySelector('#growth-profile-avatar-fallback');
const growthProfileAvatar = document.querySelector('#growth-profile-avatar');
const growthProfileStage = document.querySelector('#growth-profile-stage');
const growthProfileName = document.querySelector('#growth-profile-name');
const growthProfileTitle = document.querySelector('#growth-profile-title');
const growthProfileVisibility = document.querySelector('#growth-profile-visibility');
const growthProfileBio = document.querySelector('#growth-profile-bio');
const growthProfileTraits = document.querySelector('#growth-profile-traits');
const growthProfileLifetime = document.querySelector('#growth-profile-lifetime');
const growthProfileSeason = document.querySelector('#growth-profile-season');
const growthProfileKudos = document.querySelector('#growth-profile-kudos');
const growthProfileBadgeCount = document.querySelector('#growth-profile-badge-count');
const growthProfileBadges = document.querySelector('#growth-profile-badges');
const growthProfileSearchForm = document.querySelector('#growth-profile-search-form');
const growthProfileSearchInput = document.querySelector('#growth-profile-search');
const growthProfileSearchResults = document.querySelector('#growth-profile-search-results');
const growthSettingsForm = document.querySelector('#growth-settings-form');
const growthSettingsStatus = document.querySelector('#growth-settings-status');
const growthEnabled = document.querySelector('#growth-enabled');
const growthMessageEnabled = document.querySelector('#growth-message-enabled');
const growthReactionEnabled = document.querySelector('#growth-reaction-enabled');
const growthVoiceEnabled = document.querySelector('#growth-voice-enabled');
const growthKudosEnabled = document.querySelector('#growth-kudos-enabled');
const growthLeaderboardEnabled = document.querySelector('#growth-leaderboard-enabled');
const growthMinMessageLength = document.querySelector('#growth-min-message-length');
const growthMinUniqueWords = document.querySelector('#growth-min-unique-words');
const growthMessageCooldown = document.querySelector('#growth-message-cooldown');
const growthMessageDailyLimit = document.querySelector('#growth-message-daily-limit');
const growthMessageChannelLimit = document.querySelector('#growth-message-channel-limit');
const growthReactionDailyLimit = document.querySelector('#growth-reaction-daily-limit');
const growthReactionMessageLimit = document.querySelector('#growth-reaction-message-limit');
const growthVoiceMinimum = document.querySelector('#growth-voice-minimum');
const growthVoiceDailyLimit = document.querySelector('#growth-voice-daily-limit');
const growthKudosCooldown = document.querySelector('#growth-kudos-cooldown');
const growthKudosSendLimit = document.querySelector('#growth-kudos-send-limit');
const growthKudosReceiveLimit = document.querySelector('#growth-kudos-receive-limit');
const growthExclusionPickers = [...document.querySelectorAll('[data-growth-exclusion-picker]')];
const growthRecognitionForm = document.querySelector('#growth-recognition-form');
const growthRecognitionMember = document.querySelector('#growth-recognition-member');
const growthRecognitionTrait = document.querySelector('#growth-recognition-trait');
const growthRecognitionPoints = document.querySelector('#growth-recognition-points');
const growthRecognitionBadge = document.querySelector('#growth-recognition-badge');
const growthRecognitionReason = document.querySelector('#growth-recognition-reason');
const growthSeasonForm = document.querySelector('#growth-season-form');
const growthSeasonName = document.querySelector('#growth-season-name');
const growthSeasonEnd = document.querySelector('#growth-season-end');
const growthNewSeasonName = document.querySelector('#growth-new-season-name');
const growthNewSeasonEnd = document.querySelector('#growth-new-season-end');
const growthRecentActivity = document.querySelector('#growth-recent-activity');
const guildNameElements = [...document.querySelectorAll('[data-guild-name]')];

// The server name row is transparent while the banner art sits behind it, and gains a
// solid background once that art scrolls away. Measured from the CSS var rather than
// offsetHeight, because the dashboard is still hidden when this runs.
{
  const header = document.querySelector('.guild-header');
  const banner = document.querySelector('.guild-banner');
  const sidebar = document.querySelector('.dashboard-tabs');
  if (header && banner && sidebar) {
    const headerHeight =
      parseInt(getComputedStyle(document.documentElement).getPropertyValue('--guild-header-h'), 10) || 52;
    new IntersectionObserver(
      ([entry]) => header.classList.toggle('is-stuck', !entry.isIntersecting),
      { root: sidebar, rootMargin: `-${headerHeight}px 0px 0px 0px` },
    ).observe(banner);
  }
}
const currentServerReadinessLabel = document.querySelector('#current-server-readiness-label');
const currentServerReadinessProgress = document.querySelector('#current-server-readiness-progress');
const savedMessagesContainer = document.querySelector('#saved-messages');
const savedMessageCount = document.querySelector('#saved-message-count');
const caseStorageStatus = document.querySelector('#case-storage-status');
const refreshCasesButton = document.querySelector('#refresh-cases');
const caseTotalCount = document.querySelector('#case-total-count');
const caseRecentCount = document.querySelector('#case-recent-count');
const caseRepeatCount = document.querySelector('#case-repeat-count');
const caseCommonAction = document.querySelector('#case-common-action');
const caseSearchInput = document.querySelector('#case-search');
const caseActionFilter = document.querySelector('#case-action-filter');
const caseStatusFilter = document.querySelector('#case-status-filter');
const caseDateFilter = document.querySelector('#case-date-filter');
const caseResultCount = document.querySelector('#case-result-count');
const caseList = document.querySelector('#case-list');
const caseDetailEmpty = document.querySelector('#case-detail-empty');
const caseDetailContent = document.querySelector('#case-detail-content');
const caseDetailPanel = caseDetailContent?.closest('.case-detail-panel');
const caseDetailReference = document.querySelector('#case-detail-reference');
const caseDetailTitle = document.querySelector('#case-detail-title');
const caseDetailStatus = document.querySelector('#case-detail-status');
const caseDetailFields = document.querySelector('#case-detail-fields');
const caseMemberIndicator = document.querySelector('#case-member-indicator');
const caseMemberTimeline = document.querySelector('#case-member-timeline');
const caseReasonForm = document.querySelector('#case-reason-form');
const caseReasonInput = document.querySelector('#case-reason-input');
const saveCaseReasonButton = document.querySelector('#save-case-reason');
const caseRevokeForm = document.querySelector('#case-revoke-form');
const caseRevokeReason = document.querySelector('#case-revoke-reason');
const revokeCaseButton = document.querySelector('#revoke-case');
const voiceRoomStatus = document.querySelector('#voice-room-status');
const voiceRoomStorageStatus = document.querySelector('#voice-room-storage-status');
const refreshVoiceRoomsButton = document.querySelector('#refresh-voice-rooms');
const voiceRoomCount = document.querySelector('#voice-room-count');
const voiceMemberCount = document.querySelector('#voice-member-count');
const voiceRoomSettingsForm = document.querySelector('#voice-room-settings-form');
const voiceRoomEnabledInput = document.querySelector('#voice-room-enabled');
const voiceRoomTriggerIdInput = document.querySelector('#voice-room-trigger-id');
const saveVoiceRoomSettingsButton = document.querySelector('#save-voice-room-settings');
const ticketChannelSettingsForm = document.querySelector('#ticket-channel-settings-form');
const featureChannelSettingsForms = [
  ticketChannelSettingsForm,
].filter(Boolean);
const reactionRoleForm = document.querySelector('#reaction-role-form');
const reactionRoleMessageLinkInput = document.querySelector('#reaction-role-message-link');
const reactionRoleEmojiInput = document.querySelector('#reaction-role-emoji');
const reactionRoleRoleInput = document.querySelector('#reaction-role-role');
const reactionRoleRemoveOnUnreactInput = document.querySelector('#reaction-role-remove-on-unreact');
const addReactionRoleButton = document.querySelector('#add-reaction-role');
const refreshReactionRolesButton = document.querySelector('#refresh-reaction-roles');
const reactionRoleCount = document.querySelector('#reaction-role-count');
const reactionRoleList = document.querySelector('#reaction-role-list');
const protectionSettingsForm = document.querySelector('#protection-settings-form');
const saveProtectionSettingsButton = document.querySelector('#save-protection-settings');
const refreshProtectionButton = document.querySelector('#refresh-protection');
const syncProtectionRulesButton = document.querySelector('#sync-protection-rules');
const enableProtectionRaidButton = document.querySelector('#enable-protection-raid');
const disableProtectionRaidButton = document.querySelector('#disable-protection-raid');
const protectionRaidReasonInput = document.querySelector('#protection-raid-reason');
const protectionRaidPill = document.querySelector('#protection-raid-pill');
const protectionRaidSummary = document.querySelector('#protection-raid-summary');
const protectionIncidentCount = document.querySelector('#protection-incident-count');
const protectionNativeCount = document.querySelector('#protection-native-count');
const protectionQuarantineCount = document.querySelector('#protection-quarantine-count');
const protectionNativePill = document.querySelector('#protection-native-pill');
const protectionNativeRules = document.querySelector('#protection-native-rules');
const protectionIncidentList = document.querySelector('#protection-incident-list');
const quarantineReviewPill = document.querySelector('#quarantine-review-pill');
const quarantineReviewFilter = document.querySelector('#quarantine-review-filter');
const quarantineReviewList = document.querySelector('#quarantine-review-list');
const quarantineBulkReasonInput = document.querySelector('#quarantine-bulk-reason');
const quarantineBulkReleaseButton = document.querySelector('#quarantine-bulk-release');
const emergencyProfilePill = document.querySelector('#emergency-profile-pill');
const emergencyProfileActive = document.querySelector('#emergency-profile-active');
const emergencyActiveName = document.querySelector('#emergency-active-name');
const emergencyActiveCopy = document.querySelector('#emergency-active-copy');
const emergencyActiveExpiry = document.querySelector('#emergency-active-expiry');
const emergencyActiveLocks = document.querySelector('#emergency-active-locks');
const emergencyProfileOptions = document.querySelector('#emergency-profile-options');
const emergencyProfileInputs = [...document.querySelectorAll('input[name="emergency-profile"]')];
const emergencyProfileDuration = document.querySelector('#emergency-profile-duration');
const emergencyProfileReason = document.querySelector('#emergency-profile-reason');
const emergencyProfileConfirm = document.querySelector('#emergency-profile-confirm');
const emergencyImpactTitle = document.querySelector('#emergency-impact-title');
const emergencyImpactList = document.querySelector('#emergency-impact-list');
const activateEmergencyProfileButton = document.querySelector('#activate-emergency-profile');
const restoreEmergencyProfileButton = document.querySelector('#restore-emergency-profile');
const emergencyProfileStatus = document.querySelector('#emergency-profile-status');
const protectionNativeLoggingInput = document.querySelector('#protection-native-logging');
const protectionDmNotificationsInput = document.querySelector('#protection-dm-notifications');
const protectionFloodEnabledInput = document.querySelector('#protection-flood-enabled');
const protectionDuplicateEnabledInput = document.querySelector('#protection-duplicate-enabled');
const protectionJoinEnabledInput = document.querySelector('#protection-join-enabled');
const protectionAutoRaidInput = document.querySelector('#protection-auto-raid');
const protectionFloodLimitInput = document.querySelector('#protection-flood-limit');
const protectionFloodWindowInput = document.querySelector('#protection-flood-window');
const protectionDuplicateLimitInput = document.querySelector('#protection-duplicate-limit');
const protectionDuplicateWindowInput = document.querySelector('#protection-duplicate-window');
const protectionJoinLimitInput = document.querySelector('#protection-join-limit');
const protectionJoinWindowInput = document.querySelector('#protection-join-window');
const protectionSecondTimeoutInput = document.querySelector('#protection-second-timeout');
const protectionRepeatTimeoutInput = document.querySelector('#protection-repeat-timeout');
const protectionAlertChannelInput = document.querySelector('#protection-alert-channel');
const protectionQuarantineRoleInput = document.querySelector('#protection-quarantine-role');
const voiceRoomListCount = document.querySelector('#voice-room-list-count');
const voiceRoomList = document.querySelector('#voice-room-list');
const tabButtons = [...document.querySelectorAll('.tab-button')];
const tabPanels = [...document.querySelectorAll('.tab-panel')];
const dashboardPageLayouts = Object.freeze({
  overview: 'channel',
  members: 'directory',
  cases: 'directory',
  messages: 'composer',
  mailbox: 'composer',
  'welcome-embed': 'composer',
  'live-embed': 'composer',
  'reaction-roles': 'settings',
  'community-growth': 'insights',
  analytics: 'insights',
  config: 'settings',
  bot: 'settings',
  'bean-protection': 'settings',
  'invite-moderation': 'settings',
  'audit-logging': 'settings',
  tickets: 'settings',
  'voice-rooms': 'settings',
  'report-system': 'placeholder',
  'auto-responder': 'placeholder',
  automations: 'placeholder',
  backup: 'placeholder',
  giveaways: 'placeholder',
  boosts: 'placeholder',
});

tabPanels.forEach((panel) => {
  panel.dataset.pageLayout = dashboardPageLayouts[panel.dataset.panel] || 'settings';
});
const createNavList = document.querySelector('#create-nav-list');
const featureNavList = document.querySelector('#feature-nav-list');
const refreshBotButton = document.querySelector('#refresh-bot');
const botProfileTag = document.querySelector('#bot-profile-tag');
const botProfileName = document.querySelector('#bot-profile-name');
const botProfileId = document.querySelector('#bot-profile-id');
const botAvatarPreview = document.querySelector('#bot-avatar-preview');
const botBannerPreview = document.querySelector('#bot-banner-preview');
const botBannerPlaceholder = document.querySelector('#bot-banner-placeholder');
const botAvatarInput = document.querySelector('#bot-avatar-file');
const botBannerInput = document.querySelector('#bot-banner-file');
const saveBotAvatarButton = document.querySelector('#save-bot-avatar');
const saveBotBannerButton = document.querySelector('#save-bot-banner');
const botBioForm = document.querySelector('#bot-bio-form');
const botBioInput = document.querySelector('#bot-bio');
const botBioCount = document.querySelector('#bot-bio-count');
const botNicknameInput = document.querySelector('#bot-nickname');
const botNicknameForm = document.querySelector('#bot-nickname-form');
const botBioPreview = document.querySelector('#bot-profile-bio');
const botProfileScope = document.querySelector('#bot-profile-scope');
const botProfileState = document.querySelector('#bot-profile-state');
const botProfileControls = document.querySelectorAll('#bot-profile-editor :is(input, textarea, button), [data-reset-profile="all"]');
const botResetButtons = document.querySelectorAll('[data-reset-profile]');
const dashboardConfigForm = document.querySelector('#dashboard-config-form');
const configSectionButtons = [...document.querySelectorAll('[data-config-section]')];
const configSections = [...document.querySelectorAll('[data-config-panel]')];
const configRoleGrid = document.querySelector('#config-role-grid');
const configDiagnosticList = document.querySelector('#config-diagnostic-list');
const configAttentionList = document.querySelector('#config-attention-list');
const configAuditList = document.querySelector('#config-audit-list');
const configAttentionCount = document.querySelector('#config-attention-count');
const configReadinessRing = document.querySelector('#config-readiness-ring');
const configReadinessTitle = document.querySelector('#config-readiness-title');
const configReadinessCopy = document.querySelector('#config-readiness-copy');
const configOauthStatus = document.querySelector('#config-oauth-status');
const configOauthCopy = document.querySelector('#config-oauth-copy');
const configStorageStatus = document.querySelector('#config-storage-status');
const configStorageCopy = document.querySelector('#config-storage-copy');
const configCheckStatus = document.querySelector('#config-check-status');
const configCheckCopy = document.querySelector('#config-check-copy');
const configSaveState = document.querySelector('#config-save-state');
const configSaveTime = document.querySelector('#config-save-time');
const configDirtyDot = document.querySelector('#config-dirty-dot');
const saveDashboardConfigButton = document.querySelector('#save-dashboard-config');
const resetDashboardConfigButton = document.querySelector('#reset-dashboard-config');
const refreshConfigDiagnosticsButton = document.querySelector('#refresh-config-diagnostics');
const featureToggleInputs = [...document.querySelectorAll('[data-feature-toggle]')];
const auditLogSettingsForm = document.querySelector('#audit-log-settings-form');
const auditLogChannelGrid = document.querySelector('#audit-log-channel-grid');
const auditLogSaveStatus = document.querySelector('#audit-log-save-status');
const saveAuditLogSettingsButton = document.querySelector('#save-audit-log-settings');
const composer = document.querySelector('#composer');
const messageNameInput = document.querySelector('#message-name');
const channelInput = document.querySelector('#channel-id');
const imageInput = document.querySelector('#image-file');
const messageColorPicker = document.querySelector('#message-color-picker');
const messageColorInput = document.querySelector('#message-color');
const allowMentionsInput = document.querySelector('#allow-mentions');
const sectionsContainer = document.querySelector('#sections');
const buttonsContainer = document.querySelector('#buttons');
const addSectionButton = document.querySelector('#add-section');
const addDividerButton = document.querySelector('#add-divider');
const addSpacerButton = document.querySelector('#add-spacer');
const addButtonButton = document.querySelector('#add-button');
const newMessageButton = document.querySelector('#new-message');
const refreshMessagesButton = document.querySelector('#refresh-messages');
const importMessageButton = document.querySelector('#import-message');
const deleteMessageButton = document.querySelector('#delete-message');
const saveMessageButton = document.querySelector('#save-message');
const sendButton = document.querySelector('#send');
const toastRegion = document.querySelector('#toast-region');
const discordPreview = document.querySelector('#discord-preview');
const previewImage = document.querySelector('#preview-image');
const previewSections = document.querySelector('#preview-sections');
const previewButtons = document.querySelector('#preview-buttons');
const sectionCount = document.querySelector('#section-count');
const mailboxForm = document.querySelector('#mailbox-form');
const mailboxChannelInput = document.querySelector('#mailbox-channel-id');
const mailboxDestination = document.querySelector('#mailbox-destination');
const mailboxTypeInput = document.querySelector('#mailbox-type');
const mailboxTitleInput = document.querySelector('#mailbox-title');
const mailboxBodyInput = document.querySelector('#mailbox-body');
const mailboxNoteInput = document.querySelector('#mailbox-note');
const mailboxColorPicker = document.querySelector('#mailbox-color-picker');
const mailboxColorInput = document.querySelector('#mailbox-color');
const mailboxImageInput = document.querySelector('#mailbox-image-file');
const mailboxAllowMentionsInput = document.querySelector('#mailbox-allow-mentions');
const mailboxButtonsContainer = document.querySelector('#mailbox-buttons');
const addMailboxButton = document.querySelector('#add-mailbox-button');
const resetMailboxButton = document.querySelector('#reset-mailbox');
const sendMailboxButton = document.querySelector('#send-mailbox');
const mailboxScheduleAtInput = document.querySelector('#mailbox-schedule-at');
const scheduleMailboxButton = document.querySelector('#schedule-mailbox');
const mailboxScheduleStorage = document.querySelector('#mailbox-schedule-storage');
const refreshMailboxScheduleButton = document.querySelector('#refresh-mailbox-schedule');
const scheduledMailboxList = document.querySelector('#scheduled-mailbox-list');
const selectAllMailboxPosts = document.querySelector('#select-all-mailbox-posts');
const mailboxSelectionCount = document.querySelector('#mailbox-selection-count');
const removeSelectedMailboxPosts = document.querySelector('#remove-selected-mailbox-posts');
const mailboxDiscordPreview = document.querySelector('#mailbox-discord-preview');
const mailboxPreviewImage = document.querySelector('#mailbox-preview-image');
const mailboxPreviewSections = document.querySelector('#mailbox-preview-sections');
const mailboxPreviewButtons = document.querySelector('#mailbox-preview-buttons');
const mailboxPreviewType = document.querySelector('#mailbox-preview-type');
const welcomeMessageForm = document.querySelector('#welcome-message-form');
const welcomeMessageStorageStatus = document.querySelector('#welcome-message-storage-status');
const refreshWelcomeMessageButton = document.querySelector('#refresh-welcome-message');
const saveWelcomeMessageButton = document.querySelector('#save-welcome-message');
const welcomeChannelIdInput = document.querySelector('#welcome-channel-id');
const welcomeImageInput = document.querySelector('#welcome-image-file');
const welcomeColorPicker = document.querySelector('#welcome-color-picker');
const welcomeColorInput = document.querySelector('#welcome-color');
const welcomeAllowMentionsInput = document.querySelector('#welcome-allow-mentions');
const welcomeSectionsContainer = document.querySelector('#welcome-sections');
const welcomeButtonsContainer = document.querySelector('#welcome-buttons');
const addWelcomeSectionButton = document.querySelector('#add-welcome-section');
const addWelcomeDividerButton = document.querySelector('#add-welcome-divider');
const addWelcomeSpacerButton = document.querySelector('#add-welcome-spacer');
const addWelcomeButtonButton = document.querySelector('#add-welcome-button');
const welcomeDiscordPreview = document.querySelector('#welcome-discord-preview');
const welcomePreviewImage = document.querySelector('#welcome-preview-image');
const welcomePreviewSections = document.querySelector('#welcome-preview-sections');
const welcomePreviewButtons = document.querySelector('#welcome-preview-buttons');
const welcomeSectionCount = document.querySelector('#welcome-section-count');
const liveEmbedForm = document.querySelector('#live-embed-form');
const refreshLiveEmbedButton = document.querySelector('#refresh-live-embed');
const saveLiveEmbedButton = document.querySelector('#save-live-embed');
const liveEmbedStorageStatus = document.querySelector('#live-embed-storage-status');
const liveChannelIdInput = document.querySelector('#live-channel-id');
const liveContentInput = document.querySelector('#live-content');
const liveTitleInput = document.querySelector('#live-title');
const liveTitleUrlInput = document.querySelector('#live-title-url');
const liveDescriptionInput = document.querySelector('#live-description');
const liveColorPicker = document.querySelector('#live-color-picker');
const liveColorInput = document.querySelector('#live-color');
const liveAuthorNameInput = document.querySelector('#live-author-name');
const liveAuthorUrlInput = document.querySelector('#live-author-url');
const liveAuthorIconUrlInput = document.querySelector('#live-author-icon-url');
const liveThumbnailUrlInput = document.querySelector('#live-thumbnail-url');
const liveImageUrlInput = document.querySelector('#live-image-url');
const liveFooterTextInput = document.querySelector('#live-footer-text');
const liveFooterIconUrlInput = document.querySelector('#live-footer-icon-url');
const liveTimestampInput = document.querySelector('#live-timestamp');
const youtubeSourcesSection = document.querySelector('#youtube-sources-section');
const youtubeSourcesContainer = document.querySelector('#youtube-sources');
const youtubeSourceCount = document.querySelector('#youtube-source-count');
const addYouTubeSourceButton = document.querySelector('#add-youtube-source');
const twitchDeliverySection = document.querySelector('#twitch-delivery-section');
const twitchDeliverySummary = document.querySelector('#twitch-delivery-summary');
const liveDeliveryModeInputs = [...document.querySelectorAll('input[name="live-delivery-mode"]')];
const liveFeaturedUserField = document.querySelector('#live-featured-user-field');
const liveFeaturedUserSearch = document.querySelector('#live-featured-user-search');
const liveFeaturedUserId = document.querySelector('#live-featured-user-id');
const liveFeaturedUserResults = document.querySelector('#live-featured-user-results');
const liveFeaturedUserHelp = document.querySelector('#live-featured-user-help');
const clearLiveFeaturedUserButton = document.querySelector('#clear-live-featured-user');
const liveRoleIdInput = document.querySelector('#live-role-id');
const liveFieldsContainer = document.querySelector('#live-fields');
const liveFieldCount = document.querySelector('#live-field-count');
const addLiveFieldButton = document.querySelector('#add-live-field');
const addLiveDividerButton = document.querySelector('#add-live-divider');
const addLiveSpacerButton = document.querySelector('#add-live-spacer');
const liveButtonsContainer = document.querySelector('#live-buttons');
const liveButtonCount = document.querySelector('#live-button-count');
const addLiveButton = document.querySelector('#add-live-button');
const livePreviewContent = document.querySelector('#live-preview-content');
const livePreviewCard = document.querySelector('#live-preview-card');
const livePreviewAuthor = document.querySelector('#live-preview-author');
const livePreviewAuthorIcon = document.querySelector('#live-preview-author-icon');
const livePreviewAuthorName = document.querySelector('#live-preview-author-name');
const livePreviewTitle = document.querySelector('#live-preview-title');
const livePreviewDescription = document.querySelector('#live-preview-description');
const livePreviewFields = document.querySelector('#live-preview-fields');
const livePreviewThumbnail = document.querySelector('#live-preview-thumbnail');
const livePreviewImage = document.querySelector('#live-preview-image');
const livePreviewFooter = document.querySelector('#live-preview-footer');
const livePreviewFooterIcon = document.querySelector('#live-preview-footer-icon');
const livePreviewFooterText = document.querySelector('#live-preview-footer-text');
const livePreviewTimestamp = document.querySelector('#live-preview-timestamp');
const livePreviewButtons = document.querySelector('#live-preview-buttons');
const discordChannelSelects = [...document.querySelectorAll('.discord-channel-select')];
const embedBuilderTitle = document.querySelector('#embed-builder-title');
const embedBuilderSubtitle = document.querySelector('#embed-builder-subtitle');
const embedPlaceholderList = document.querySelector('#embed-placeholder-list');
const embedTimestampLabel = document.querySelector('#embed-timestamp-label');
const embedSaveHint = document.querySelector('#embed-save-hint');
const embedPreviewSubtitle = document.querySelector('#embed-preview-subtitle');
const embedBuilderButtons = [...document.querySelectorAll('[data-embed-builder]')];
let serverRailRefreshPending = false;
let serverRailLastRefreshAt = 0;
let closeActivePicker = null;
const selectedGuildKey = 'bean_dashboard_selected_guild';
const selectedGuildId = window.sessionStorage.getItem(selectedGuildKey) || '';
function guildStorageKey(key) { return key + ':' + (selectedGuildId || 'unselected'); }
const sessionStorageKey = 'bean_dashboard_session';
const savedMessagesStorageKey = guildStorageKey('bean_dashboard_saved_messages');
const liveEmbedStorageKey = guildStorageKey('bean_dashboard_live_embed');
const youtubeEmbedStorageKey = guildStorageKey('bean_dashboard_youtube_embed');
const welcomeEmbedStorageKey = guildStorageKey('bean_dashboard_welcome_embed');
const notificationStorageKey = guildStorageKey('bean_dashboard_notification_center');
const notificationReadStorageKey = guildStorageKey('bean_dashboard_notification_read');
const interfacePreferenceStorageKey = guildStorageKey('bean_dashboard_interface_preferences');
const welcomeMessageId = 'welcome-message';
const dashboardRouteByTab = Object.freeze({
  overview: '/dashboard',
  members: '/dashboard/members',
  'community-growth': '/dashboard/growth',
  analytics: '/dashboard/analytics',
  cases: '/dashboard/moderation',
  messages: '/dashboard/messages',
  mailbox: '/dashboard/mailbox',
  'live-embed': '/dashboard/creator-notifications',
  'welcome-embed': '/dashboard/welcome',
  'bean-protection': '/dashboard/protection',
  'invite-moderation': '/dashboard/invite-filter',
  tickets: '/dashboard/tickets',
  'reaction-roles': '/dashboard/reaction-roles',
  'voice-rooms': '/dashboard/voice-rooms',
  'audit-logging': '/dashboard/audit-logs',
  'report-system': '/dashboard/reports',
  'auto-responder': '/dashboard/auto-responder',
  automations: '/dashboard/automations',
  backup: '/dashboard/backup',
  giveaways: '/dashboard/giveaways',
  boosts: '/dashboard/boosts',
  config: '/dashboard/settings',
  bot: '/dashboard/settings/bot',
});
const dashboardTabByRoute = new Map(
  Object.entries(dashboardRouteByTab).map(([tab, route]) => [route, tab]),
);
const workspaceGroupByTab = {
  bot: 'config',
};
const contextWorkspaceDefinitions = {
  config: {
    label: 'Settings',
    panels: ['config', 'bot'],
    items: [
      { tab: 'config', label: 'Configuration', icon: 'fa-solid fa-sliders' },
      { tab: 'bot', label: 'Bean profile', icon: 'fa-solid fa-robot' },
    ],
  },
};
const embedBuilderDefinitions = {
  live: {
    endpoint: '/api/stream-embed',
    storageKey: liveEmbedStorageKey,
    label: 'Live embed',
    title: 'Live Announcement Builder',
    subtitle: 'Used when the featured Twitch account goes live.',
    timestampLabel: 'Show the time the stream was detected',
    saveHint: 'Changes apply to the next featured stream announcement.',
    previewSubtitle: 'Sample stream data',
    placeholders: [
      'member',
      'displayName',
      'streamTitle',
      'streamUrl',
      'gameName',
      'twitchUsername',
      'previewUrl',
      'avatarUrl',
    ],
  },
  youtube: {
    endpoint: '/api/youtube-embed',
    storageKey: youtubeEmbedStorageKey,
    label: 'YouTube upload embed',
    title: 'YouTube Upload Notification Builder',
    subtitle: 'Used for uploads from up to three monitored YouTube channels.',
    timestampLabel: 'Show the time the video was published',
    saveHint: 'Changes apply to the next YouTube upload announcement.',
    previewSubtitle: 'Sample video data',
    placeholders: [
      'member',
      'displayName',
      'videoTitle',
      'videoUrl',
      'videoId',
      'thumbnailUrl',
      'channelHandle',
      'channelUrl',
      'publishedAt',
      'avatarUrl',
    ],
  },
};

const state = {
  guildName: 'Your server',
  currentMessageId: null,
  image: null,
  mailboxImage: null,
  scheduledMailboxPosts: [],
  mailboxScheduleStorage: null,
  selectedMailboxPosts: new Set(),
  mailboxScheduleRefreshTimer: null,
  discordChannels: [],
  discordChannelDefaults: {},
  discordChannelsLoaded: false,
  discordChannelsLoading: false,
  discordChannelsError: '',
  health: null,
  activityItems: [],
  activityView: null,
  activityStorage: null,
  activitySummary: null,
  activityType: '',
  recentJoins: [],
  // Loaders resolve in whatever order the network returns them; without this an empty
  // array reads as a confident "0 open cases" before the real count has arrived.
  overviewLoaded: { cases: false, scheduled: false },
  overviewRefreshTimer: null,
  memberSearchResults: [],
  selectedMemberId: null,
  memberProfile: null,
  analytics: null,
  communityGrowth: null,
  communityGrowthProfiles: [],
  selectedGrowthProfileId: null,
  notificationTimer: null,
  notificationCursor: null,
  seenNotifications: new Set(),
  notifications: [],
  readNotifications: new Set(),
  notificationInitialLoad: true,
  session: null,
  configuration: null,
  savedConfiguration: null,
  configurationDiagnostics: null,
  configurationStorage: null,
  configurationOauth: null,
  discordRoles: [],
  reactionRoles: [],
  reactionRoleStorage: null,
  protection: null,
  configurationChannels: [],
  configurationDirty: false,
  builderManagers: new Map(),
  botProfile: null,
  botProfileBusy: false,
  savedMessages: [],
  moderationCases: [],
  moderationCaseStorage: null,
  selectedCaseNumber: null,
  voiceRooms: {
    settings: null,
    channels: [],
    totals: null,
    storage: null,
  },
  composerInitialized: false,
  welcomeImage: null,
  welcomeSettings: null,
  welcomeStorage: null,
  welcomeRestoreAttempted: false,
  activeEmbedBuilder: 'live',
  embedBuilderSettings: { live: null, youtube: null },
  embedBuilderStorage: { live: null, youtube: null },
  embedBuilderRestoreAttempted: { live: false, youtube: false },
  savedMessagesRefreshTimer: null,
  savedMessagesRequest: null,
  voiceRoomsRefreshTimer: null,
  interfaceClockTimer: null,
  liveFeaturedUserSearchTimer: null,
  liveFeaturedUserRequest: 0,
};

// Built per read rather than frozen at load: state.guildName starts as a placeholder and is
// replaced by the live guild once the session responds.
const welcomeStarter = () => `# WELCOME TO ${state.guildName.toUpperCase()}
> A community for ${state.guildName} members to connect, create, and build together.
> Get involved, meet the community, and help shape what comes next.`;

const seededWelcomeMessage = {
  id: welcomeMessageId,
  name: 'Welcome Message',
  channelId: '',
  color: null,
  image: null,
  get blocks() {
    return [{ type: 'text', content: welcomeStarter(), accessory: null }];
  },
  buttons: [],
  allowMentions: false,
  updatedAt: '2026-06-05T00:00:00.000Z',
};

init();

async function init() {
  initializeJournal();
  initializeWorkspaceNavigation();
  initializeInterfacePreferences();
  bindEvents();
  document.getElementById('join-role-form').addEventListener('submit', saveJoinRole);
  resetMailboxBuilder();
  renderSavedMessages();
  initializeBuilderWorkflows();

  checkApiStatus();

  const session = await api('/api/session').catch(() => null);

  if (session?.ok) {
    showDashboard(session);
  } else {
    clearSessionToken();
    showLogin();
  }
}

function bindEvents() {
  logoutButton.addEventListener('click', handleLogout);
  tabButtons.forEach((button) => button.addEventListener('click', () => handlePrimaryTabClick(button)));
  dashboardView.addEventListener('click', handleDashboardNavigationClick);
  navigationToggle.addEventListener('click', () => setNavigationOpen(true));
  document.querySelector('.nav-scrim').addEventListener('click', () => setNavigationOpen(false));
  document.querySelector('.nav-close').addEventListener('click', () => setNavigationOpen(false));
  compactScreen.addEventListener('change', () => {
    setNavigationOpen(false);
    positionChannelSelection(true);
  });
  setNavigationOpen(false);
  new ResizeObserver(() => positionChannelSelection(true)).observe(dashboardSidebar);
  const railObserver = new ResizeObserver(updateServerRailOverflow);
  railObserver.observe(document.querySelector('.server-rail'));
  railObserver.observe(document.querySelector('.server-rail-list'));
  quickSwitch.addEventListener('click', () => openChannelSwitcher());
  if (/Mac|iPhone|iPad/.test(navigator.platform)) quickSwitch.querySelector('kbd').textContent = '⌘ K';
  switcher.querySelector('.switcher-close').addEventListener('click', () => switcher.close());
  switcher.addEventListener('click', (event) => {
    if (event.target === switcher) switcher.close();
  });
  window.addEventListener('popstate', handleDashboardPopState);
  notificationTrigger?.addEventListener('click', openNotificationCenter);
  notificationCloseButtons.forEach((button) => button.addEventListener('click', closeNotificationCenter));
  markNotificationsReadButton?.addEventListener('click', markAllNotificationsRead);
  notificationCenterList?.addEventListener('click', handleNotificationCenterClick);
  document.addEventListener('keydown', handleGlobalKeydown);
  refreshHealthButton.addEventListener('click', () => {
    loadDashboardHealth(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  refreshActivityButton.addEventListener('click', () => {
    loadActivityFeed(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  newActivityButton.addEventListener('click', () => {
    activityScroller.scrollTo({
      top: activityScroller.scrollTop + activityFeed.getBoundingClientRect().top - activityScroller.getBoundingClientRect().top,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  });
  activityScroller.addEventListener('scroll', () => {
    if (!newActivityButton.hidden && activityFeed.getBoundingClientRect().top >= activityScroller.getBoundingClientRect().top - 1) {
      newActivityButton.hidden = true;
    }
  }, { passive: true });
  activityFilterButtons.forEach((button) => {
    button.addEventListener('click', () => selectActivityFilter(button.dataset.activityType));
  });
  memberSearchForm.addEventListener('submit', handleMemberSearch);
  document.querySelector('#channel-refresh')?.addEventListener('click', handleChannelRefresh);
  document.querySelector('#channel-search')?.addEventListener('submit', handleChannelSearch);
  bindChannelSearch(overviewCommandSearch, overviewCommandPalette);
  bindChannelSearch(switcher.querySelector('input'), document.getElementById('channel-results'));
  document.addEventListener('pointerdown', handleOverviewCommandOutsideClick);
  memberSearchResults.addEventListener('click', handleMemberResultClick);
  analyticsRangeInput.addEventListener('change', () => {
    writeInterfacePreferences({ analyticsRange: analyticsRangeInput.value });
    loadDashboardAnalytics(false).catch((error) => setSendStatus(error.message, 'error'));
  });
  refreshAnalyticsButton.addEventListener('click', () => {
    loadDashboardAnalytics(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  refreshCommunityGrowthButton?.addEventListener('click', () => {
    loadCommunityGrowth(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  growthLeaderboardTrait?.addEventListener('change', renderCommunityGrowthLeaderboard);
  growthLeaderboardList?.addEventListener('click', handleCommunityGrowthProfileClick);
  growthProfileSearchForm?.addEventListener('submit', handleCommunityGrowthProfileSearch);
  growthProfileSearchResults?.addEventListener('click', handleCommunityGrowthProfileClick);
  growthSettingsForm?.addEventListener('submit', handleCommunityGrowthSettingsSave);
  growthExclusionPickers.forEach((picker) => {
    picker.addEventListener('input', handleGrowthExclusionPickerInput);
    picker.addEventListener('change', handleGrowthExclusionPickerChange);
    picker.addEventListener('click', handleGrowthExclusionPickerClick);
  });
  growthRecognitionForm?.addEventListener('submit', handleCommunityGrowthRecognition);
  growthSeasonForm?.addEventListener('submit', handleCommunityGrowthSeasonStart);
  refreshBotButton.addEventListener('click', () => {
    refreshBotSettings(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  botAvatarInput.addEventListener('change', () => handleBotImageChange('avatar'));
  botBannerInput.addEventListener('change', () => handleBotImageChange('banner'));
  saveBotAvatarButton.addEventListener('click', () => handleUpdateBotImage('avatar'));
  saveBotBannerButton.addEventListener('click', () => handleUpdateBotImage('banner'));
  botNicknameForm.addEventListener('submit', (event) => {
    event.preventDefault();
    saveServerProfile('nickname', { nickname: botNicknameInput.value });
  });
  botBioForm.addEventListener('submit', (event) => {
    event.preventDefault();
    saveServerProfile('bio', { bio: botBioInput.value });
  });
  botNicknameInput.addEventListener('input', previewServerText);
  botBioInput.addEventListener('input', previewServerText);
  botResetButtons.forEach((button) => button.addEventListener('click', () => {
    const field = button.dataset.resetProfile;
    const target = field === 'all' ? 'nickname, avatar, banner and bio' : field;
    if (window.confirm(`Reset Bean’s ${target} in ${state.guildName} only?`)) {
      saveServerProfile('reset', { field });
    }
  }));
  dashboardConfigForm?.addEventListener('submit', handleDashboardConfigSave);
  dashboardConfigForm?.addEventListener('input', markDashboardConfigDirty);
  dashboardConfigForm?.addEventListener('change', markDashboardConfigDirty);
  configSectionButtons.forEach((button) => {
    button.addEventListener('click', () => setConfigSection(button.dataset.configSection));
  });
  resetDashboardConfigButton?.addEventListener('click', resetDashboardConfiguration);
  refreshConfigDiagnosticsButton?.addEventListener('click', () => {
    loadDashboardConfiguration(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  featureToggleInputs.forEach((input) => {
    input.addEventListener('change', () => {
      handleFeatureToggleChange(input).catch((error) => setSendStatus(error.message, 'error'));
    });
  });
  auditLogSettingsForm?.addEventListener('submit', handleAuditLogSettingsSave);
  reactionRoleForm?.addEventListener('submit', handleReactionRoleCreate);
  refreshReactionRolesButton?.addEventListener('click', () => {
    loadReactionRoles(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  reactionRoleList?.addEventListener('click', handleReactionRoleListClick);
  protectionSettingsForm?.addEventListener('submit', handleProtectionSettingsSave);
  refreshProtectionButton?.addEventListener('click', () => {
    loadProtection(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  syncProtectionRulesButton?.addEventListener('click', handleProtectionRuleSync);
  enableProtectionRaidButton?.addEventListener('click', () => handleProtectionRaidChange(true));
  disableProtectionRaidButton?.addEventListener('click', () => handleProtectionRaidChange(false));
  quarantineReviewFilter?.addEventListener('change', renderQuarantineReviews);
  quarantineReviewList?.addEventListener('click', handleQuarantineReviewClick);
  quarantineBulkReleaseButton?.addEventListener('click', handleQuarantineBulkRelease);
  emergencyProfileInputs.forEach((input) => input.addEventListener('change', renderEmergencyImpact));
  activateEmergencyProfileButton?.addEventListener('click', handleEmergencyProfileActivation);
  restoreEmergencyProfileButton?.addEventListener('click', handleEmergencyProfileRestore);
  featureChannelSettingsForms.forEach((form) => {
    form.addEventListener('submit', handleFeatureChannelSettingsSave);
  });
  composer.addEventListener('submit', handleSend);
  messageColorPicker.addEventListener('input', handleMessageColorPickerInput);
  messageColorInput.addEventListener('input', handleMessageColorInput);
  savedMessagesContainer.addEventListener('click', handleSavedMessageClick);
  refreshCasesButton.addEventListener('click', () => {
    loadModerationCases(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  caseSearchInput.addEventListener('input', handleRememberedCaseFilters);
  caseActionFilter.addEventListener('change', handleRememberedCaseFilters);
  caseStatusFilter.addEventListener('change', handleRememberedCaseFilters);
  caseDateFilter.addEventListener('change', handleRememberedCaseFilters);
  caseList.addEventListener('click', handleCaseListClick);
  caseReasonForm.addEventListener('submit', handleCaseReasonSave);
  caseRevokeForm.addEventListener('submit', handleCaseRevocation);
  refreshVoiceRoomsButton.addEventListener('click', () => {
    loadVoiceRooms(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  voiceRoomSettingsForm.addEventListener('submit', handleVoiceRoomSettingsSave);
  voiceRoomList.addEventListener('click', handleVoiceRoomListClick);
  imageInput.addEventListener('change', handleImageChange);
  document.querySelector('#message-files').addEventListener('change', handleAttachmentChange);
  document.querySelector('#message-sender').addEventListener('change', updatePreview);
  enhanceDashboardSelect(document.querySelector('#message-sender'));
  addSectionButton.addEventListener('click', () => addSection(''));
  addDividerButton.addEventListener('click', () => addDivider('small'));
  addSpacerButton.addEventListener('click', () => addSpacerBlock('small'));
  addButtonButton.addEventListener('click', () => addButton('', ''));
  newMessageButton.addEventListener('click', () => {
    resetComposer();
    setActiveTab('messages');
  });
  refreshMessagesButton.addEventListener('click', () => {
    loadSavedMessages({ showNotification: true }).catch((error) => setSendStatus(error.message, 'error'));
  });
  importMessageButton.addEventListener('click', handleImportMessage);
  deleteMessageButton.addEventListener('click', handleDeleteMessage);
  saveMessageButton.addEventListener('click', handleSaveMessage);
  sectionsContainer.addEventListener('input', updatePreview);
  sectionsContainer.addEventListener('change', updatePreview);
  buttonsContainer.addEventListener('input', updatePreview);
  mailboxForm.addEventListener('submit', handleMailboxSend);
  mailboxForm.addEventListener('input', updateMailboxPreview);
  mailboxForm.addEventListener('change', updateMailboxPreview);
  mailboxImageInput.addEventListener('change', handleMailboxImageChange);
  mailboxColorPicker.addEventListener('input', handleMailboxColorPickerInput);
  mailboxColorInput.addEventListener('input', handleMailboxColorInput);
  addMailboxButton.addEventListener('click', () => addMailboxLinkButton({}, true));
  resetMailboxButton.addEventListener('click', resetMailboxBuilder);
  scheduleMailboxButton.addEventListener('click', handleMailboxSchedule);
  refreshMailboxScheduleButton.addEventListener('click', () => {
    loadScheduledMailboxPosts(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  scheduledMailboxList.addEventListener('click', handleScheduledMailboxClick);
  scheduledMailboxList.addEventListener('change', handleScheduledMailboxSelection);
  selectAllMailboxPosts?.addEventListener('change', handleSelectAllMailboxPosts);
  removeSelectedMailboxPosts?.addEventListener('click', handleRemoveSelectedMailboxPosts);
  mailboxButtonsContainer.addEventListener('input', updateMailboxPreview);
  discordChannelSelects.forEach((select) => {
    select.addEventListener('change', () => updateChannelSelectAppearance(select));
  });
  welcomeMessageForm.addEventListener('submit', handleSaveWelcomeMessage);
  welcomeMessageForm.addEventListener('input', updateWelcomePreview);
  welcomeMessageForm.addEventListener('change', updateWelcomePreview);
  refreshWelcomeMessageButton.addEventListener('click', () => {
    loadWelcomeMessageSettings(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  welcomeImageInput.addEventListener('change', handleWelcomeImageChange);
  welcomeColorPicker.addEventListener('input', handleWelcomeColorPickerInput);
  welcomeColorInput.addEventListener('input', handleWelcomeColorInput);
  addWelcomeSectionButton.addEventListener('click', () => addWelcomeSection('', null, true));
  addWelcomeDividerButton.addEventListener('click', () => addWelcomeLayoutBlock('divider', 'small'));
  addWelcomeSpacerButton.addEventListener('click', () => addWelcomeLayoutBlock('spacer', 'small'));
  addWelcomeButtonButton.addEventListener('click', () => addWelcomeMessageButton({}, true));
  welcomeSectionsContainer.addEventListener('click', handleWelcomeSectionsClick);
  welcomeButtonsContainer.addEventListener('click', handleWelcomeButtonsClick);
  liveEmbedForm.addEventListener('submit', handleSaveLiveEmbed);
  liveEmbedForm.addEventListener('input', updateLiveEmbedPreview);
  liveEmbedForm.addEventListener('change', updateLiveEmbedPreview);
  refreshLiveEmbedButton.addEventListener('click', () => {
    loadLiveEmbedSettings(true).catch((error) => setSendStatus(error.message, 'error'));
  });
  liveColorPicker.addEventListener('input', handleLiveColorPickerInput);
  liveColorInput.addEventListener('input', handleLiveColorInput);
  addLiveFieldButton.addEventListener('click', () => addLiveEmbedField({}, true));
  addLiveDividerButton.addEventListener('click', () => addLiveEmbedLayoutBlock('divider'));
  addLiveSpacerButton.addEventListener('click', () => addLiveEmbedLayoutBlock('spacer'));
  liveFieldsContainer.addEventListener('click', handleLiveFieldsClick);
  addLiveButton.addEventListener('click', () => addLiveEmbedButton({}, true));
  liveButtonsContainer.addEventListener('click', handleLiveButtonsClick);
  addYouTubeSourceButton.addEventListener('click', () => addYouTubeSource({}, true));
  youtubeSourcesContainer.addEventListener('click', handleYouTubeSourcesClick);
  liveDeliveryModeInputs.forEach((input) => {
    input.addEventListener('change', renderTwitchDeliveryControls);
  });
  liveFeaturedUserSearch.addEventListener('input', handleLiveFeaturedUserSearchInput);
  liveFeaturedUserSearch.addEventListener('focus', handleLiveFeaturedUserSearchInput);
  liveFeaturedUserResults.addEventListener('click', handleLiveFeaturedUserResultClick);
  clearLiveFeaturedUserButton.addEventListener('click', clearLiveFeaturedUser);
  embedBuilderButtons.forEach((button) => {
    button.addEventListener('click', () => activateEmbedBuilder(button.dataset.embedBuilder));
  });
  window.addEventListener('beforeunload', (event) => {
    const hasUnsavedChanges = state.configurationDirty
      || [...state.builderManagers.values()].some((manager) => manager.bar?.classList.contains('is-dirty'));

    if (hasUnsavedChanges) {
      event.preventDefault();
      event.returnValue = '';
    }
  });
  window.addEventListener('focus', refreshServerRail);
  window.setInterval(refreshServerRail, 15000);
  document.addEventListener('visibilitychange', () => {
    refreshServerRail();
    if (!document.hidden && getActiveTab() === 'messages' && !dashboardView.hidden) {
      loadSavedMessages({ silent: true }).catch(() => null);
    }
  });
}

function setNavigationOpen(open) {
  const visible = compactScreen.matches && open;
  const wasOpen = dashboardView.classList.contains('navigation-open');
  dashboardView.classList.toggle('navigation-open', visible);
  navigationToggle.setAttribute('aria-expanded', String(visible));
  serverNavigation.inert = compactScreen.matches && !visible;
  dashboardTopbar.inert = visible;
  document.querySelector('.dashboard-layout').inert = visible;

  if (visible) {
    closeOverviewCommandPalette();
    positionChannelSelection(true);
    serverNavigation.querySelector('.nav-close').focus({ preventScroll: true });
  } else if (wasOpen && compactScreen.matches) {
    navigationToggle.focus({ preventScroll: true });
  }
}

function positionChannelSelection(instant = false) {
  const active = dashboardSidebar.querySelector('[aria-selected="true"], button.is-current');
  if (!active || !dashboardSidebar.clientHeight) return;
  const top = active.offsetTop;
  const bottom = top + active.offsetHeight;
  const padding = 12;
  const upper = dashboardSidebar.querySelector('.guild-header').offsetHeight + padding;
  const lower = dashboardSidebar.clientHeight - parseFloat(getComputedStyle(dashboardSidebar).paddingBottom);
  const scrollY = dashboardSidebar.scrollTop;
  const target = top - scrollY < upper ? top - upper
    : bottom - scrollY > lower ? bottom - lower : scrollY;
  const snap = instant || reducedMotion.matches || Math.abs(target - scrollY) > dashboardSidebar.clientHeight;
  if (target !== scrollY) {
    dashboardSidebar.scrollTo({ top: target, behavior: snap ? 'instant' : 'smooth' });
  }
  // The highlight lives inside the scrollable channel list, under the buttons.
  channelSelection.style.transitionDuration = snap ? '0ms' : '';
  channelSelection.style.height = active.offsetHeight + 'px';
  channelSelection.style.transform = 'translateY(' + top + 'px)';
  channelSelection.classList.add('placed');
}

function animateChannelHeader() {
  if (reducedMotion.matches) return;
  document.querySelectorAll('#channel-header-icon, #channel-header-name, #channel-header-topic').forEach((item, index) => {
    item.getAnimations().forEach((animation) => animation.cancel());
    item.animate([
      { opacity: 0.35, transform: index ? 'translateX(-5px)' : 'scale(.82)' },
      { opacity: 1, transform: 'none' },
    ], { duration: 180, delay: index * 14, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.25,1)' });
  });
}

async function checkApiStatus() {
  setApiStatus(`Checking API on ${window.location.origin}...`, '');

  try {
    const health = await api('/health');
    const ping = await api('/api/ping');
    const botText = ping.botReady || health.botReady ? `Bot online${ping.tag ? `: ${ping.tag}` : ''}` : 'Bot not ready';

    renderDiscordLoginAvailability(ping);
    setApiStatus(`API connected. ${botText}.`, 'success');
  } catch (error) {
    setApiStatus(`API check failed on ${window.location.origin}: ${error.message}`, 'error');
  }
}

function renderDiscordLoginAvailability(ping) {
  const enabled = Boolean(ping.discordOauthEnabled);
  const missing = Array.isArray(ping.discordOauthStatus?.missing)
    ? ping.discordOauthStatus.missing
    : [];

  discordLoginWrap.hidden = false;
  discordLoginWrap.classList.toggle('is-unavailable', !enabled);
  discordLoginButton.hidden = !enabled;
  discordLoginStatus.textContent = enabled
    ? 'Your server role decides what you can view and change.'
    : missing.length
      ? `Discord sign-in is not active in this deployment. Missing: ${missing.join(', ')}.`
      : 'Discord sign-in is not active in this deployment. Restart Bean after checking its OAuth variables.';
}

async function handleLogout() {
  await api('/api/logout', { method: 'POST', body: {} }).catch(() => null);
  clearSessionToken();
  stopSavedMessagesSync();
  stopVoiceRoomSync();
  stopOverviewSync();
  stopMailboxScheduleSync();
  stopDashboardNotifications();
  state.session = null;
  window.history.replaceState({}, '', '/login');
  showLogin();
}

async function handleSend(event) {
  event.preventDefault();
  setSendStatus('', '');
  sendButton.disabled = true;

  try {
    const payload = collectPayload();
    const result = await api('/api/send-message', {
      method: 'POST',
      body: { ...payload, ...(payload.sender === 'webhook' ? { webhookUrl: document.querySelector('#message-webhook-url').value.trim() } : {}) },
    });

    const link = result.url ? ` Message: ${result.url}` : '';
    markBuilderSaved('message', 'Published to Discord');
    setSendStatus(`Sent to ${payload.channelId}.${link}`, 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    sendButton.disabled = false;
  }
}

async function handleMailboxSend(event) {
  event.preventDefault();
  const payload = collectMailboxPayload();

  if (!validateMailboxPost()) {
    return;
  }

  sendMailboxButton.disabled = true;

  try {
    const result = await api('/api/mailbox/send', {
      method: 'POST',
      body: payload,
    });
    const link = result.url ? ` Message: ${result.url}` : '';

    markBuilderSaved('mailbox', 'Published to Discord');
    setSendStatus(`Sent to ${getDiscordChannelLabel(result.channelId)}.${link}`, 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    sendMailboxButton.disabled = false;
  }
}

async function handleMailboxSchedule() {
  if (!validateMailboxPost()) {
    return;
  }

  if (!mailboxScheduleAtInput.value) {
    setSendStatus('Choose when Bean should publish this Mailbox post.', 'error');
    mailboxScheduleAtInput.focus();
    return;
  }

  const scheduledAt = new Date(mailboxScheduleAtInput.value);

  if (Number.isNaN(scheduledAt.getTime()) || scheduledAt.getTime() < Date.now() + 5000) {
    setSendStatus('Choose a publish time at least five seconds from now.', 'error');
    mailboxScheduleAtInput.focus();
    return;
  }

  scheduleMailboxButton.disabled = true;

  try {
    const result = await api('/api/mailbox/scheduled', {
      method: 'POST',
      body: {
        title: mailboxTitleInput.value.trim(),
        scheduledAt: scheduledAt.toISOString(),
        channelId: mailboxChannelInput.value,
        payload: collectMailboxPayload(),
      },
    });

    await loadScheduledMailboxPosts(false);
    markBuilderSaved('mailbox', 'Scheduled with Bean');
    setSendStatus(
      `Scheduled "${result.job.title}" for ${formatDashboardCaseDateTime(result.job.scheduledAt)}.`,
      'success',
    );
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    scheduleMailboxButton.disabled = false;
  }
}

function validateMailboxPost() {
  if (!mailboxChannelInput.value) {
    setSendStatus('Choose a destination channel before publishing.', 'error');
    mailboxChannelInput.focus();
    return false;
  }

  if (!mailboxTitleInput.value.trim()) {
    setSendStatus('Add a mailbox headline before publishing.', 'error');
    mailboxTitleInput.focus();
    return false;
  }

  if (!mailboxBodyInput.value.trim()) {
    setSendStatus('Add a mailbox message before publishing.', 'error');
    mailboxBodyInput.focus();
    return false;
  }

  return true;
}

function resetMailboxBuilder() {
  mailboxForm.reset();
  setChannelSelectValue(mailboxChannelInput, state.discordChannelDefaults.mailbox || '');
  mailboxTypeInput.value = 'Update';
  mailboxColorPicker.value = '#8FA1BE';
  mailboxColorInput.value = '#8FA1BE';
  mailboxImageInput.value = '';
  mailboxButtonsContainer.replaceChildren();
  state.mailboxImage = null;
  setDefaultMailboxScheduleTime();
  updateMailboxButtonLimit();
  updateMailboxPreview();
}

function setDefaultMailboxScheduleTime() {
  const minimum = new Date(Date.now() + 10000);
  const suggested = new Date(Date.now() + 60 * 60 * 1000);

  mailboxScheduleAtInput.min = toLocalDateTimeValue(minimum);
  mailboxScheduleAtInput.value = toLocalDateTimeValue(suggested);
}

function toLocalDateTimeValue(date) {
  const localTime = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localTime.toISOString().slice(0, 16);
}

async function loadScheduledMailboxPosts(showNotification = false) {
  const result = await api('/api/mailbox/scheduled');

  state.scheduledMailboxPosts = Array.isArray(result.jobs) ? result.jobs : [];
  state.mailboxScheduleStorage = result.storage || null;
  state.overviewLoaded.scheduled = true;
  renderScheduledMailboxPosts();
  renderOverviewSummary();

  if (showNotification) {
    setSendStatus('Scheduled Mailbox queue refreshed.', 'success');
  }
}

function renderScheduledMailboxPosts() {
  const jobs = state.scheduledMailboxPosts;
  const storage = state.mailboxScheduleStorage;
  const visibleIds = new Set(jobs.map((job) => job.id));

  state.selectedMailboxPosts = new Set(
    [...state.selectedMailboxPosts].filter((id) => visibleIds.has(id)),
  );

  mailboxScheduleStorage.classList.remove('ready', 'offline');
  mailboxScheduleStorage.textContent = storage?.persistent ? 'Queue saved persistently' : 'Queue storage is temporary';
  mailboxScheduleStorage.classList.add(storage?.persistent ? 'ready' : 'offline');
  scheduledMailboxList.replaceChildren();

  if (jobs.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'schedule-empty';
    empty.innerHTML = '<i class="fa-regular fa-calendar-check" aria-hidden="true"></i><span>No scheduled posts yet.</span>';
    scheduledMailboxList.append(empty);
    renderMailboxBulkActions();
    return;
  }

  for (const job of jobs) {
    const item = document.createElement('article');
    const selection = document.createElement('label');
    const checkbox = document.createElement('input');
    const icon = document.createElement('span');
    const copy = document.createElement('div');
    const heading = document.createElement('div');
    const title = document.createElement('strong');
    const badge = document.createElement('span');
    const meta = document.createElement('p');
    const actions = document.createElement('div');
    const remove = document.createElement('button');

    item.className = 'scheduled-mailbox-item';
    selection.className = 'scheduled-mailbox-select';
    selection.setAttribute('aria-label', `Select ${job.title}`);
    checkbox.type = 'checkbox';
    checkbox.dataset.selectMailboxPost = job.id;
    checkbox.checked = state.selectedMailboxPosts.has(job.id);
    selection.append(checkbox);
    icon.className = 'scheduled-mailbox-icon';
    icon.innerHTML = `<i class="fa-solid ${getScheduleIcon(job.status)}" aria-hidden="true"></i>`;
    copy.className = 'scheduled-mailbox-copy';
    heading.className = 'scheduled-mailbox-heading';
    title.textContent = job.title;
    badge.className = `schedule-status ${job.status}`;
    badge.textContent = capitalizeDashboardText(job.status);
    meta.textContent = getScheduledMailboxMeta(job);
    actions.className = 'scheduled-mailbox-actions';
    remove.type = 'button';
    remove.className = job.status === 'scheduled' || job.status === 'failed' ? 'danger' : 'secondary';
    remove.dataset.scheduledMailboxId = job.id;
    remove.dataset.scheduledMailboxTitle = job.title;
    remove.disabled = job.status === 'publishing';
    remove.textContent = job.status === 'scheduled' ? 'Cancel' : 'Remove';

    if (job.url) {
      const open = document.createElement('a');
      open.className = 'button-link secondary';
      open.href = job.url;
      open.target = '_blank';
      open.rel = 'noopener noreferrer';
      open.textContent = 'Open';
      actions.append(open);
    }

    actions.append(remove);
    heading.append(title, badge);
    copy.append(heading, meta);

    if (job.lastError) {
      const error = document.createElement('p');
      error.textContent = job.lastError;
      error.title = job.lastError;
      copy.append(error);
    }

    item.append(selection, icon, copy, actions);
    scheduledMailboxList.append(item);
  }

  renderMailboxBulkActions();
}

function getScheduleIcon(status) {
  return {
    scheduled: 'fa-clock',
    publishing: 'fa-paper-plane',
    sent: 'fa-circle-check',
    failed: 'fa-triangle-exclamation',
  }[status] || 'fa-envelope';
}

function getScheduledMailboxMeta(job) {
  const destination = job.channelId ? ` · ${getDiscordChannelLabel(job.channelId)}` : '';

  if (job.status === 'sent') {
    return `Published ${formatDashboardCaseDateTime(job.sentAt || job.updatedAt)}${destination}`;
  }

  if (job.status === 'failed') {
    const retry = job.nextAttemptAt
      ? ` · retrying ${formatDashboardCaseDateTime(job.nextAttemptAt)}`
      : ' · retry limit reached';
    return `Publish failed (${job.attempts}/3)${retry}${destination}`;
  }

  if (job.status === 'publishing') {
    return `Bean is publishing this post now${destination}.`;
  }

  return `Publishes ${formatDashboardCaseDateTime(job.scheduledAt)}${destination}`;
}

async function handleScheduledMailboxClick(event) {
  const button = event.target.closest('[data-scheduled-mailbox-id]');

  if (!button) {
    return;
  }

  const title = button.dataset.scheduledMailboxTitle || 'this post';

  if (!window.confirm(`Remove "${title}" from the Mailbox queue?`)) {
    return;
  }

  button.disabled = true;

  try {
    await api(`/api/mailbox/scheduled/${encodeURIComponent(button.dataset.scheduledMailboxId)}`, {
      method: 'DELETE',
    });
    await loadScheduledMailboxPosts(false);
    setSendStatus(`Removed "${title}" from the Mailbox queue.`, 'success');
  } catch (error) {
    button.disabled = false;
    setSendStatus(error.message, 'error');
  }
}

function handleScheduledMailboxSelection(event) {
  const checkbox = event.target.closest('[data-select-mailbox-post]');

  if (!checkbox) {
    return;
  }

  if (checkbox.checked) {
    state.selectedMailboxPosts.add(checkbox.dataset.selectMailboxPost);
  } else {
    state.selectedMailboxPosts.delete(checkbox.dataset.selectMailboxPost);
  }

  renderMailboxBulkActions();
}

function handleSelectAllMailboxPosts() {
  if (selectAllMailboxPosts.checked) {
    state.scheduledMailboxPosts.forEach((job) => state.selectedMailboxPosts.add(job.id));
  } else {
    state.selectedMailboxPosts.clear();
  }

  scheduledMailboxList.querySelectorAll('[data-select-mailbox-post]').forEach((checkbox) => {
    checkbox.checked = state.selectedMailboxPosts.has(checkbox.dataset.selectMailboxPost);
  });
  renderMailboxBulkActions();
}

async function handleRemoveSelectedMailboxPosts() {
  const selected = [...state.selectedMailboxPosts];

  if (selected.length === 0 || !window.confirm(`Remove ${selected.length} selected post${selected.length === 1 ? '' : 's'} from the Mailbox queue?`)) {
    return;
  }

  removeSelectedMailboxPosts.disabled = true;
  removeSelectedMailboxPosts.textContent = 'Removing…';
  const results = await Promise.allSettled(
    selected.map((id) => api(`/api/mailbox/scheduled/${encodeURIComponent(id)}`, { method: 'DELETE' })),
  );
  const removed = results.filter((result) => result.status === 'fulfilled').length;

  state.selectedMailboxPosts.clear();
  await loadScheduledMailboxPosts(false);
  removeSelectedMailboxPosts.textContent = 'Remove selected';
  setSendStatus(
    removed === selected.length
      ? `Removed ${removed} scheduled post${removed === 1 ? '' : 's'}.`
      : `Removed ${removed} of ${selected.length} selected posts.`,
    removed === selected.length ? 'success' : 'error',
  );
}

function renderMailboxBulkActions() {
  const selected = state.selectedMailboxPosts.size;
  const total = state.scheduledMailboxPosts.length;

  mailboxSelectionCount.textContent = selected
    ? `${selected} post${selected === 1 ? '' : 's'} selected`
    : 'No posts selected';
  removeSelectedMailboxPosts.disabled = selected === 0;
  selectAllMailboxPosts.disabled = total === 0;
  selectAllMailboxPosts.checked = total > 0 && selected === total;
  selectAllMailboxPosts.indeterminate = selected > 0 && selected < total;
}

function startMailboxScheduleSync() {
  if (state.mailboxScheduleRefreshTimer) {
    return;
  }

  state.mailboxScheduleRefreshTimer = window.setInterval(() => {
    if (document.hidden || dashboardView.hidden || getActiveTab() !== 'mailbox') {
      return;
    }

    loadScheduledMailboxPosts(false).catch(() => null);
  }, 10000);
}

function stopMailboxScheduleSync() {
  if (!state.mailboxScheduleRefreshTimer) {
    return;
  }

  window.clearInterval(state.mailboxScheduleRefreshTimer);
  state.mailboxScheduleRefreshTimer = null;
}

async function handleMailboxImageChange() {
  const file = mailboxImageInput.files[0];

  if (!file) {
    state.mailboxImage = null;
    updateMailboxPreview();
    return;
  }

  if (!file.type.startsWith('image/')) {
    setSendStatus('Select a PNG, JPG, GIF, or WebP image.', 'error');
    mailboxImageInput.value = '';
    state.mailboxImage = null;
    updateMailboxPreview();
    return;
  }

  state.mailboxImage = {
    name: file.name,
    dataUrl: await readFileAsDataUrl(file),
  };
  updateMailboxPreview();
}

function handleMailboxColorPickerInput() {
  mailboxColorInput.value = mailboxColorPicker.value.toUpperCase();
  updateMailboxPreview();
}

function handleMailboxColorInput() {
  const color = normalizeMessageColor(mailboxColorInput.value);

  if (color) {
    mailboxColorPicker.value = color;
  }

  updateMailboxPreview();
}

function addMailboxLinkButton(values = {}, focus = false) {
  if (mailboxButtonsContainer.children.length >= 5) {
    setSendStatus('Mailbox posts support up to five link buttons.', 'error');
    return;
  }

  const block = document.createElement('section');

  block.className = 'button-block mailbox-link-button';
  block.innerHTML = `
    <div class="block-header">
      <h2>Link Button</h2>
      <button class="secondary remove-mailbox-button" type="button">Remove</button>
    </div>
    <div class="button-fields button-fields-with-emoji">
      <label class="field">
        Label
        <input class="mailbox-button-label" maxlength="80" placeholder="Read more" />
      </label>
      <label class="field">
        Emoji
        <input class="mailbox-button-emoji" maxlength="100" placeholder="Optional" />
      </label>
      <label class="field">
        URL
        <input class="mailbox-button-url" type="url" placeholder="https://..." />
      </label>
    </div>
  `;

  block.querySelector('.mailbox-button-label').value = values.label || '';
  block.querySelector('.mailbox-button-emoji').value = values.emoji || '';
  block.querySelector('.mailbox-button-url').value = values.url || '';
  block.querySelector('.remove-mailbox-button').addEventListener('click', () => {
    block.remove();
    updateMailboxButtonLimit();
    updateMailboxPreview();
  });

  mailboxButtonsContainer.append(block);
  updateMailboxButtonLimit();
  updateMailboxPreview();

  if (focus) {
    block.querySelector('.mailbox-button-label').focus();
  }
}

function updateMailboxButtonLimit() {
  const count = mailboxButtonsContainer.children.length;

  addMailboxButton.disabled = count >= 5;
  addMailboxButton.textContent = count >= 5 ? 'Button Limit Reached' : 'Add Button';
}

function collectMailboxPayload(options = {}) {
  const preview = Boolean(options.preview);
  const postType = mailboxTypeInput.value.trim();
  const title = mailboxTitleInput.value.trim() || (preview ? 'Your headline will appear here' : '');
  const body = mailboxBodyInput.value.trim() || (preview ? 'Write an update, a piece of news, or anything else for the mailbox.' : '');
  const note = mailboxNoteInput.value.trim();
  const heading = `# ${postType ? `${postType}: ` : ''}${title}`.trim();
  const blocks = [
    {
      type: 'text',
      content: [heading, body].filter(Boolean).join('\n\n'),
    },
  ];

  if (note) {
    blocks.push(
      { type: 'divider', spacing: 'small' },
      { type: 'text', content: note },
    );
  }

  return {
    mailboxTitle: title,
    channelId: mailboxChannelInput.value,
    color: mailboxColorInput.value.trim(),
    image: state.mailboxImage,
    blocks,
    buttons: [...mailboxButtonsContainer.querySelectorAll('.mailbox-link-button')].map((block) => ({
      label: block.querySelector('.mailbox-button-label').value,
      emoji: block.querySelector('.mailbox-button-emoji').value,
      url: block.querySelector('.mailbox-button-url').value,
    })),
    allowMentions: mailboxAllowMentionsInput.checked,
  };
}

function updateMailboxPreview() {
  const payload = collectMailboxPayload({ preview: true });
  const color = normalizeMessageColor(payload.color) || '#8FA1BE';
  const previewButtons = payload.buttons.filter((button) => button.label.trim() && button.url.trim());

  mailboxPreviewType.textContent = mailboxTypeInput.value.trim() || 'Mailbox';
  updateMailboxDestination();
  mailboxDiscordPreview.style.setProperty('--preview-accent', color);
  mailboxPreviewImage.hidden = !state.mailboxImage;

  if (state.mailboxImage) {
    mailboxPreviewImage.src = state.mailboxImage.dataUrl;
  } else {
    mailboxPreviewImage.removeAttribute('src');
  }

  mailboxPreviewSections.replaceChildren();

  for (const block of payload.blocks) {
    if (block.type === 'text') {
      mailboxPreviewSections.append(createTextPreviewBlock(block));
      continue;
    }

    const layout = document.createElement('div');

    layout.className = `preview-layout preview-layout-${block.type} preview-layout-${block.spacing}`;
    layout.setAttribute('aria-hidden', 'true');
    mailboxPreviewSections.append(layout);
  }

  mailboxPreviewButtons.replaceChildren();

  for (const button of previewButtons) {
    const anchor = document.createElement('a');

    anchor.className = 'preview-button';
    anchor.href = button.url;
    anchor.target = '_blank';
    anchor.rel = 'noreferrer';
    appendPreviewButtonContent(anchor, button);
    mailboxPreviewButtons.append(anchor);
  }
}

async function refreshBotSettings(showNotification = false) {
  if (state.botProfileBusy) return;
  if (hasProfileDraft() && (!showNotification || !window.confirm(`Discard your unsaved profile changes for ${state.guildName}?`))) return;
  setProfileBusy(true);
  try {
    renderBotSettings(await api('/api/bot'));
    if (showNotification) setSendStatus('Server profile refreshed.', 'success');
  } finally {
    setProfileBusy(false);
  }
}

function setProfileBusy(busy) {
  state.botProfileBusy = busy;
  refreshBotButton.disabled = busy;
  const canEdit = state.session?.permissions?.editBotProfile && state.botProfile?.botReady;
  botProfileControls.forEach((control) => { control.disabled = busy || !canEdit; });
}

function renderBotSettings(bot, field = 'all') {
  if (!bot?.ok || bot.guildId !== selectedGuildId) {
    throw new Error('Could not verify the server profile. Refresh the dashboard.');
  }
  state.botProfile = bot;
  state.session.botIdentity = { displayName: bot.displayName, avatarUrl: bot.avatarUrl };
  renderBotIdentity(bot);
  updatePreview();
  setBotStatus(Boolean(bot.botReady), bot.tag);
  botProfileScope.textContent = state.session?.permissions?.editBotProfile
    ? `Changes apply only to ${bot.guildName}.`
    : 'Only Bean’s owner can edit this server profile.';
  botProfileTag.textContent = bot.tag || 'Bot not ready';
  botProfileId.textContent = bot.id ? `ID ${bot.id}` : 'Waiting for Discord';
  if (field === 'all' || field === 'nickname') {
    botNicknameInput.value = bot.nickname || '';
    botNicknameInput.placeholder = bot.accountDisplayName;
  }
  if (field === 'all' || field === 'bio') {
    botBioInput.value = bot.overrides.bio ? bot.bio : '';
    botBioInput.placeholder = bot.accountBio || 'Write a server bio';
  }
  for (const kind of ['avatar', 'banner']) {
    const input = kind === 'avatar' ? botAvatarInput : botBannerInput;
    if (field === 'all' || field === kind) input.value = '';
    if (!input.files.length) previewBotImage(kind, bot[kind + 'Url']);
  }
  previewServerText();
}

function hasProfileDraft() {
  const bot = state.botProfile;
  return Boolean(bot && (
    botNicknameInput.value !== bot.nickname
    || botBioInput.value !== (bot.overrides.bio ? bot.bio : '')
    || botAvatarInput.files.length || botBannerInput.files.length
  ));
}

function previewServerText() {
  const bot = state.botProfile;
  if (!bot) return;
  botProfileState.textContent = hasProfileDraft() ? 'Preview · Unsaved changes' : 'Server profile';
  botProfileName.textContent = botNicknameInput.value.trim() || bot.accountDisplayName;
  botBioPreview.textContent = botBioInput.value.trim() || bot.accountBio;
  botBioPreview.hidden = !botBioPreview.textContent;
  botBioCount.textContent = `${botBioInput.value.length} / 190`;
}

function previewBotImage(kind, url) {
  const preview = kind === 'avatar' ? botAvatarPreview : botBannerPreview;
  if (url) preview.src = url;
  else preview.removeAttribute('src');
  preview.hidden = !url;
  if (kind === 'banner') botBannerPlaceholder.hidden = Boolean(url);
}

async function handleBotImageChange(kind) {
  const input = kind === 'avatar' ? botAvatarInput : botBannerInput;
  const file = input.files[0];
  previewServerText();
  if (file) {
    try {
      if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) throw new Error('Choose a PNG, JPG, WebP or GIF.');
      if (file.size > state.session.uploadLimits.maxFileBytes) throw new Error('This image exceeds the dashboard upload limit.');
      const url = await readFileAsDataUrl(file);
      if (file === input.files[0]) previewBotImage(kind, url);
      return;
    } catch (error) {
      if (file !== input.files[0]) return;
      input.value = '';
      previewServerText();
      setSendStatus(error.message, 'error');
    }
  }
  previewBotImage(kind, state.botProfile?.[kind + 'Url']);
}

async function handleUpdateBotImage(kind) {
  const input = kind === 'avatar' ? botAvatarInput : botBannerInput;
  const file = input.files[0];
  if (!file) return setSendStatus(`Choose a server ${kind} first.`, 'error');
  try {
    const dataUrl = await readFileAsDataUrl(file);
    if (file === input.files[0]) await saveServerProfile(kind, { image: { dataUrl } });
  } catch (error) {
    setSendStatus(error.message, 'error');
  }
}

async function saveServerProfile(action, body) {
  if (state.botProfileBusy || !state.session?.permissions?.editBotProfile) return;
  setProfileBusy(true);
  try {
    const bot = await api(`/api/bot/${action}`, { method: 'POST', body });
    renderBotSettings(bot, body.field || action);
    const label = body.field === 'all' ? 'profile' : body.field || action;
    setSendStatus(`Bean’s ${label} ${action === 'reset' ? 'reset' : 'updated'} in ${bot.guildName}.`, 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    setProfileBusy(false);
  }
}

const dashboardConfigurationDefinitions = {
  roles: {
    founder: ['Founder role', 'Full bot and dashboard ownership.'],
    staff: ['Staff role', 'Full dashboard access below Founder ownership.'],
    moderator: ['Moderator role', 'Cases, members, tickets, and voice operations.'],
    live: ['Going Live role', 'Granted to members streaming on Twitch.'],
    autoJoin: ['Role on join', 'Automatically assigned to new members. Also configurable on the Welcome page.'],
    newUpload: ['New Upload role', 'Mentioned for YouTube upload alerts.'],
  },
  features: {
    welcomeMessages: ['Welcome messages', 'Greet new members with the saved Welcome template.', 'fa-hand-sparkles'],
    inviteModeration: ['Invite moderation', 'Remove unauthorized Discord invites and timeout the sender.', 'fa-link-slash'],
    streamMonitor: ['Twitch monitor', 'Detect featured streams and manage the Going Live role.', 'fa-brands fa-twitch'],
    youtubeMonitor: ['YouTube monitor', 'Check the channel feed and publish new upload alerts.', 'fa-brands fa-youtube'],
    temporaryVoice: ['Temporary voice rooms', 'Create member-owned rooms from the configured lobby.', 'fa-headphones'],
    tickets: ['Ticket system', 'Let members create private support tickets.', 'fa-ticket'],
    reactionRoles: ['Reaction roles', 'Map reactions on any Discord message to self-serve roles.', 'fa-icons'],
    beanProtection: ['Bean Protection', 'Combine Discord AutoMod with behavioral detection, escalation, and raid response.', 'fa-shield-heart'],
    detailedLogging: ['Detailed audit logging', 'Record message, member, voice, role, and channel changes.', 'fa-clipboard-list'],
  },
};
const auditLoggingChannelDefinitions = {
  caseFiles: ['Case files', 'Warnings, timeouts, kicks, bans, case edits, and revocations.'],
  entryLog: ['Entry log', 'Member joins, leaves, and invite-moderation actions.'],
  signalLog: ['Message log', 'Message edits, deletes, bulk deletes, and attachments.'],
  lineLog: ['Voice log', 'Voice joins, moves, sessions, and state changes.'],
  operationLog: ['Operation log', 'Bot startup, dashboard changes, publishing, scheduled events, and voice-room actions.'],
  systemLog: ['System log', 'Channel, role, permission, and user changes.'],
  ticketLogs: ['Ticket log', 'Choose a private staff channel for ticket openings, closures, and transcripts.'],
};

async function loadDashboardConfiguration(showNotification = false) {
  if (!dashboardConfigForm) {
    return;
  }

  dashboardConfigForm.classList.add('is-loading');

  try {
    const [result, rolesResult, optionsResult] = await Promise.all([
      api('/api/configuration'),
      api('/api/roles').catch(() => ({ roles: [] })),
      api('/api/configuration-options').catch(() => ({ channels: state.discordChannels })),
    ]);

    state.configuration = cloneData(result.settings);
    state.savedConfiguration = cloneData(result.settings);
    state.configurationDiagnostics = result.diagnostics;
    state.configurationStorage = result.storage;
    state.configurationOauth = result.oauth;
    state.discordRoles = Array.isArray(rolesResult.roles) ? rolesResult.roles : [];
    state.configurationChannels = Array.isArray(optionsResult.channels)
      ? optionsResult.channels
      : state.discordChannels;
    state.configurationDirty = false;
    renderDashboardConfiguration();

    if (showNotification) {
      setSendStatus('Configuration and Discord checks refreshed.', 'success');
    }
  } finally {
    dashboardConfigForm.classList.remove('is-loading');
  }
}

function renderDashboardConfiguration() {
  if (!state.configuration) {
    return;
  }

  renderConfigurationRoles();
  renderConfigurationDiagnostics();
  renderConfigurationAudit();
  renderConfigurationSummary();
  renderFeatureControls();
  setDashboardConfigDirty(false);
  applySessionPermissions(state.session?.permissions || {});
}

function renderConfigurationChannelSelect(select, key, selectedValue) {
  const channels = state.configurationChannels.filter((channel) =>
    key === 'tempVoiceTrigger' ? channel.voice : channel.sendable !== false);
  const placeholder = document.createElement('option');
  const groups = new Map();

  placeholder.value = '';
  placeholder.textContent = key === 'tempVoiceTrigger'
    ? 'No voice lobby selected'
    : 'No channel selected';
  select.replaceChildren(placeholder);

  for (const channel of channels) {
    const groupName = channel.parentName || 'Server channels';

    if (!groups.has(groupName)) {
      groups.set(groupName, []);
    }
    groups.get(groupName).push(channel);
  }

  for (const [groupName, groupedChannels] of groups) {
    const group = document.createElement('optgroup');

    group.label = groupName;

    for (const channel of groupedChannels) {
      const option = document.createElement('option');

      option.value = channel.id;
      option.textContent = `${channel.voice ? '🔊' : '#'} ${channel.name}`;
      group.append(option);
    }
    select.append(group);
  }

  setSelectValueWithUnavailableOption(select, selectedValue, 'Unavailable channel');
  updateChannelSelectAppearance(select);
  enhanceDashboardSelect(select);
}

function renderConfigurationRoles() {
  configRoleGrid.replaceChildren();

  for (const [key, [label, description]] of Object.entries(dashboardConfigurationDefinitions.roles)) {
    const card = document.createElement('label');
    const heading = document.createElement('span');
    const title = document.createElement('strong');
    const copy = document.createElement('small');
    const shell = document.createElement('span');
    const icon = document.createElement('span');
    const select = document.createElement('select');
    const placeholder = document.createElement('option');
    const chevron = document.createElement('i');

    card.className = 'config-field-card';
    heading.className = 'config-field-heading';
    title.textContent = label;
    copy.textContent = description;
    heading.append(title, copy);
    shell.className = 'cozy-role-select';
    icon.className = 'cozy-role-select-icon';
    icon.innerHTML = '<i class="fa-solid fa-at" aria-hidden="true"></i>';
    select.id = `config-role-${key}`;
    select.dataset.configRole = key;
    placeholder.value = '';
    placeholder.textContent = 'No role selected';
    select.append(placeholder);

    for (const role of state.discordRoles) {
      const option = document.createElement('option');

      option.value = role.id;
      option.textContent = `@ ${role.name}`;
      select.append(option);
    }

    setSelectValueWithUnavailableOption(
      select,
      state.configuration.roles[key],
      'Unavailable role',
    );
    chevron.className = 'fa-solid fa-chevron-down cozy-role-select-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    shell.append(icon, select, chevron);
    card.append(heading, shell);
    configRoleGrid.append(card);
    enhanceDashboardSelect(select);
  }
}

function renderConfigurationDiagnostics() {
  const checks = state.configurationDiagnostics?.checks || [];
  const attention = checks.filter((check) => check.status !== 'ready' && isVisibleConfigurationCheck(check));

  renderDiagnosticItems(configDiagnosticList, checks.filter(isVisibleConfigurationCheck));
  renderDiagnosticItems(configAttentionList, attention.slice(0, 8), {
    emptyMessage: 'Everything required by your enabled features is connected.',
  });
  configAttentionCount.textContent = attention.length ? `${attention.length} to review` : 'All clear';
  configAttentionCount.classList.toggle('ready', attention.length === 0);
  configAttentionCount.classList.toggle('offline', attention.length > 0);
}

function renderDiagnosticItems(container, checks, options = {}) {
  container.replaceChildren();

  if (checks.length === 0) {
    const empty = document.createElement('div');

    empty.className = 'config-diagnostic-empty';
    empty.innerHTML = `<i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>${escapeHtml(options.emptyMessage || 'No checks are available yet.')}</span>`;
    container.append(empty);
    return;
  }

  for (const check of checks) {
    const item = document.createElement('article');
    const icon = getDiagnosticIcon(check.status);

    item.className = `config-diagnostic-item ${check.status}`;
    item.innerHTML = `
      <span><i class="fa-solid ${icon}" aria-hidden="true"></i></span>
      <div><strong>${escapeHtml(check.label)}</strong><p>${escapeHtml(check.message)}</p></div>
      <small>${escapeHtml(check.group)}</small>
    `;

    if (['channels', 'roles'].includes(check.group)) {
      const action = document.createElement('button');

      action.type = 'button';
      action.className = 'secondary';
      action.textContent = 'Fix';
      action.addEventListener('click', () => {
        if (check.group === 'channels') {
          setActiveTab(getChannelOwnerTab(check.key));
          return;
        }

        setConfigSection('roles');
      });
      item.append(action);
    }

    container.append(item);
  }
}

function getChannelOwnerTab(key) {
  if (['caseFiles', 'entryLog', 'signalLog', 'lineLog', 'operationLog', 'systemLog', 'ticketLogs'].includes(key)) {
    return 'audit-logging';
  }

  return {
    welcome: 'welcome-embed',
    tickets: 'tickets',
    streamAnnouncements: 'live-embed',
    youtubeAnnouncements: 'live-embed',
    mailbox: 'mailbox',
    tempVoiceTrigger: 'voice-rooms',
  }[key] || 'config';
}

function renderConfigurationAudit() {
  const entries = state.configuration.audit || [];
  configAuditList.replaceChildren();

  if (entries.length === 0) {
    configAuditList.innerHTML = '<p class="config-audit-empty">Configuration changes will appear here after the first save.</p>';
    return;
  }

  for (const entry of entries.slice(0, 20)) {
    const item = document.createElement('article');
    const count = entry.changes?.length || 0;

    item.className = 'config-audit-item';
    item.innerHTML = `
      <span class="config-audit-avatar">${entry.actor?.avatarUrl ? `<img src="${escapeHtml(entry.actor.avatarUrl)}" alt="">` : '<i class="fa-solid fa-user" aria-hidden="true"></i>'}</span>
      <div>
        <strong>${escapeHtml(entry.actor?.displayName || 'Dashboard user')}</strong>
        <p>Changed ${count} setting${count === 1 ? '' : 's'} · ${escapeHtml(formatConfigurationChanges(entry.changes))}</p>
        <small>${escapeHtml(formatDateTime(entry.createdAt))}</small>
      </div>
    `;
    configAuditList.append(item);
  }
}

function renderConfigurationSummary() {
  const summary = state.configurationDiagnostics?.summary || {};
  const total = Number(summary.total) || 0;
  const ready = Number(summary.ready) || 0;
  const percent = total ? Math.round((ready / total) * 100) : 100;
  const warnings = Number(summary.warnings) || 0;
  const storage = state.configurationStorage || {};
  const oauth = state.configurationOauth || {};

  configReadinessRing.textContent = `${percent}%`;
  configReadinessRing.style.setProperty('--readiness', `${percent * 3.6}deg`);
  configReadinessTitle.textContent = warnings ? 'Setup needs attention' : 'Bean is configured';
  configReadinessCopy.textContent = `${ready} of ${total} required checks are ready.`;
  configOauthStatus.textContent = oauth.enabled ? 'Discord login active' : oauth.configured ? 'Ready to enable' : 'Password access';
  configOauthCopy.textContent = oauth.enabled
    ? 'Staff permissions follow their Discord roles.'
    : 'Add the OAuth environment values to enable role-based staff access.';
  configStorageStatus.textContent = storage.persistent ? 'Saved persistently' : 'Local storage only';
  configStorageCopy.textContent = storage.persistent
    ? `Configuration uses ${storage.source}.`
    : 'Attach a Railway volume so settings survive redeploys.';
  configCheckStatus.textContent = warnings ? `${warnings} issue${warnings === 1 ? '' : 's'}` : 'All required checks pass';
  configCheckCopy.textContent = summary.restartRequired
    ? 'At least one change requires a Discord intent update and restart.'
    : 'Channel, role, and intent checks are current.';
}

function setConfigSection(sectionName) {
  const next = configSections.some((section) => section.dataset.configPanel === sectionName)
    ? sectionName
    : 'overview';

  configSectionButtons.forEach((button) => {
    const selected = button.dataset.configSection === next;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', String(selected));
  });
  configSections.forEach((section) => {
    section.hidden = section.dataset.configPanel !== next;
    section.classList.toggle('active', section.dataset.configPanel === next);
  });
}

function markDashboardConfigDirty() {
  if (state.configuration) {
    setDashboardConfigDirty(true);
  }
}

function setDashboardConfigDirty(dirty) {
  state.configurationDirty = Boolean(dirty);
  dashboardConfigForm.classList.toggle('is-dirty', state.configurationDirty);
  configDirtyDot.classList.toggle('active', state.configurationDirty);
  configSaveState.textContent = state.configurationDirty ? 'Unsaved changes' : 'All changes saved';
  configSaveTime.textContent = state.configurationDirty
    ? 'Review and save when you are ready.'
    : state.configuration?.updatedAt
      ? `Last updated ${formatDateTime(state.configuration.updatedAt)}.`
      : 'Configuration is synced with Bean.';
  resetDashboardConfigButton.disabled = !state.configurationDirty || state.session?.permissions?.configure === false;
}

async function handleDashboardConfigSave(event) {
  event.preventDefault();

  if (!state.session?.permissions?.configure && state.session?.permissions) {
    setSendStatus('Your dashboard role cannot change configuration.', 'error');
    return;
  }

  saveDashboardConfigButton.disabled = true;
  saveDashboardConfigButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Saving…';

  try {
    const settings = collectDashboardConfiguration();
    const result = await api('/api/configuration', {
      method: 'PUT',
      body: { settings },
    });

    state.configuration = cloneData(result.settings);
    state.savedConfiguration = cloneData(result.settings);
    state.configurationDiagnostics = result.diagnostics;
    state.configurationStorage = result.storage;
    renderDashboardConfiguration();
    setSendStatus('Dashboard configuration saved and applied.', 'success');
  } catch (error) {
    setDashboardConfigDirty(true);
    setSendStatus(error.message, 'error');
  } finally {
    saveDashboardConfigButton.disabled = false;
    saveDashboardConfigButton.innerHTML = '<i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> Save configuration';
  }
}

function collectDashboardConfiguration() {
  const settings = cloneData(state.configuration);

  dashboardConfigForm.querySelectorAll('[data-config-role]').forEach((select) => {
    settings.roles[select.dataset.configRole] = select.value || null;
  });
  return settings;
}

async function loadFeatureConfiguration(showNotification = false) {
  const [result, optionsResult] = await Promise.all([
    api('/api/configuration'),
    api('/api/configuration-options').catch(() => ({ channels: state.discordChannels })),
  ]);

  state.configuration = cloneData(result.settings);
  state.savedConfiguration = cloneData(result.settings);
  state.configurationDiagnostics = result.diagnostics;
  state.configurationStorage = result.storage;
  state.configurationOauth = result.oauth;
  state.configurationChannels = Array.isArray(optionsResult.channels)
    ? optionsResult.channels
    : state.discordChannels;
  renderFeatureControls();
  applySessionPermissions(state.session?.permissions || {});

  if (showNotification) {
    setSendStatus('Feature status refreshed.', 'success');
  }

  return result;
}

function renderFeatureControls() {
  const features = state.configuration?.features;

  if (!features) {
    return;
  }

  renderCurrentServerReadiness(features);
  renderOverviewNotice();

  featureToggleInputs.forEach((input) => {
    const key = input.dataset.featureToggle;
    const enabled = Boolean(features[key]);

    input.checked = enabled;
    input.closest('.feature-page-toggle, .feature-status-strip')?.classList.toggle('is-enabled', enabled);
  });

  document.querySelectorAll('[data-feature-status-copy]').forEach((element) => {
    const key = element.dataset.featureStatusCopy;
    const enabled = Boolean(features[key]);

    element.textContent = enabled
      ? 'Enabled · Bean is actively running this feature.'
      : 'Disabled · Your setup is saved and locked until you enable it again.';
  });

  document.querySelectorAll('[data-feature-state-pill]').forEach((element) => {
    const enabled = Boolean(features[element.dataset.featureStatePill]);

    element.textContent = enabled ? 'Running' : 'Disabled';
    element.classList.toggle('ready', enabled);
    element.classList.toggle('offline', !enabled);
  });

  document.querySelectorAll('[data-feature-nav]').forEach((element) => {
    const enabled = Boolean(features[element.dataset.featureNav]);

    element.classList.toggle('is-feature-disabled', !enabled);
    element.classList.toggle('is-feature-enabled', enabled);
    element.setAttribute('aria-description', enabled ? 'Feature enabled' : 'Feature disabled');
  });

  document.querySelectorAll('[data-feature-nav-any]').forEach((element) => {
    const keys = element.dataset.featureNavAny.split(/\s+/).filter(Boolean);
    const enabled = keys.some((key) => Boolean(features[key]));

    element.classList.toggle('is-feature-disabled', !enabled);
    element.classList.toggle('is-feature-enabled', enabled);
    element.setAttribute('aria-description', enabled ? 'At least one feature enabled' : 'Features disabled');
  });

  document.querySelectorAll('[data-feature-page]').forEach((element) => {
    element.classList.toggle('is-feature-disabled', !features[element.dataset.featurePage]);
  });

  document.querySelectorAll('[data-feature-page-any]').forEach((element) => {
    const keys = element.dataset.featurePageAny.split(/\s+/).filter(Boolean);

    element.classList.toggle('is-feature-disabled', !keys.some((key) => Boolean(features[key])));
  });

  document.querySelectorAll('[data-feature-binding]').forEach((element) => {
    const [group, key] = element.dataset.featureBinding.split('.');
    const value = state.configuration?.[group]?.[key];

    element.textContent = value ? 'Connected' : 'Not configured';
    element.classList.toggle('is-missing', !value);
  });

  renderFeatureChannelSettings();
  renderAuditLoggingChannels();
  renderFeaturePageAvailability();
}

function renderCurrentServerReadiness(features) {
  if (!currentServerReadinessLabel || !currentServerReadinessProgress) {
    return;
  }

  const featureKeys = Object.keys(dashboardConfigurationDefinitions.features);
  const enabledCount = featureKeys.filter((key) => Boolean(features[key])).length;
  const totalCount = featureKeys.length;
  const percentage = totalCount ? Math.round((enabledCount / totalCount) * 100) : 0;

  currentServerReadinessLabel.textContent = `${enabledCount}/${totalCount} active`;
  currentServerReadinessProgress.style.setProperty('--server-readiness', `${percentage}%`);
  currentServerReadinessProgress.setAttribute('aria-valuemax', String(totalCount));
  currentServerReadinessProgress.setAttribute('aria-valuenow', String(enabledCount));
  currentServerReadinessProgress.setAttribute(
    'aria-valuetext',
    `${enabledCount} of ${totalCount} Bean features active`,
  );
}

function renderFeaturePageAvailability() {
  const features = state.configuration?.features;

  if (!features) {
    return;
  }

  document.querySelectorAll('[data-feature-page], [data-feature-page-any]').forEach((page) => {
    const enabled = isFeaturePageEditorEnabled(page, features);
    const exemptSelector = '.feature-status-strip, .feature-page-hero, .feature-status-grid, .embed-kind-switch, #join-role-form';

    page.classList.toggle('is-active-feature-disabled', !enabled);

    [...page.children].forEach((surface) => {
      const exempt = surface.matches(exemptSelector);

      surface.classList.toggle('feature-lock-surface', !exempt);
      surface.classList.toggle('is-feature-locked', !exempt && !enabled);

      if (!exempt) {
        surface.setAttribute('aria-disabled', String(!enabled));
      }
    });

    page.querySelectorAll('input, select, textarea, button').forEach((control) => {
      if (control.closest(exemptSelector)) {
        return;
      }

      if (!enabled) {
        if (!control.disabled) {
          control.dataset.featureDisabled = 'true';
        }
        control.disabled = true;
        return;
      }

      if (control.dataset.featureDisabled === 'true') {
        control.disabled = control.dataset.permissionDisabled === 'true';
        delete control.dataset.featureDisabled;
      }
    });
  });
}

function isFeaturePageEditorEnabled(page, features) {
  if (page.dataset.featurePage) {
    return Boolean(features[page.dataset.featurePage]);
  }

  if (page.dataset.panel === 'live-embed') {
    const activeFeature = state.activeEmbedBuilder === 'youtube'
      ? 'youtubeMonitor'
      : 'streamMonitor';

    return Boolean(features[activeFeature]);
  }

  const keys = String(page.dataset.featurePageAny || '').split(/\s+/).filter(Boolean);
  return keys.some((key) => Boolean(features[key]));
}

function renderFeatureChannelSettings() {
  if (!state.configuration) {
    return;
  }

  document.querySelectorAll('[data-feature-channel-setting]').forEach((select) => {
    const key = select.dataset.featureChannelSetting;

    renderConfigurationChannelSelect(
      select,
      key,
      state.configuration.channels[key] || '',
    );
  });

  if (voiceRoomTriggerIdInput) {
    renderConfigurationChannelSelect(
      voiceRoomTriggerIdInput,
      'tempVoiceTrigger',
      state.voiceRooms.settings?.triggerChannelId
        || state.configuration.channels.tempVoiceTrigger
        || '',
    );
  }
}

async function handleFeatureChannelSettingsSave(event) {
  event.preventDefault();

  if (state.session?.permissions?.configure === false) {
    setSendStatus('Your dashboard role cannot change feature destinations.', 'error');
    return;
  }

  if (!state.configuration) {
    await loadFeatureConfiguration(false);
  }

  const form = event.currentTarget;
  const settings = cloneData(state.configuration);
  const changedKeys = [];

  form.querySelectorAll('[data-feature-channel-setting]').forEach((select) => {
    const key = select.dataset.featureChannelSetting;

    settings.channels[key] = select.value || null;
    changedKeys.push(key);
  });

  const submitButton = event.submitter || form.querySelector('[type="submit"]');
  const originalLabel = submitButton?.innerHTML;

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Saving&hellip;';
  }

  try {
    const result = await api('/api/configuration', {
      method: 'PUT',
      body: { settings },
    });

    state.configuration = cloneData(result.settings);
    state.savedConfiguration = cloneData(result.settings);
    state.configurationDiagnostics = result.diagnostics;
    state.configurationStorage = result.storage;
    renderFeatureControls();
    applySessionPermissions(state.session?.permissions || {});

    const messages = {
      tickets: 'Ticket destination saved.',
    };

    setSendStatus(messages[changedKeys[0]] || 'Feature destinations saved.', 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    if (submitButton) {
      submitButton.disabled = state.session?.permissions?.configure === false;
      submitButton.innerHTML = originalLabel;
    }
  }
}

async function loadProtection(showNotification = false) {
  if (!protectionSettingsForm) {
    return;
  }

  const [result, rolesResult, optionsResult] = await Promise.all([
    api('/api/protection'),
    api('/api/roles').catch(() => ({ roles: state.discordRoles })),
    api('/api/configuration-options').catch(() => ({ channels: state.configurationChannels })),
  ]);

  state.protection = result;
  state.discordRoles = Array.isArray(rolesResult.roles) ? rolesResult.roles : state.discordRoles;
  state.configurationChannels = Array.isArray(optionsResult.channels)
    ? optionsResult.channels
    : state.configurationChannels;
  renderProtection();
  applySessionPermissions(state.session?.permissions || {});

  if (showNotification) {
    setSendStatus('Bean Protection status refreshed.', 'success');
  }
}

function renderProtection() {
  const overview = state.protection;

  if (!overview?.settings) {
    return;
  }

  const settings = overview.settings;
  const raid = overview.raid || {};

  protectionNativeLoggingInput.checked = Boolean(settings.nativeLoggingEnabled);
  protectionDmNotificationsInput.checked = Boolean(settings.dmNotificationsEnabled);
  protectionFloodEnabledInput.checked = Boolean(settings.floodEnabled);
  protectionDuplicateEnabledInput.checked = Boolean(settings.duplicateEnabled);
  protectionJoinEnabledInput.checked = Boolean(settings.joinDetectionEnabled);
  protectionAutoRaidInput.checked = Boolean(settings.autoRaidMode);
  protectionFloodLimitInput.value = settings.floodMessageLimit;
  protectionFloodWindowInput.value = settings.floodWindowSeconds;
  protectionDuplicateLimitInput.value = settings.duplicateMessageLimit;
  protectionDuplicateWindowInput.value = settings.duplicateWindowSeconds;
  protectionJoinLimitInput.value = settings.joinLimit;
  protectionJoinWindowInput.value = settings.joinWindowSeconds;
  protectionSecondTimeoutInput.value = settings.secondIncidentTimeoutMinutes;
  protectionRepeatTimeoutInput.value = settings.repeatIncidentTimeoutMinutes;

  renderConfigurationChannelSelect(
    protectionAlertChannelInput,
    'protectionAlerts',
    settings.alertChannelId || '',
  );
  renderProtectionRoleSelect(settings.quarantineRoleId);

  protectionIncidentCount.textContent = String(overview.metrics?.incidents24h || 0);
  protectionNativeCount.textContent = String(overview.native?.beanRules?.length || 0);
  protectionQuarantineCount.textContent = String(overview.metrics?.quarantined24h || 0);
  protectionRaidPill.textContent = raid.active ? 'Active' : 'Inactive';
  protectionRaidPill.classList.toggle('offline', Boolean(raid.active));
  protectionRaidPill.classList.toggle('ready', !raid.active);
  protectionRaidSummary.textContent = raid.active
    ? `Enabled ${raid.changedAt ? formatDateTime(raid.changedAt) : 'recently'} · ${raid.reason || 'No reason recorded.'}`
    : raid.changedAt
      ? `Disabled ${formatDateTime(raid.changedAt)} · ${raid.reason || 'No reason recorded.'}`
      : 'Raid mode has never been enabled.';

  const nativeRules = Array.isArray(overview.native?.beanRules) ? overview.native.beanRules : [];

  protectionNativePill.textContent = overview.native?.available
    ? `${nativeRules.length} synced`
    : 'Unavailable';
  protectionNativePill.classList.toggle('ready', nativeRules.length >= 2);
  protectionNativePill.classList.toggle('offline', !overview.native?.available || nativeRules.length < 2);
  protectionNativeRules.innerHTML = nativeRules.length
    ? nativeRules.map((rule) => `
      <div>
        <span><i class="fa-solid fa-shield" aria-hidden="true"></i>${escapeHtml(rule.name)}</span>
        <strong class="${rule.enabled ? 'ready' : 'offline'}">${rule.enabled ? 'Enabled' : 'Disabled'}</strong>
      </div>
    `).join('')
    : '<p class="muted">No Bean-managed Discord AutoMod rules are synced yet.</p>';

  renderProtectionIncidents(overview.incidents || []);
  renderQuarantineReviews();
  applySessionPermissions(state.session?.permissions || {});
  const canModerate = state.session?.permissions?.moderate !== false;

  enableProtectionRaidButton.disabled = !canModerate || Boolean(raid.active);
  disableProtectionRaidButton.disabled = !canModerate || !raid.active;
  renderEmergencyProfile();
}

function renderEmergencyProfile() {
  if (!emergencyProfilePill || !state.protection) {
    return;
  }

  const emergency = state.protection.emergency || {};
  const active = Boolean(emergency.active);
  const canModerate = state.session?.permissions?.moderate !== false;

  emergencyProfilePill.textContent = active
    ? `${emergency.profileName} active`
    : 'Normal';
  emergencyProfilePill.classList.toggle('offline', active);
  emergencyProfilePill.classList.toggle('ready', !active);
  emergencyProfileActive.hidden = !active;
  emergencyProfileOptions.classList.toggle('is-disabled', active);
  if (active) {
    const activeProfileInput = emergencyProfileInputs.find(
      (input) => input.value === emergency.profile,
    );

    if (activeProfileInput) {
      activeProfileInput.checked = true;
    }
  }
  emergencyProfileInputs.forEach((input) => {
    input.disabled = active || !canModerate;
  });
  emergencyProfileDuration.disabled = active || !canModerate;
  emergencyProfileConfirm.disabled = active || !canModerate;
  activateEmergencyProfileButton.disabled = active || !canModerate;
  restoreEmergencyProfileButton.disabled = !active || !canModerate;

  if (active) {
    emergencyActiveName.textContent = emergency.profileName;
    emergencyActiveCopy.textContent = emergency.reason;
    emergencyActiveExpiry.textContent = emergency.expiresAt
      ? formatDateTime(emergency.expiresAt)
      : 'Manual restoration required';
    emergencyActiveLocks.textContent = String(
      state.protection.metrics?.lockedChannels
      || emergency.applied?.lockedChannelIds?.length
      || 0,
    );
    emergencyProfileStatus.textContent =
      `${emergency.status === 'failed' ? 'Restoration needs attention' : 'Automatic restoration scheduled'} · Activated by ${emergency.actor?.displayName || 'Bean'}.`;
  } else {
    emergencyProfileStatus.textContent = emergency.lastRestore?.restoredAt
      ? `Last restored ${formatDateTime(emergency.lastRestore.restoredAt)}. Staff changes made during the emergency were preserved.`
      : 'No emergency profile is active. Normal saved protection settings are in use.';
  }

  renderEmergencyImpact();
}

function renderEmergencyImpact() {
  if (!emergencyImpactList) {
    return;
  }

  const selected = emergencyProfileInputs.find((input) => input.checked)?.value || 'watch';
  const profiles = Array.isArray(state.protection?.emergencyProfiles)
    ? state.protection.emergencyProfiles
    : [];
  const profile = profiles.find((item) => item.id === selected) || {
    id: selected,
    name: humanizeProtectionType(selected),
    verificationLevel: selected === 'lockdown' ? 4 : selected === 'raid' ? 3 : 2,
    raidMode: selected !== 'watch',
    lockdown: selected === 'lockdown',
    overrides: selected === 'lockdown'
      ? { floodMessageLimit: 3, floodWindowSeconds: 5, nativeMentionLimit: 3 }
      : selected === 'raid'
        ? { floodMessageLimit: 4, floodWindowSeconds: 6, nativeMentionLimit: 4 }
        : { floodMessageLimit: 5, floodWindowSeconds: 8, nativeMentionLimit: 5 },
  };
  const verificationNames = ['None', 'Low', 'Medium', 'High', 'Highest'];
  const baseSettings = state.protection?.settings || {};
  const effectiveFloodLimit = Math.min(
    Number(baseSettings.floodMessageLimit) || profile.overrides.floodMessageLimit,
    profile.overrides.floodMessageLimit,
  );
  const effectiveFloodWindow = Math.max(
    Number(baseSettings.floodWindowSeconds) || profile.overrides.floodWindowSeconds,
    profile.overrides.floodWindowSeconds,
  );
  const effectiveMentionLimit = Math.min(
    Number(baseSettings.nativeMentionLimit) || profile.overrides.nativeMentionLimit,
    profile.overrides.nativeMentionLimit,
  );
  const impacts = [
    {
      icon: 'fa-solid fa-gauge-high',
      label: 'Behavioral thresholds',
      value: `${effectiveFloodLimit} messages / ${effectiveFloodWindow}s · ${effectiveMentionLimit} mentions`,
    },
    {
      icon: 'fa-solid fa-user-shield',
      label: 'Discord verification',
      value: `${verificationNames[profile.verificationLevel] || 'Stricter'} or the current higher level`,
    },
    {
      icon: 'fa-solid fa-user-lock',
      label: 'New-member quarantine',
      value: profile.raidMode ? 'Enabled' : 'Unchanged',
    },
    {
      icon: 'fa-solid fa-comments',
      label: 'Public conversation',
      value: profile.lockdown ? 'Temporarily paused' : 'Remains open',
    },
  ];

  emergencyImpactTitle.textContent = `${profile.name} profile`;
  emergencyImpactList.innerHTML = impacts.map((impact) => `
    <div>
      <span><i class="${impact.icon}" aria-hidden="true"></i></span>
      <p><small>${escapeHtml(impact.label)}</small><strong>${escapeHtml(impact.value)}</strong></p>
    </div>
  `).join('');
}

async function handleEmergencyProfileActivation() {
  const profile = emergencyProfileInputs.find((input) => input.checked)?.value || 'watch';
  const reason = emergencyProfileReason.value.trim();
  const confirmed = emergencyProfileConfirm.checked;

  if (!reason) {
    setSendStatus('Add a staff reason before activating an emergency profile.', 'error');
    emergencyProfileReason.focus();
    return;
  }

  if (!confirmed) {
    setSendStatus('Confirm that Bean may temporarily change server safety settings.', 'error');
    emergencyProfileConfirm.focus();
    return;
  }

  if (profile === 'lockdown' && !window.confirm(
    'Activate Lockdown? Bean will temporarily prevent @everyone from posting in public channels.',
  )) {
    return;
  }

  const originalLabel = activateEmergencyProfileButton.innerHTML;

  activateEmergencyProfileButton.disabled = true;
  activateEmergencyProfileButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Activating&hellip;';

  try {
    state.protection = await api('/api/protection/emergency', {
      method: 'POST',
      body: {
        action: 'activate',
        profile,
        durationMinutes: Number.parseInt(emergencyProfileDuration.value, 10),
        reason,
        confirmed,
      },
    });
    emergencyProfileReason.value = '';
    emergencyProfileConfirm.checked = false;
    renderProtection();
    setSendStatus(`${humanizeProtectionType(profile)} safety profile activated.`, 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    activateEmergencyProfileButton.innerHTML = originalLabel;
    renderEmergencyProfile();
  }
}

async function handleEmergencyProfileRestore() {
  const reason = emergencyProfileReason.value.trim();

  if (!reason) {
    setSendStatus('Add a staff reason before restoring the server.', 'error');
    emergencyProfileReason.focus();
    return;
  }

  if (!window.confirm('Restore the server state captured before this emergency profile?')) {
    return;
  }

  const originalLabel = restoreEmergencyProfileButton.innerHTML;

  restoreEmergencyProfileButton.disabled = true;
  restoreEmergencyProfileButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Restoring&hellip;';

  try {
    const response = await api('/api/protection/emergency', {
      method: 'POST',
      body: { action: 'restore', reason },
    });

    state.protection = response;
    emergencyProfileReason.value = '';
    renderProtection();
    setSendStatus(
      `Server restored. ${response.result.result.restoredChannels.length} channel(s) restored and ${response.result.result.skippedDrift.length} staff change(s) preserved.`,
      'success',
    );
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    restoreEmergencyProfileButton.innerHTML = originalLabel;
    renderEmergencyProfile();
  }
}

function renderQuarantineReviews() {
  if (!quarantineReviewList || !state.protection) {
    return;
  }

  const reviews = Array.isArray(state.protection.quarantineReviews)
    ? state.protection.quarantineReviews
    : [];
  const pendingCount = reviews.filter((review) => review.status === 'pending').length;
  const filter = quarantineReviewFilter?.value || 'pending';
  const visible = reviews.filter((review) => {
    if (filter === 'pending') return review.status === 'pending';
    if (filter === 'resolved') return !['pending', 'processing'].includes(review.status);
    return true;
  });

  quarantineReviewPill.textContent = `${pendingCount} pending`;
  quarantineReviewPill.classList.toggle('offline', pendingCount > 0);
  quarantineReviewPill.classList.toggle('ready', pendingCount === 0);
  quarantineBulkReleaseButton.disabled =
    state.session?.permissions?.moderate === false || pendingCount === 0;
  quarantineReviewList.replaceChildren();

  if (!visible.length) {
    quarantineReviewList.innerHTML = filter === 'pending'
      ? '<div class="quarantine-empty"><i class="fa-solid fa-shield-circle-check" aria-hidden="true"></i><strong>Queue clear</strong><p>No members are waiting for quarantine review.</p></div>'
      : '<p class="muted">No quarantine reviews match this filter.</p>';
    return;
  }

  for (const review of visible) {
    const card = document.createElement('article');
    const pending = review.status === 'pending';
    const accountCreated = review.accountCreatedAt
      ? formatDateTime(review.accountCreatedAt)
      : 'Unknown';
    const notes = review.notes?.length
      ? review.notes.map((note) => `
        <div class="quarantine-note">
          <p>${escapeHtml(note.content)}</p>
          <small>${escapeHtml(note.actor?.displayName || 'Staff')} · ${escapeHtml(formatDateTime(note.createdAt))}</small>
        </div>
      `).join('')
      : '<p class="muted">No moderator notes yet.</p>';
    const resolution = review.resolution
      ? `
        <div class="quarantine-resolution">
          <strong>${escapeHtml(humanizeProtectionType(review.status))}</strong>
          <p>${escapeHtml(review.resolution.reason)}</p>
          <small>${escapeHtml(review.resolution.actor?.displayName || 'Staff')} · ${escapeHtml(formatDateTime(review.resolution.resolvedAt))}${review.resolution.caseReference ? ` · ${escapeHtml(review.resolution.caseReference)}` : ''}</small>
        </div>
      `
      : '';

    card.className = `quarantine-review-item${pending ? ' is-pending' : ''}`;
    card.dataset.reviewId = review.id;
    card.innerHTML = `
      <div class="quarantine-review-heading">
        <div class="quarantine-member">
          <span><i class="fa-solid fa-user-lock" aria-hidden="true"></i></span>
          <div>
            <strong>${escapeHtml(review.displayName || review.userTag || review.userId)}</strong>
            <small>${escapeHtml(review.userTag || 'Unknown tag')} · ${escapeHtml(review.userId)}</small>
          </div>
        </div>
        <span class="case-status-badge ${pending ? 'active' : 'revoked'}">${escapeHtml(humanizeProtectionType(review.status))}</span>
      </div>
      <div class="quarantine-review-facts">
        <p><small>Quarantined</small><strong>${escapeHtml(formatDateTime(review.createdAt))}</strong></p>
        <p><small>Account created</small><strong>${escapeHtml(accountCreated)}</strong></p>
        <p><small>Source</small><strong>${escapeHtml(humanizeProtectionType(review.raidSource))}</strong></p>
      </div>
      <div class="quarantine-trigger">
        <small>Raid trigger</small>
        <p>${escapeHtml(review.raidReason || 'Raid mode was active when this member joined.')}</p>
      </div>
      ${resolution}
      <details class="quarantine-notes">
        <summary>Moderator notes <span>${review.notes?.length || 0}</span></summary>
        <div class="quarantine-note-list">${notes}</div>
        <div class="quarantine-note-compose">
          <textarea class="quarantine-note-input compact-textarea" maxlength="1000" placeholder="Add context for the next moderator…"></textarea>
          <button class="secondary" type="button" data-review-note data-requires-permission="moderate">Add note</button>
        </div>
      </details>
      ${pending ? `
        <div class="quarantine-decision">
          <label class="field">
            Decision reason
            <textarea class="quarantine-action-reason compact-textarea" maxlength="1000" placeholder="Required for every decision"></textarea>
          </label>
          <label class="field quarantine-timeout-field">
            Timeout length
            <select class="quarantine-timeout-duration">
              <option value="10">10 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="360">6 hours</option>
              <option value="1440">1 day</option>
              <option value="10080">7 days</option>
              <option value="40320">28 days</option>
            </select>
          </label>
          <div class="quarantine-action-row">
            <button type="button" data-review-action="release" data-requires-permission="moderate"><i class="fa-solid fa-user-check" aria-hidden="true"></i> Release</button>
            <button class="secondary" type="button" data-review-action="timeout" data-requires-permission="moderate"><i class="fa-solid fa-clock" aria-hidden="true"></i> Timeout</button>
            <button class="secondary" type="button" data-review-action="kick" data-requires-permission="moderate"><i class="fa-solid fa-person-walking-arrow-right" aria-hidden="true"></i> Kick</button>
            <button class="danger-button" type="button" data-review-action="ban" data-requires-permission="moderate"><i class="fa-solid fa-gavel" aria-hidden="true"></i> Ban</button>
          </div>
        </div>
      ` : ''}
    `;
    quarantineReviewList.append(card);
  }

  applySessionPermissions(state.session?.permissions || {});
}

async function handleQuarantineReviewClick(event) {
  const button = event.target.closest('[data-review-action], [data-review-note]');

  if (!button || button.disabled) {
    return;
  }

  const card = button.closest('[data-review-id]');
  const reviewId = card?.dataset.reviewId;

  if (!reviewId) {
    return;
  }

  if (button.hasAttribute('data-review-note')) {
    const input = card.querySelector('.quarantine-note-input');
    const note = input.value.trim();

    if (!note) {
      setSendStatus('Write a moderator note before saving it.', 'error');
      input.focus();
      return;
    }

    await runQuarantineReviewRequest(button, async () => {
      state.protection = await api(
        `/api/protection/quarantine/${encodeURIComponent(reviewId)}/notes`,
        { method: 'POST', body: { note } },
      );
      renderProtection();
      setSendStatus('Moderator note added.', 'success');
    });
    return;
  }

  const action = button.dataset.reviewAction;
  const reasonInput = card.querySelector('.quarantine-action-reason');
  const reason = reasonInput.value.trim();

  if (!reason) {
    setSendStatus('Add a decision reason before resolving this review.', 'error');
    reasonInput.focus();
    return;
  }

  if (['kick', 'ban'].includes(action) && !window.confirm(
    `${humanizeProtectionType(action)} this quarantined member? This immediately changes their Discord membership.`,
  )) {
    return;
  }

  await runQuarantineReviewRequest(button, async () => {
    state.protection = await api(
      `/api/protection/quarantine/${encodeURIComponent(reviewId)}/action`,
      {
        method: 'POST',
        body: {
          action,
          reason,
          durationMinutes: Number.parseInt(
            card.querySelector('.quarantine-timeout-duration')?.value,
            10,
          ),
        },
      },
    );
    renderProtection();
    setSendStatus(`Quarantine ${humanizeProtectionType(action).toLowerCase()} action completed.`, 'success');
  });
}

async function runQuarantineReviewRequest(button, operation) {
  const originalLabel = button.innerHTML;

  button.disabled = true;
  button.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Working&hellip;';

  try {
    await operation();
  } catch (error) {
    setSendStatus(error.message, 'error');
    button.disabled = false;
    button.innerHTML = originalLabel;
  }
}

async function handleQuarantineBulkRelease() {
  const reason = quarantineBulkReasonInput.value.trim();
  const pendingCount = state.protection?.quarantineReviews
    ?.filter((review) => review.status === 'pending').length || 0;

  if (!reason) {
    setSendStatus('Add a bulk-release reason first.', 'error');
    quarantineBulkReasonInput.focus();
    return;
  }

  if (!pendingCount || !window.confirm(`Release all ${pendingCount} pending quarantined members?`)) {
    return;
  }

  const originalLabel = quarantineBulkReleaseButton.innerHTML;

  quarantineBulkReleaseButton.disabled = true;
  quarantineBulkReleaseButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Releasing&hellip;';

  try {
    const result = await api('/api/protection/quarantine/bulk-release', {
      method: 'POST',
      body: { reason },
    });

    state.protection = result;
    quarantineBulkReasonInput.value = '';
    renderProtection();
    setSendStatus(
      `Released ${result.result.released.length} member(s).${result.result.failed.length ? ` ${result.result.failed.length} failed.` : ''}`,
      result.result.failed.length ? 'error' : 'success',
    );
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    quarantineBulkReleaseButton.innerHTML = originalLabel;
    renderProtection();
  }
}

function renderProtectionRoleSelect(selectedRoleId) {
  const placeholder = document.createElement('option');

  placeholder.value = '';
  placeholder.textContent = state.discordRoles.length
    ? 'No quarantine role selected'
    : 'No manageable roles found';
  protectionQuarantineRoleInput.replaceChildren(placeholder);

  for (const role of state.discordRoles) {
    const option = document.createElement('option');

    option.value = role.id;
    option.textContent = `@${role.name}`;
    option.selected = role.id === selectedRoleId;
    protectionQuarantineRoleInput.append(option);
  }
}

function renderProtectionIncidents(incidents) {
  protectionIncidentList.replaceChildren();

  if (!incidents.length) {
    protectionIncidentList.innerHTML = '<p class="muted">No protection incidents have been recorded.</p>';
    return;
  }

  for (const incident of incidents.slice(0, 50)) {
    const item = document.createElement('article');
    const reference = incident.caseReference
      ? `<span>${escapeHtml(incident.caseReference)}</span>`
      : '';
    const member = incident.userId
      ? `<strong>${escapeHtml(incident.userTag || incident.userId)}</strong><small>${escapeHtml(incident.userId)}</small>`
      : '<strong>Server-wide event</strong>';

    item.className = 'protection-incident-item';
    item.innerHTML = `
      <span class="protection-incident-icon"><i class="${protectionIncidentIcon(incident.type)}" aria-hidden="true"></i></span>
      <div class="protection-incident-copy">
        <div><p>${escapeHtml(humanizeProtectionType(incident.type))}</p>${reference}</div>
        ${member}
        <p>${escapeHtml(incident.summary)}</p>
        <small>${escapeHtml(humanizeProtectionType(incident.source))} · ${escapeHtml(formatDateTime(incident.createdAt))}</small>
      </div>
    `;
    protectionIncidentList.append(item);
  }
}

async function handleProtectionSettingsSave(event) {
  event.preventDefault();

  if (!state.protection?.settings) {
    await loadProtection(false);
  }

  const settings = {
    ...state.protection.settings,
    nativeLoggingEnabled: protectionNativeLoggingInput.checked,
    dmNotificationsEnabled: protectionDmNotificationsInput.checked,
    floodEnabled: protectionFloodEnabledInput.checked,
    floodMessageLimit: Number.parseInt(protectionFloodLimitInput.value, 10),
    floodWindowSeconds: Number.parseInt(protectionFloodWindowInput.value, 10),
    duplicateEnabled: protectionDuplicateEnabledInput.checked,
    duplicateMessageLimit: Number.parseInt(protectionDuplicateLimitInput.value, 10),
    duplicateWindowSeconds: Number.parseInt(protectionDuplicateWindowInput.value, 10),
    joinDetectionEnabled: protectionJoinEnabledInput.checked,
    joinLimit: Number.parseInt(protectionJoinLimitInput.value, 10),
    joinWindowSeconds: Number.parseInt(protectionJoinWindowInput.value, 10),
    autoRaidMode: protectionAutoRaidInput.checked,
    secondIncidentTimeoutMinutes: Number.parseInt(protectionSecondTimeoutInput.value, 10),
    repeatIncidentTimeoutMinutes: Number.parseInt(protectionRepeatTimeoutInput.value, 10),
    alertChannelId: protectionAlertChannelInput.value || null,
    quarantineRoleId: protectionQuarantineRoleInput.value || null,
  };
  const originalLabel = saveProtectionSettingsButton.innerHTML;

  saveProtectionSettingsButton.disabled = true;
  saveProtectionSettingsButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Saving&hellip;';

  try {
    state.protection = await api('/api/protection/settings', {
      method: 'PUT',
      body: { settings },
    });
    renderProtection();
    setSendStatus('Bean Protection settings saved.', 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    saveProtectionSettingsButton.disabled = state.session?.permissions?.configure === false;
    saveProtectionSettingsButton.innerHTML = originalLabel;
  }
}

async function handleProtectionRaidChange(active) {
  const reason = protectionRaidReasonInput.value.trim();

  if (!reason) {
    setSendStatus('Add a staff reason before changing raid mode.', 'error');
    protectionRaidReasonInput.focus();
    return;
  }

  const button = active ? enableProtectionRaidButton : disableProtectionRaidButton;
  const originalLabel = button.innerHTML;

  button.disabled = true;
  button.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Updating&hellip;';

  try {
    state.protection = await api('/api/protection/raid', {
      method: 'POST',
      body: { active, reason },
    });
    protectionRaidReasonInput.value = '';
    renderProtection();
    setSendStatus(
      active
        ? 'Raid mode enabled. New members will be quarantined.'
        : 'Raid mode disabled. Existing quarantine roles were preserved.',
      'success',
    );
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    button.innerHTML = originalLabel;
    renderProtection();
  }
}

async function handleProtectionRuleSync() {
  const originalLabel = syncProtectionRulesButton.innerHTML;

  syncProtectionRulesButton.disabled = true;
  syncProtectionRulesButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Syncing&hellip;';

  try {
    const result = await api('/api/protection/sync', { method: 'POST', body: {} });

    state.protection = result;
    renderProtection();
    setSendStatus(
      `Discord AutoMod synced: ${result.result.created.length} created, ${result.result.updated.length} updated.`,
      'success',
    );
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    syncProtectionRulesButton.disabled = state.session?.permissions?.configure === false;
    syncProtectionRulesButton.innerHTML = originalLabel;
  }
}

function protectionIncidentIcon(type) {
  if (type.includes('raid')) return 'fa-solid fa-triangle-exclamation';
  if (type.includes('quarantine')) return 'fa-solid fa-user-lock';
  if (type.includes('automod')) return 'fa-brands fa-discord';
  if (type.includes('duplicate') || type.includes('flood')) return 'fa-solid fa-comments';
  return 'fa-solid fa-shield';
}

function humanizeProtectionType(value) {
  return String(value || '')
    .replaceAll('_', ' ')
    .replaceAll('-', ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

async function loadReactionRoles(showNotification = false) {
  if (!reactionRoleList) {
    return;
  }

  refreshReactionRolesButton?.classList.add('is-spinning');

  try {
    const [result, rolesResult] = await Promise.all([
      api('/api/reaction-roles'),
      api('/api/roles').catch(() => ({ roles: state.discordRoles })),
    ]);

    state.reactionRoles = Array.isArray(result.mappings) ? result.mappings : [];
    state.reactionRoleStorage = result.storage || null;
    state.discordRoles = Array.isArray(rolesResult.roles) ? rolesResult.roles : state.discordRoles;
    renderReactionRoleRoleOptions();
    renderReactionRoles();

    if (showNotification) {
      setSendStatus('Reaction roles refreshed.', 'success');
    }
  } finally {
    refreshReactionRolesButton?.classList.remove('is-spinning');
  }
}

function renderReactionRoleRoleOptions() {
  if (!reactionRoleRoleInput) {
    return;
  }

  const selectedValue = reactionRoleRoleInput.value;
  reactionRoleRoleInput.replaceChildren();

  const placeholder = document.createElement('option');

  placeholder.value = '';
  placeholder.textContent = state.discordRoles.length ? 'Choose a Discord role' : 'No manageable roles found';
  reactionRoleRoleInput.append(placeholder);

  for (const role of state.discordRoles) {
    const option = document.createElement('option');

    option.value = role.id;
    option.textContent = `@ ${role.name}`;
    reactionRoleRoleInput.append(option);
  }

  if ([...reactionRoleRoleInput.options].some((option) => option.value === selectedValue)) {
    reactionRoleRoleInput.value = selectedValue;
  }
}

function renderReactionRoles() {
  if (!reactionRoleList || !reactionRoleCount) {
    return;
  }

  const mappings = state.reactionRoles;

  reactionRoleCount.textContent = `${mappings.length} mapping${mappings.length === 1 ? '' : 's'}`;
  reactionRoleCount.classList.toggle('ready', mappings.length > 0);
  reactionRoleList.replaceChildren();

  if (!mappings.length) {
    const empty = document.createElement('div');

    empty.className = 'reaction-role-empty';
    empty.innerHTML = `
      <span><i class="fa-solid fa-icons" aria-hidden="true"></i></span>
      <strong>No reaction roles yet</strong>
      <p>Add your first mapping above whenever you are ready to use the feature.</p>
    `;
    reactionRoleList.append(empty);
    return;
  }

  for (const mapping of mappings) {
    const card = document.createElement('article');
    const emoji = document.createElement('span');
    const copy = document.createElement('div');
    const heading = document.createElement('div');
    const role = document.createElement('strong');
    const behavior = document.createElement('span');
    const details = document.createElement('p');
    const actions = document.createElement('div');
    const openLink = document.createElement('a');
    const removeButton = document.createElement('button');

    card.className = `reaction-role-card${mapping.healthy ? '' : ' has-warning'}`;
    emoji.className = 'reaction-role-emoji';

    if (mapping.emojiId) {
      const image = document.createElement('img');

      image.src = `https://cdn.discordapp.com/emojis/${mapping.emojiId}.webp?size=64&quality=lossless`;
      image.alt = mapping.emojiName || 'Custom emoji';
      emoji.append(image);
    } else {
      emoji.textContent = mapping.emojiDisplay;
    }

    copy.className = 'reaction-role-card-copy';
    heading.className = 'reaction-role-card-heading';
    role.textContent = `@${mapping.roleName || mapping.roleId}`;
    if (mapping.roleColor) {
      role.style.setProperty('--reaction-role-color', mapping.roleColor);
    }
    behavior.className = 'reaction-role-behavior-pill';
    behavior.textContent = mapping.removeOnUnreact ? 'Add + remove' : 'Add only';
    heading.append(role, behavior);
    details.textContent = mapping.healthy
      ? `${mapping.emojiDisplay} in #${mapping.channelName || mapping.channelId} · Added ${formatDateTime(mapping.createdAt)}`
      : 'Bean can no longer reach the channel or role. Check the Discord setup.';
    copy.append(heading, details);

    actions.className = 'reaction-role-card-actions';
    openLink.className = 'secondary reaction-role-open-link';
    openLink.href = mapping.messageUrl;
    openLink.target = '_blank';
    openLink.rel = 'noreferrer';
    openLink.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i><span>Message</span>';
    removeButton.type = 'button';
    removeButton.className = 'reaction-role-remove';
    removeButton.dataset.reactionRoleDelete = mapping.id;
    removeButton.dataset.reactionRoleName = `@${mapping.roleName || mapping.roleId}`;
    removeButton.disabled = state.session?.permissions?.configure === false;
    removeButton.innerHTML = '<i class="fa-solid fa-trash-can" aria-hidden="true"></i><span>Remove</span>';
    actions.append(openLink, removeButton);
    card.append(emoji, copy, actions);
    reactionRoleList.append(card);
  }
}

async function handleReactionRoleCreate(event) {
  event.preventDefault();

  if (state.session?.permissions?.configure === false) {
    setSendStatus('Your dashboard access cannot change reaction roles.', 'error');
    return;
  }

  const originalLabel = addReactionRoleButton.innerHTML;

  addReactionRoleButton.disabled = true;
  addReactionRoleButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Adding&hellip;';

  try {
    const result = await api('/api/reaction-roles', {
      method: 'POST',
      body: {
        messageUrl: reactionRoleMessageLinkInput.value.trim(),
        emoji: reactionRoleEmojiInput.value.trim(),
        roleId: reactionRoleRoleInput.value,
        removeOnUnreact: reactionRoleRemoveOnUnreactInput.checked,
      },
    });

    state.reactionRoles = Array.isArray(result.mappings) ? result.mappings : state.reactionRoles;
    reactionRoleMessageLinkInput.value = '';
    reactionRoleEmojiInput.value = '';
    reactionRoleRoleInput.value = '';
    reactionRoleRemoveOnUnreactInput.checked = true;
    renderReactionRoles();
    setSendStatus('Reaction role added. Bean placed the emoji on the Discord message.', 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    addReactionRoleButton.disabled = state.session?.permissions?.configure === false;
    addReactionRoleButton.innerHTML = originalLabel;
  }
}

async function handleReactionRoleListClick(event) {
  const button = event.target.closest('[data-reaction-role-delete]');

  if (!button) {
    return;
  }

  const roleName = button.dataset.reactionRoleName || 'this role';

  if (!window.confirm(`Remove the reaction-role mapping for ${roleName}?`)) {
    return;
  }

  button.disabled = true;
  const originalLabel = button.innerHTML;
  button.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>';

  try {
    const result = await api(`/api/reaction-roles/${encodeURIComponent(button.dataset.reactionRoleDelete)}`, {
      method: 'DELETE',
    });

    state.reactionRoles = Array.isArray(result.mappings) ? result.mappings : [];
    renderReactionRoles();
    setSendStatus(`Removed the reaction-role mapping for ${roleName}.`, 'success');
  } catch (error) {
    button.disabled = false;
    button.innerHTML = originalLabel;
    setSendStatus(error.message, 'error');
  }
}

function renderAuditLoggingChannels() {
  if (!auditLogChannelGrid || !state.configuration) {
    return;
  }

  auditLogChannelGrid.replaceChildren();

  for (const [key, [label, description]] of Object.entries(auditLoggingChannelDefinitions)) {
    const card = document.createElement('label');
    const heading = document.createElement('span');
    const title = document.createElement('strong');
    const copy = document.createElement('small');
    const shell = document.createElement('span');
    const icon = document.createElement('span');
    const select = document.createElement('select');
    const chevron = document.createElement('i');

    card.className = 'config-field-card audit-log-channel-card';
    heading.className = 'config-field-heading';
    title.textContent = label;
    copy.textContent = description;
    heading.append(title, copy);
    shell.className = 'cozy-channel-select';
    icon.className = 'cozy-channel-select-icon';
    icon.innerHTML = '<i class="fa-solid fa-file-shield" aria-hidden="true"></i>';
    select.id = `audit-log-channel-${key}`;
    select.dataset.auditLogChannel = key;
    select.className = 'discord-channel-select';
    select.addEventListener('change', () => {
      updateChannelSelectAppearance(select);
      auditLogSaveStatus.textContent = 'Unsaved changes';
      auditLogSaveStatus.classList.remove('ready', 'offline');
    });
    chevron.className = 'fa-solid fa-chevron-down cozy-channel-select-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    shell.append(icon, select, chevron);
    card.append(heading, shell);
    auditLogChannelGrid.append(card);
    renderConfigurationChannelSelect(select, key, state.configuration.channels[key] || '');
  }

  auditLogSaveStatus.textContent = 'Synced with Bean';
  auditLogSaveStatus.classList.remove('offline');
  auditLogSaveStatus.classList.add('ready');
}

async function handleAuditLogSettingsSave(event) {
  event.preventDefault();

  if (state.session?.permissions?.configure === false) {
    setSendStatus('Your dashboard role cannot change logging channels.', 'error');
    return;
  }

  if (!state.configuration) {
    await loadFeatureConfiguration(false);
  }

  const settings = cloneData(state.configuration);

  auditLogSettingsForm.querySelectorAll('[data-audit-log-channel]').forEach((select) => {
    settings.channels[select.dataset.auditLogChannel] = select.value || null;
  });

  saveAuditLogSettingsButton.disabled = true;
  saveAuditLogSettingsButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Saving…';
  auditLogSaveStatus.textContent = 'Saving';
  auditLogSaveStatus.classList.remove('ready', 'offline');

  try {
    const result = await api('/api/configuration', {
      method: 'PUT',
      body: { settings },
    });

    state.configuration = cloneData(result.settings);
    state.savedConfiguration = cloneData(result.settings);
    state.configurationDiagnostics = result.diagnostics;
    state.configurationStorage = result.storage;
    renderFeatureControls();
    applySessionPermissions(state.session?.permissions || {});
    setSendStatus('Logging channels saved and applied.', 'success');
  } catch (error) {
    auditLogSaveStatus.textContent = 'Save failed';
    auditLogSaveStatus.classList.add('offline');
    setSendStatus(error.message, 'error');
  } finally {
    saveAuditLogSettingsButton.disabled = state.session?.permissions?.configure === false;
    saveAuditLogSettingsButton.innerHTML = '<i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> Save logging channels';
  }
}

async function handleFeatureToggleChange(input) {
  if (state.session?.permissions?.configure === false) {
    renderFeatureControls();
    throw new Error('Your dashboard role cannot change feature settings.');
  }

  if (!state.configuration) {
    await loadFeatureConfiguration(false);
  }

  const key = input.dataset.featureToggle;
  const definition = dashboardConfigurationDefinitions.features[key];
  const settings = cloneData(state.configuration);
  const enabled = input.checked;
  const previousEnabled = Boolean(state.configuration.features[key]);

  settings.features[key] = enabled;
  state.configuration.features[key] = enabled;
  renderFeatureControls();
  applySessionPermissions(state.session?.permissions || {});
  input.disabled = true;

  try {
    const result = await api('/api/configuration', {
      method: 'PUT',
      body: { settings },
    });

    state.configuration = cloneData(result.settings);
    state.savedConfiguration = cloneData(result.settings);
    state.configurationDiagnostics = result.diagnostics;
    state.configurationStorage = result.storage;
    renderFeatureControls();

    const restartNote = key === 'youtubeMonitor' && enabled
      ? ' Restart Bean if the YouTube monitor was disabled when it started.'
      : '';
    setSendStatus(`${definition?.[0] || 'Feature'} ${enabled ? 'enabled' : 'disabled'}.${restartNote}`, 'success');
  } catch (error) {
    state.configuration.features[key] = previousEnabled;
    renderFeatureControls();
    applySessionPermissions(state.session?.permissions || {});
    throw error;
  } finally {
    input.disabled = state.session?.permissions?.configure === false;
  }
}

function resetDashboardConfiguration() {
  if (!state.savedConfiguration) {
    return;
  }

  state.configuration = cloneData(state.savedConfiguration);
  renderDashboardConfiguration();
  setSendStatus('Unsaved configuration changes discarded.', 'success');
}

function isVisibleConfigurationCheck(check) {
  if (check.group === 'channels') {
    const featureMap = {
      welcome: 'welcomeMessages',
      tickets: 'tickets',
      ticketLogs: 'tickets',
      streamAnnouncements: 'streamMonitor',
      youtubeAnnouncements: 'youtubeMonitor',
      tempVoiceTrigger: 'temporaryVoice',
    };
    const feature = featureMap[check.key];
    return !feature || state.configuration?.features?.[feature];
  }

  return true;
}

function getDiagnosticIcon(status) {
  return {
    ready: 'fa-circle-check',
    warning: 'fa-triangle-exclamation',
    missing: 'fa-circle-minus',
    invalid: 'fa-link-slash',
    restart: 'fa-power-off',
  }[status] || 'fa-circle-info';
}

function setSelectValueWithUnavailableOption(select, value, label) {
  const normalized = String(value || '');

  if (normalized && ![...select.options].some((option) => option.value === normalized)) {
    const unavailable = document.createElement('option');

    unavailable.value = normalized;
    unavailable.textContent = `${label} · ${normalized}`;
    select.append(unavailable);
  }

  select.value = normalized;
}

function formatConfigurationChanges(changes = []) {
  return changes
    .slice(0, 3)
    .map((change) => `${change.group}.${change.key}`)
    .join(', ')
    + (changes.length > 3 ? ` +${changes.length - 3} more` : '');
}

function formatDateTime(value) {
  const date = new Date(value || '');
  return Number.isNaN(date.getTime())
    ? 'just now'
    : new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function renderLoadingSkeleton(container, rows = 3) {
  if (!container) {
    return;
  }

  container.replaceChildren();

  for (let index = 0; index < rows; index += 1) {
    const skeleton = document.createElement('div');

    skeleton.className = 'loading-skeleton-row';
    skeleton.innerHTML = '<span></span><div><i></i><i></i></div>';
    container.append(skeleton);
  }
}

function renderLoadingFailure(container, message) {
  if (!container) {
    return;
  }

  container.innerHTML = `
    <div class="loading-failure">
      <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
      <span>${escapeHtml(message || 'This information could not be loaded.')}</span>
    </div>
  `;
}

function initializeBuilderWorkflows() {
  const definitions = [
    {
      key: 'message',
      label: 'Message draft',
      form: composer,
      capture: () => collectPayload(),
      apply: (snapshot) => applyMessage(snapshot),
      duplicate: (snapshot) => {
        state.currentMessageId = null;
        snapshot.name = `${snapshot.name || 'Untitled message'} copy`;
        applyMessage(snapshot);
      },
    },
    {
      key: 'mailbox',
      label: 'Mailbox draft',
      form: mailboxForm,
      capture: collectMailboxDraft,
      apply: applyMailboxDraft,
    },
    {
      key: 'welcome',
      label: 'Welcome draft',
      form: welcomeMessageForm,
      capture: collectWelcomeMessageSettings,
      apply: applyWelcomeMessageSettings,
      test: (snapshot) => sendAnnouncementTest('welcome', snapshot),
    },
    {
      key: 'creator',
      label: 'Creator notification',
      form: liveEmbedForm,
      capture: () => ({
        kind: state.activeEmbedBuilder,
        settings: collectLiveEmbedSettings(),
      }),
      apply: (snapshot) => {
        activateEmbedBuilder(snapshot.kind || 'live');
        applyLiveEmbedSettings(snapshot.settings || snapshot);
      },
      test: (snapshot) => sendAnnouncementTest(
        snapshot.kind === 'youtube' ? 'youtube' : 'live',
        snapshot.settings || snapshot,
      ),
    },
  ];

  for (const definition of definitions) {
    if (!definition.form || state.builderManagers.has(definition.key)) {
      continue;
    }

    const manager = {
      ...definition,
      history: readBuilderHistory(definition.key),
      undo: [],
      redo: [],
      timer: null,
      applying: false,
      lastSerialized: '',
    };
    const bar = createBuilderWorkflowBar(manager);

    definition.form.prepend(bar);
    manager.bar = bar;
    state.builderManagers.set(definition.key, manager);
    definition.form.addEventListener('input', (event) => scheduleBuilderAutosave(manager, event));
    definition.form.addEventListener('change', (event) => scheduleBuilderAutosave(manager, event));
    renderBuilderWorkflowBar(manager);
  }
}

function createBuilderWorkflowBar(manager) {
  const bar = document.createElement('section');

  bar.className = 'builder-workflow-bar';
  bar.dataset.builderWorkflow = manager.key;
  bar.innerHTML = `
    <div class="builder-workflow-state">
      <span><i class="fa-solid fa-cloud" aria-hidden="true"></i></span>
      <p><strong>${escapeHtml(manager.label)}</strong><small data-builder-status>Ready · browser autosave on</small></p>
    </div>
    <div class="builder-workflow-actions">
      <button class="secondary icon-button" type="button" data-builder-action="undo" aria-label="Undo draft change" title="Undo"><i class="fa-solid fa-rotate-left" aria-hidden="true"></i></button>
      <button class="secondary icon-button" type="button" data-builder-action="redo" aria-label="Redo draft change" title="Redo"><i class="fa-solid fa-rotate-right" aria-hidden="true"></i></button>
      <button class="secondary" type="button" data-builder-action="duplicate"><i class="fa-regular fa-copy" aria-hidden="true"></i> Duplicate</button>
      ${manager.test ? '<button class="secondary" type="button" data-builder-action="test"><i class="fa-solid fa-flask" aria-hidden="true"></i> Send test</button>' : ''}
      <details class="builder-history-menu">
        <summary><i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i> <span data-builder-history-count>History</span></summary>
        <div data-builder-history-list></div>
      </details>
    </div>
  `;
  bar.addEventListener('click', (event) => handleBuilderWorkflowAction(manager, event));
  return bar;
}

function scheduleBuilderAutosave(manager, event) {
  if (manager.applying || event.target.closest('.builder-workflow-bar')) {
    return;
  }

  window.clearTimeout(manager.timer);
  manager.timer = window.setTimeout(() => captureBuilderVersion(manager), 650);
  const status = manager.bar.querySelector('[data-builder-status]');

  status.textContent = 'Unsaved change · autosaving…';
  manager.bar.classList.add('is-dirty');
}

function captureBuilderVersion(manager, options = {}) {
  if (manager.applying) {
    return;
  }

  const snapshot = cloneData(manager.capture());
  const serialized = JSON.stringify(snapshot);

  if (!options.force && serialized === manager.lastSerialized) {
    manager.bar.classList.remove('is-dirty');
    return;
  }

  if (manager.lastSerialized) {
    const previous = manager.history[0]?.snapshot;

    if (previous) {
      manager.undo.push(cloneData(previous));
      manager.undo = manager.undo.slice(-25);
    }
  }

  const version = {
    id: `${manager.key}-${Date.now()}`,
    createdAt: new Date().toISOString(),
    label: options.label || 'Autosaved draft',
    snapshot,
  };

  manager.lastSerialized = serialized;
  manager.history = [
    version,
    ...manager.history.filter((item) => JSON.stringify(item.snapshot) !== serialized),
  ].slice(0, 15);
  manager.redo = [];
  writeBuilderHistory(manager.key, manager.history);
  manager.bar.classList.remove('is-dirty');
  renderBuilderWorkflowBar(manager);
}

function handleBuilderWorkflowAction(manager, event) {
  const action = event.target.closest('[data-builder-action]');
  const version = event.target.closest('[data-builder-version]');

  if (version) {
    const selected = manager.history.find((item) => item.id === version.dataset.builderVersion);

    if (selected) {
      applyBuilderSnapshot(manager, selected.snapshot, `Restored ${formatDateTime(selected.createdAt)}`);
      version.closest('details')?.removeAttribute('open');
    }
    return;
  }

  if (!action) {
    return;
  }

  if (action.dataset.builderAction === 'undo') {
    const snapshot = manager.undo.pop();

    if (snapshot) {
      manager.redo.push(cloneData(manager.capture()));
      applyBuilderSnapshot(manager, snapshot, 'Undid the last draft change');
    }
    return;
  }

  if (action.dataset.builderAction === 'redo') {
    const snapshot = manager.redo.pop();

    if (snapshot) {
      manager.undo.push(cloneData(manager.capture()));
      applyBuilderSnapshot(manager, snapshot, 'Redid the draft change');
    }
    return;
  }

  if (action.dataset.builderAction === 'duplicate') {
    const snapshot = cloneData(manager.capture());

    manager.undo.push(cloneData(snapshot));

    if (manager.duplicate) {
      manager.duplicate(snapshot);
    } else {
      manager.apply(snapshot);
    }

    captureBuilderVersion(manager, { force: true, label: 'Duplicated draft' });
    setSendStatus(`${manager.label} duplicated as a new browser draft.`, 'success');
    return;
  }

  if (action.dataset.builderAction === 'test' && manager.test) {
    action.disabled = true;
    manager.test(cloneData(manager.capture()))
      .catch((error) => setSendStatus(error.message, 'error'))
      .finally(() => {
        action.disabled = false;
      });
  }
}

function applyBuilderSnapshot(manager, snapshot, message) {
  manager.applying = true;

  try {
    manager.apply(cloneData(snapshot));
    manager.lastSerialized = JSON.stringify(manager.capture());
    manager.bar.querySelector('[data-builder-status]').textContent = message;
    manager.bar.classList.remove('is-dirty');
    renderBuilderWorkflowBar(manager);
  } finally {
    manager.applying = false;
  }
}

function renderBuilderWorkflowBar(manager) {
  const count = manager.bar.querySelector('[data-builder-history-count]');
  const list = manager.bar.querySelector('[data-builder-history-list]');
  const undo = manager.bar.querySelector('[data-builder-action="undo"]');
  const redo = manager.bar.querySelector('[data-builder-action="redo"]');

  count.textContent = `History ${manager.history.length ? `(${manager.history.length})` : ''}`;
  undo.disabled = manager.undo.length === 0;
  redo.disabled = manager.redo.length === 0;
  list.replaceChildren();

  if (manager.history.length === 0) {
    list.innerHTML = '<p>No browser versions yet. They appear as you edit.</p>';
    return;
  }

  for (const version of manager.history) {
    const button = document.createElement('button');

    button.type = 'button';
    button.dataset.builderVersion = version.id;
    button.innerHTML = `<strong>${escapeHtml(version.label)}</strong><small>${escapeHtml(formatDateTime(version.createdAt))}</small>`;
    list.append(button);
  }
}

function markBuilderSaved(key, label = 'Saved to Bean') {
  const manager = state.builderManagers.get(key);

  if (!manager) {
    return;
  }

  captureBuilderVersion(manager, { force: true, label });
  manager.bar.querySelector('[data-builder-status]').textContent = `${label} · browser version kept`;
}

function readBuilderHistory(key) {
  try {
    const items = JSON.parse(window.localStorage.getItem(guildStorageKey(`bean_dashboard_versions_${key}`)) || '[]');
    return Array.isArray(items) ? items.slice(0, 15) : [];
  } catch {
    return [];
  }
}

function writeBuilderHistory(key, history) {
  try {
    window.localStorage.setItem(guildStorageKey(`bean_dashboard_versions_${key}`), JSON.stringify(history.slice(0, 15)));
  } catch {
    // Server saves remain available when browser storage is full or blocked.
  }
}

function collectMailboxDraft() {
  return {
    channelId: mailboxChannelInput.value,
    postType: mailboxTypeInput.value,
    title: mailboxTitleInput.value,
    body: mailboxBodyInput.value,
    note: mailboxNoteInput.value,
    color: mailboxColorInput.value,
    image: state.mailboxImage,
    allowMentions: mailboxAllowMentionsInput.checked,
    scheduledAt: mailboxScheduleAtInput.value,
    buttons: [...mailboxButtonsContainer.querySelectorAll('.mailbox-link-button')].map((block) => ({
      label: block.querySelector('.mailbox-button-label').value,
      emoji: block.querySelector('.mailbox-button-emoji').value,
      url: block.querySelector('.mailbox-button-url').value,
    })),
  };
}

function applyMailboxDraft(draft) {
  mailboxForm.reset();
  setChannelSelectValue(mailboxChannelInput, draft.channelId || '');
  mailboxTypeInput.value = draft.postType || 'Update';
  mailboxTitleInput.value = draft.title || '';
  mailboxBodyInput.value = draft.body || '';
  mailboxNoteInput.value = draft.note || '';
  mailboxColorInput.value = normalizeMessageColor(draft.color) || '#8FA1BE';
  mailboxColorPicker.value = mailboxColorInput.value;
  mailboxAllowMentionsInput.checked = Boolean(draft.allowMentions);
  mailboxScheduleAtInput.value = draft.scheduledAt || toLocalDateTimeValue(new Date(Date.now() + 60 * 60 * 1000));
  state.mailboxImage = draft.image || null;
  mailboxButtonsContainer.replaceChildren();
  (draft.buttons || []).forEach((button) => addMailboxLinkButton(button));
  updateMailboxButtonLimit();
  updateMailboxPreview();
}

async function sendAnnouncementTest(type, settings) {
  const channelId = String(settings.channelId || '').trim();

  if (!channelId) {
    throw new Error('Choose a destination channel before sending a test.');
  }

  const result = await api('/api/test-announcement', {
    method: 'POST',
    body: { type, channelId, settings },
  });
  const link = result.url ? ` ${result.url}` : '';

  setSendStatus(`${capitalizeDashboardText(type)} test sent without pinging members or roles.${link}`, 'success');
}

function initializeWorkspaceNavigation() {
  Object.entries(contextWorkspaceDefinitions).forEach(([group, definition]) => {
    const switcher = `
      <nav class="context-switcher" data-workspace-switcher="${group}" aria-label="${definition.label} tools">
        <button class="context-switcher-home" type="button" data-tab-link="${group}">
          <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
          <span><small>Back to</small><strong>${definition.label}</strong></span>
        </button>
        <div class="context-switcher-options">
          ${definition.items.map((item) => `
            <button type="button" data-tab-link="${item.tab}">
              <i class="${item.icon}" aria-hidden="true"></i>
              <span>${item.label}</span>
            </button>
          `).join('')}
        </div>
      </nav>
    `;

    definition.panels.forEach((panelName) => {
      document.querySelector(`[data-panel="${panelName}"]`)?.insertAdjacentHTML('afterbegin', switcher);
    });
  });
}

function handleDashboardNavigationClick(event) {
  const detailClose = event.target.closest('[data-detail-drawer-close]');

  if (detailClose) {
    closeDetailDrawer(detailClose.dataset.detailDrawerClose);
    return;
  }

  const createLauncher = event.target.closest('[data-create-launcher]');

  if (createLauncher && dashboardView.contains(createLauncher)) {
    openChannelSwitcher(true);
    return;
  }

  const link = event.target.closest('[data-tab-link]');

  if (!link || !dashboardView.contains(link)) {
    return;
  }

  setActiveTab(link.dataset.tabLink);

  if (link.dataset.embedBuilderLink) {
    activateEmbedBuilder(link.dataset.embedBuilderLink);
  }
}

function handlePrimaryTabClick(button) {
  setActiveTab(button.dataset.tab);
}

function initializeJournal() {
  journalDate.textContent = new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date());
}

function initializeInterfacePreferences() {
  const preferences = readInterfacePreferences();

  state.activityType = String(preferences.activityType || '');
  activityFilterButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.activityType === state.activityType);
  });

  if (preferences.analyticsRange && [...analyticsRangeInput.options].some((option) => option.value === preferences.analyticsRange)) {
    analyticsRangeInput.value = preferences.analyticsRange;
  }

  caseSearchInput.value = String(preferences.caseSearch || '');
  setRememberedSelectValue(caseActionFilter, preferences.caseAction);
  setRememberedSelectValue(caseStatusFilter, preferences.caseStatus);
  setRememberedSelectValue(caseDateFilter, preferences.caseDate);
}

function handleRememberedCaseFilters() {
  writeInterfacePreferences({
    caseSearch: caseSearchInput.value,
    caseAction: caseActionFilter.value,
    caseStatus: caseStatusFilter.value,
    caseDate: caseDateFilter.value,
  });
  renderModerationCases();
}

function setRememberedSelectValue(select, value) {
  if (value && [...select.options].some((option) => option.value === value)) {
    select.value = value;
  }
}

function readInterfacePreferences() {
  try {
    const preferences = JSON.parse(window.localStorage.getItem(interfacePreferenceStorageKey) || '{}');
    return preferences && typeof preferences === 'object' ? preferences : {};
  } catch {
    return {};
  }
}

function writeInterfacePreferences(patch) {
  try {
    const next = { ...readInterfacePreferences(), ...patch };
    window.localStorage.setItem(interfacePreferenceStorageKey, JSON.stringify(next));
  } catch {
    // Preferences are optional when browser storage is unavailable.
  }
}

function showLogin() {
  setNavigationOpen(false);
  closeNotificationCenter();
  switcher.close();
  const currentRoute = normalizeDashboardPath(window.location.pathname);
  const requestedPath = currentRoute && currentRoute !== '/login'
    ? currentRoute
    : getSafeDashboardPath(new URLSearchParams(window.location.search).get('next'));
  const loginParams = new URLSearchParams(window.location.search);

  if (requestedPath && requestedPath !== '/dashboard') {
    loginParams.set('next', requestedPath);
  } else {
    loginParams.delete('next');
  }

  const loginUrl = `/login${loginParams.size ? `?${loginParams}` : ''}`;

  if (`${window.location.pathname}${window.location.search}` !== loginUrl) {
    window.history.replaceState({}, '', loginUrl);
  }

  dashboardView.hidden = true;
  loginView.hidden = false;
  document.body.classList.add('login-active');
  document.body.classList.remove('dashboard-active');
  stopInterfaceClock();
  document.title = 'Sign in · Bean Dashboard';
  discordLoginButton.href = `/auth/discord?next=${encodeURIComponent(requestedPath || '/dashboard')}`;

  const loginErrorCode = new URLSearchParams(window.location.search).get('loginError');
  const loginMessages = {
    oauth: 'Discord login could not be completed. Please try again.',
    'oauth-disabled': 'Discord login has not been configured for this dashboard.',
    access: 'Your Discord roles do not grant dashboard access.',
    invalid: 'The dashboard password was not accepted.',
  };

  if (loginMessages[loginErrorCode]) {
    loginError.textContent = loginMessages[loginErrorCode];
    const cleanParams = new URLSearchParams(window.location.search);

    cleanParams.delete('loginError');
    window.history.replaceState({}, '', `/login${cleanParams.size ? `?${cleanParams}` : ''}`);
  }
}

function showDashboard(session) {
  if (!session?.guildId) {
    api('/api/session').then(showDashboard).catch((error) => setSendStatus(error.message, 'error'));
    return;
  }
  if (session.guildId !== selectedGuildId) {
    window.sessionStorage.setItem(selectedGuildKey, session.guildId);
    window.location.reload();
    return;
  }
  renderServerRail(session);
  loginView.hidden = true;
  dashboardView.hidden = false;
  document.body.classList.remove('login-active');
  document.body.classList.add('dashboard-active');
  startInterfaceClock();
  setGuildName(session.guildName);
  setGuildIdentity(session);
  state.session = session;
  renderBotIdentity(session.botIdentity);
  const fileLimit = session?.uploadLimits?.maxFileBytes || 60 * 1024 * 1024;
  document.querySelector('#message-file-help').textContent = `ZIPs, PDFs, and other downloads. Up to 10 files including the header image, ${Math.floor(fileLimit / 1024 / 1024)} MB each. Discord server limits also apply. Files are included when you save this message.`;
  renderSessionIdentity(session);
  updatePreview();
  applySessionPermissions(session?.permissions);
  setBotStatus(Boolean(session?.botReady), session?.tag);
  const requestedPath = getSafeDashboardPath(new URLSearchParams(window.location.search).get('next'));
  const requestedTab = requestedPath ? dashboardTabByRoute.get(requestedPath) : null;

  setActiveTab(getDashboardTabFromLocation() || requestedTab || getActiveTab(), { history: 'replace' });
  renderSavedMessages();
  loadDiscordChannels().catch((error) => setSendStatus(error.message, 'error'));
  loadSavedMessages().catch((error) => setSendStatus(error.message, 'error'));
  if (getActiveTab() !== 'cases') loadModerationCases(false).catch(() => {
    state.overviewLoaded.cases = false;
  });
  if (!['overview', 'mailbox'].includes(getActiveTab())) loadScheduledMailboxPosts(false).catch(() => {
    state.overviewLoaded.scheduled = false;
  });
  if (getActiveTab() !== 'overview') loadDashboardHealth(false).catch(() => null);
  startDashboardNotifications();
  loadFeatureConfiguration(false).catch((error) => setSendStatus(error.message, 'error'));

  if (!state.composerInitialized) {
    resetComposer();
    state.composerInitialized = true;
  }
}

function renderBotIdentity(identity) {
  const name = identity?.displayName || 'Bean';
  const avatar = identity?.avatarUrl || '/assets/bean-icon.png';
  state.botIdentity = { name, avatar };
  document.querySelectorAll('[data-bean-name], .activity-head > strong').forEach((label) => {
    label.textContent = name;
  });
  document.querySelectorAll('.ov-bean-avatar img, [data-bean-avatar]').forEach((image) => {
    image.src = avatar;
  });
}

function setBotStatus(isReady, tag) {
  botStatus.textContent = (state.botIdentity?.name || 'Bean') + (isReady ? ' online' : ' offline');
  document.querySelector('#overview-bot-status').textContent = botStatus.textContent;
  botStatus.title = isReady && tag ? `Signed in as ${tag}` : '';
  botStatus.classList.toggle('ready', isReady);
  botStatus.classList.toggle('offline', !isReady);
}

function renderSessionIdentity(session) {
  const user = session?.user || {};
  const role = session?.permissions?.role || user.role || 'founder';

  sessionName.textContent = user.displayName || user.username || 'Dashboard Founder';
  sessionRole.textContent = `${capitalizeDashboardText(role)} access`;
  roomHeading.textContent = user.displayName || user.username
    ? `Welcome back, ${user.displayName || user.username}.`
    : 'Welcome back.';
  sessionAvatar.replaceChildren();

  if (user.avatarUrl) {
    const image = document.createElement('img');

    image.src = user.avatarUrl;
    image.alt = '';
    sessionAvatar.append(image);
  } else {
    const icon = document.createElement('i');

    icon.className = 'fa-solid fa-user';
    icon.setAttribute('aria-hidden', 'true');
    sessionAvatar.append(icon);
  }
}

function applySessionPermissions(permissions = {}) {
  document.body.dataset.dashboardRole = permissions.role || 'founder';
  document.querySelectorAll('[data-requires-permission]').forEach((element) => {
    const required = element.dataset.requiresPermission;
    const allowed = Boolean(permissions[required]);

    element.toggleAttribute('disabled', !allowed);
    element.setAttribute('aria-disabled', String(!allowed));
  });

  if (dashboardConfigForm) {
    const canConfigure = permissions.configure !== false;

    setControlsPermission(
      dashboardConfigForm.querySelectorAll('input, select, textarea, button'),
      canConfigure,
    );
    dashboardConfigForm.classList.toggle('is-read-only', !canConfigure);
  }

  setFormPermission(composer, permissions.create !== false);
  setFormPermission(mailboxForm, permissions.create !== false);
  setFormPermission(welcomeMessageForm, permissions.create !== false);
  setFormPermission(liveEmbedForm, permissions.create !== false);
  setFormPermission(caseReasonForm, permissions.moderate !== false);
  setFormPermission(caseRevokeForm, permissions.moderate !== false);
  setFormPermission(voiceRoomSettingsForm, permissions.moderate !== false);
  setFormPermission(auditLogSettingsForm, permissions.configure !== false);
  setFormPermission(reactionRoleForm, permissions.configure !== false);
  setFormPermission(growthSettingsForm, permissions.configure !== false);
  setFormPermission(growthSeasonForm, permissions.configure !== false);
  setFormPermission(growthRecognitionForm, permissions.moderate !== false);
  featureChannelSettingsForms.forEach((form) => {
    setFormPermission(form, permissions.configure !== false);
  });
  setProfileBusy(state.botProfileBusy);
  renderFeaturePageAvailability();
}

function setFormPermission(form, allowed) {
  if (!form) {
    return;
  }

  form.classList.toggle('is-read-only', !allowed);
  setControlsPermission(form.querySelectorAll('input, select, textarea, button'), allowed);
}

function setControlsPermission(controls, allowed) {
  controls.forEach((control) => {
    if (!allowed) {
      control.dataset.permissionDisabled = 'true';
      control.disabled = true;
      return;
    }

    if (control.dataset.permissionDisabled === 'true') {
      control.disabled = control.dataset.featureDisabled === 'true';
      delete control.dataset.permissionDisabled;
    }
  });
}

function startInterfaceClock() {
  updateInterfaceClock();

  if (!state.interfaceClockTimer) {
    state.interfaceClockTimer = window.setInterval(updateInterfaceClock, 30_000);
  }
}

function stopInterfaceClock() {
  if (!state.interfaceClockTimer) {
    return;
  }

  window.clearInterval(state.interfaceClockTimer);
  state.interfaceClockTimer = null;
}

function updateInterfaceClock() {
  const now = new Date();

  dashboardClock.textContent = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(now);
}

// The three overview tiles plus the welcome subline all describe the same thing — what is
// waiting for you — so they are filled from one place as each loader reports back.
function renderOverviewSummary() {
  const openCases = state.overviewLoaded.cases
    ? state.moderationCases.filter(
      (moderationCase) => getModerationCaseEffectiveStatus(moderationCase) === 'active',
    ).length
    : null;
  const failedPosts = state.overviewLoaded.scheduled
    ? state.scheduledMailboxPosts.filter((job) => job.status === 'failed').length
    : null;
  const waiting = [
    openCases && `${openCases} open ${openCases === 1 ? 'case' : 'cases'}`,
    failedPosts && `${failedPosts} failed ${failedPosts === 1 ? 'post' : 'posts'}`,
  ].filter(Boolean);

  if (waiting.length) {
    overviewStateLine.textContent = `${joinWithAnd(waiting)} waiting on you.`;
  } else if (state.overviewLoaded.cases && state.overviewLoaded.scheduled) {
    overviewStateLine.textContent = 'Nothing is waiting on you.';
  }

  renderOverviewNotice();
}

function renderOverviewNotice() {
  const items = [];
  const checks = state.configurationDiagnostics?.checks || [];

  for (const check of checks.filter((item) => item.status !== 'ready' && isVisibleConfigurationCheck(item))) {
    items.push({
      icon: getDiagnosticIcon(check.status),
      title: check.label,
      copy: check.message,
      label: 'Fix setup',
      action: () => setActiveTab(check.group === 'channels' ? getChannelOwnerTab(check.key) : 'config'),
    });
  }

  const openCases = state.overviewLoaded.cases
    ? state.moderationCases.filter(
      (moderationCase) => getModerationCaseEffectiveStatus(moderationCase) === 'active',
    ).length
    : 0;
  const failedPosts = state.overviewLoaded.scheduled
    ? state.scheduledMailboxPosts.filter((job) => job.status === 'failed').length
    : 0;

  if (openCases) {
    items.push({
      icon: 'fa-folder-open',
      title: `${openCases} open moderation ${openCases === 1 ? 'case' : 'cases'}`,
      copy: 'The moderation queue is waiting for a staff review.',
      label: 'Review cases',
      action: () => setActiveTab('cases'),
    });
  }

  if (failedPosts) {
    items.push({
      icon: 'fa-envelope-circle-check',
      title: `${failedPosts} failed scheduled ${failedPosts === 1 ? 'post' : 'posts'}`,
      copy: 'Bean could not publish these posts at their scheduled time.',
      label: 'Review posts',
      action: () => setActiveTab('mailbox'),
    });
  }

  for (const error of (state.health?.errors || []).slice(0, 2)) {
    items.push({
      icon: 'fa-triangle-exclamation',
      title: error.source || 'Bean health issue',
      copy: error.message,
      label: 'View diagnostics',
      action: revealHealthErrors,
    });
  }

  const uniqueItems = items.filter((item, index) =>
    items.findIndex((candidate) => candidate.title === item.title && candidate.copy === item.copy) === index,
  );

  if (uniqueItems.length === 0) {
    overviewNotice.hidden = true;
    overviewNoticeAction.onclick = null;
    return;
  }

  const attention = uniqueItems[0];

  overviewNotice.hidden = false;
  overviewNoticeIcon.innerHTML = `<i class="fa-solid ${attention.icon}" aria-hidden="true"></i>`;
  overviewNoticeTitle.textContent = attention.title;
  overviewNoticeMessage.textContent = attention.copy;
  overviewNoticeCount.textContent = uniqueItems.length > 1 ? `+${uniqueItems.length - 1}` : '';
  overviewNoticeCount.hidden = uniqueItems.length <= 1;
  overviewNoticeAction.textContent = attention.label;
  overviewNoticeAction.onclick = attention.action;
}

function joinWithAnd(parts) {
  if (parts.length <= 1) {
    return parts[0] || '';
  }

  return `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`;
}

async function loadDashboardHealth(showNotification = false) {
  const result = await api('/api/dashboard-health');

  state.health = result;
  renderDashboardHealth();

  if (showNotification) {
    setSendStatus('Bot health refreshed.', 'success');
  }
}

function renderDashboardHealth() {
  const health = state.health;

  if (!health) {
    return;
  }

  const healthy = health.discord?.ready && health.api?.healthy;
  healthStatus.classList.remove('ready', 'offline');
  healthStatus.classList.add(healthy ? 'ready' : 'offline');
  healthStatus.textContent = healthy ? 'All systems cozy' : 'Needs attention';
  overviewHealthSummary.textContent = healthy
    ? 'Discord connected and the dashboard API is healthy'
    : 'A connection or delivery check needs attention';
  healthUptime.textContent = formatHealthUptime(health.runtime?.uptimeSeconds || 0);
  healthLatency.textContent = Number.isFinite(health.discord?.latencyMs)
    ? `${health.discord.latencyMs} ms`
    : 'Unavailable';
  healthApi.textContent = health.api?.healthy ? 'Healthy' : 'Unavailable';
  renderHealthStorage(health.storage || []);
  renderHealthErrors(health.errors || []);
  renderOverviewNotice();
}

function renderHealthStorage(stores) {
  const persistent = stores.filter((store) => store.persistent).length;
  const available = stores.filter((store) => store.available).length;

  healthStorageSummary.textContent = `${persistent}/${stores.length} persistent · ${available} available`;
  healthStorageList.replaceChildren();

  for (const store of stores) {
    const item = document.createElement('div');
    const name = document.createElement('span');
    const stateBadge = document.createElement('span');

    item.className = 'health-storage-item';
    name.textContent = store.name;
    // Cells ellipsis rather than wrap, so the full name stays reachable on hover.
    name.title = store.name;
    stateBadge.className = `storage-state ${store.persistent ? 'persistent' : 'ephemeral'}`;
    stateBadge.textContent = store.available
      ? (store.persistent ? 'Persistent' : 'Temporary')
      : 'Unavailable';
    stateBadge.title = `${store.source || 'Unknown source'}${store.filePath ? ` · ${store.filePath}` : ''}`;
    item.append(name, stateBadge);
    healthStorageList.append(item);
  }
}

function renderHealthErrors(errors) {
  healthErrorList.replaceChildren();

  if (errors.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'health-empty';
    empty.innerHTML = '<i class="fa-solid fa-mug-hot" aria-hidden="true"></i><span>No recent errors. Bean is doing just fine.</span>';
    healthErrorList.append(empty);
    return;
  }

  for (const error of errors.slice(0, 10)) {
    const item = document.createElement('article');
    const title = document.createElement('strong');
    const message = document.createElement('p');
    const time = document.createElement('p');
    const hint = getErrorRemedy(error.message);

    item.className = 'health-error-item';
    title.textContent = error.source;
    message.textContent = error.message;
    time.textContent = formatDashboardCaseDateTime(error.createdAt);
    item.append(title, message, time);

    if (hint) {
      const remedy = document.createElement('p');

      remedy.className = 'health-error-remedy';
      remedy.innerHTML = `<i class="fa-solid fa-lightbulb" aria-hidden="true"></i><span>${escapeHtml(hint)}</span>`;
      item.append(remedy);
    }

    healthErrorList.append(item);
  }
}

// A raw stack line tells you what broke, never what to do about it. These cover the failures
// that actually recur here; anything unmatched simply shows no hint rather than a guess.
const errorRemedies = [
  {
    test: /YouTube feed request failed with HTTP 404/i,
    hint: 'YouTube did not return this feed after automatic retries. If it continues, verify the saved source under Creator Notifications → YouTube Upload; YOUTUBE_CHANNEL_ID only supplies the first-run default.',
  },
  {
    test: /YouTube feed request failed with HTTP 5\d\d/i,
    hint: 'YouTube had a server-side blip. This one clears itself on the next poll — no action needed unless it keeps up.',
  },
  {
    test: /YouTube channel ID is missing or invalid/i,
    hint: 'YOUTUBE_CHANNEL_ID must look like UC followed by 22 characters. Copy it from the channel\'s About page, not the @handle.',
  },
  {
    test: /Missing (Access|Permissions)|Missing Permissions/i,
    hint: 'Bean lacks a permission in that channel. Check its role has View Channel, Send Messages, and Embed Links there.',
  },
  {
    test: /Unknown Channel/i,
    hint: 'The configured channel was deleted or Bean cannot see it. Re-pick the channel in Settings.',
  },
  {
    test: /rate limit|429/i,
    hint: 'Discord rate-limited Bean. It backs off on its own; if it persists, widen the poll interval.',
  },
];

function getErrorRemedy(message) {
  return errorRemedies.find((remedy) => remedy.test.test(String(message || '')))?.hint || '';
}

function formatHealthUptime(seconds) {
  const total = Math.max(0, Number(seconds) || 0);
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);

  if (days) return `${days}d ${hours}h`;
  if (hours) return `${hours}h ${minutes}m`;
  if (minutes) return `${minutes}m`;
  return `${Math.floor(total)}s`;
}

async function loadActivityFeed(showNotification = false) {
  const type = state.activityType;
  const query = type ? `?type=${encodeURIComponent(type)}&limit=100` : '?limit=100';
  const result = await api(`/api/activity-feed${query}`);
  if (state.activityType !== type) return;

  const items = Array.isArray(result.items) ? result.items : [];
  const previous = state.activityView;
  const day = new Date().toDateString();
  const sameFilter = previous?.type === type;
  const changed = !sameFilter || previous.day !== day || previous.identity !== state.botIdentity
    || JSON.stringify(items) !== JSON.stringify(state.activityItems);
  state.activityStorage = result.storage || null;
  state.activitySummary = result.summary || null;

  if (changed) {
    const existing = sameFilter ? new Set(state.activityItems.map((item) => item.id)) : null;
    state.activityItems = items;
    state.activityView = { type, day, identity: state.botIdentity };
    renderActivityFeed(existing);

    // Narrowing the feed to another event type should leave the member rail intact.
    if (!type || type === 'join') {
      const joins = items.filter((item) => item.type === 'join').slice(0, 8);
      if (!previous || JSON.stringify(joins) !== JSON.stringify(state.recentJoins)) {
        state.recentJoins = joins;
        renderOverviewRail();
      }
    }
  }

  renderOverviewSummary();

  if (showNotification) {
    setSendStatus('Activity feed refreshed.', 'success');
  }
}

function renderActivityFeed(existing) {
  // Keep the first visible message in place even across a new day divider.
  const top = activityScroller.getBoundingClientRect().top;
  const anchor = existing && activityFeed.getBoundingClientRect().top < top - 1
    ? [...activityFeed.querySelectorAll('[data-activity-id]')].find((item) => item.getBoundingClientRect().bottom > top)
    : null;
  const anchorTop = anchor?.getBoundingClientRect().top;
  let replacement;
  if (!anchor) newActivityButton.hidden = true;
  else if (!existing.has(state.activityItems[0]?.id)) newActivityButton.hidden = false;
  if (!existing) activityScroller.scrollTop = 0;
  activityStorageStatus.classList.remove('ready', 'offline');
  activityStorageStatus.textContent = 'Live';
  activityStorageStatus.classList.add('ready');
  activityFeed.replaceChildren();

  if (state.activityItems.length === 0) {
    newActivityButton.hidden = true;
    const filtered = Boolean(state.activityType);

    activityFeed.append(buildActivityEmptyMessage({
      title: filtered ? 'Nothing in this filter' : 'No activity recorded yet',
      body: filtered
        ? 'No entries match this filter. Try another one.'
        : 'Joins, cases, mailbox posts and voice rooms will collect here as they happen.',
      action: filtered ? { label: 'Show everything', onClick: () => selectActivityFilter('') } : null,
    }));
    return;
  }

  let lastDayKey = null;

  for (const activity of state.activityItems) {
    // Discord splits a channel by day with a ruled date divider. Same idea here: the
    // feed is a message list, so it gets the same seam.
    const dayKey = toActivityDayKey(activity.createdAt);

    if (dayKey && dayKey !== lastDayKey) {
      activityFeed.append(buildActivityDayDivider(activity.createdAt));
      lastDayKey = dayKey;
    }

    const item = document.createElement('article');
    const avatar = document.createElement('span');
    const copy = document.createElement('div');
    const head = document.createElement('div');
    const author = document.createElement('strong');
    const botTag = document.createElement('span');
    const eventLine = document.createElement('div');
    const eventIcon = document.createElement('span');
    const title = document.createElement('strong');
    const summary = document.createElement('p');
    const time = document.createElement('time');

    item.className = `activity-item ${activity.type}`;
    item.dataset.activityId = activity.id;
    if (activity.id === anchor?.dataset.activityId) replacement = item;
    if (existing && !existing.has(activity.id) && !anchor) item.classList.add('is-new');
    avatar.className = 'activity-icon ov-bean-avatar';
    avatar.innerHTML = '<img alt=""><i aria-hidden="true"></i>';
    avatar.firstElementChild.src = state.botIdentity?.avatar || '/assets/bean-icon.png';
    copy.className = 'activity-copy';
    head.className = 'activity-head';
    author.textContent = state.botIdentity?.name || 'Bean';
    botTag.className = 'ov-bot-tag';
    botTag.textContent = 'APP';
    eventLine.className = 'activity-event-line';
    eventIcon.className = `activity-event-icon ${activity.type}`;
    eventIcon.innerHTML = `<i class="fa-solid ${getActivityIcon(activity.type)}" aria-hidden="true"></i>`;
    title.textContent = activity.title;
    summary.textContent = activity.summary || activity.details?.[0] || 'Bean recorded this action.';
    time.dateTime = activity.createdAt;
    time.title = formatDashboardCaseDateTime(activity.createdAt);
    time.textContent = dayKey ? activityClock.format(new Date(activity.createdAt)) : time.title;
    head.append(author, botTag, time);
    eventLine.append(eventIcon, title);
    copy.append(head, eventLine, summary);
    item.append(avatar, copy);
    activityFeed.append(item);
  }

  if (replacement) activityScroller.scrollTop += replacement.getBoundingClientRect().top - anchorTop;
}

function buildActivityEmptyMessage({ title, body, action }) {
  const item = document.createElement('article');
  const avatar = document.createElement('span');
  const copy = document.createElement('div');
  const head = document.createElement('div');
  const author = document.createElement('strong');
  const botTag = document.createElement('span');
  const heading = document.createElement('strong');
  const message = document.createElement('p');

  item.className = 'activity-item activity-empty-message';
  avatar.className = 'activity-icon ov-bean-avatar';
  avatar.innerHTML = '<img alt=""><i aria-hidden="true"></i>';
  avatar.firstElementChild.src = state.botIdentity?.avatar || '/assets/bean-icon.png';
  copy.className = 'activity-copy';
  head.className = 'activity-head';
  author.textContent = state.botIdentity?.name || 'Bean';
  botTag.className = 'ov-bot-tag';
  botTag.textContent = 'APP';
  head.append(author, botTag);
  heading.className = 'activity-empty-title';
  heading.textContent = title;
  message.textContent = body;
  copy.append(head, heading, message);

  if (action) {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'secondary activity-empty-action';
    button.textContent = action.label;
    button.addEventListener('click', action.onClick);
    copy.append(button);
  }

  item.append(avatar, copy);
  return item;
}

function toActivityDayKey(value) {
  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date.toDateString();
}

// "Today" / "Yesterday" beat a bare date for the two days that carry most of the feed.
function formatActivityDay(value) {
  const date = new Date(value);
  const today = new Date();
  const yesterday = new Date(today);

  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }

  if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }

  return date.toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: date.getFullYear() === today.getFullYear() ? undefined : 'numeric',
  });
}

function buildActivityDayDivider(value) {
  const divider = document.createElement('div');
  const label = document.createElement('span');

  divider.className = 'activity-day';
  label.textContent = formatActivityDay(value);
  divider.append(label);

  return divider;
}

// An empty panel should still tell you what belongs there and give you a way forward,
// rather than leaving a blank rectangle the size of the content that is missing.
function buildEmptyState({ icon, title, body, action }) {
  const wrap = document.createElement('div');
  const heading = document.createElement('strong');
  const copy = document.createElement('p');

  wrap.className = 'ov-empty';
  wrap.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i>`;
  heading.textContent = title;
  copy.textContent = body;
  wrap.append(heading, copy);

  if (action) {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'secondary';
    button.textContent = action.label;
    button.addEventListener('click', action.onClick);
    wrap.append(button);
  }

  return wrap;
}

// Shared by the filter buttons and the empty-state reset so both stay in step.
function selectActivityFilter(type) {
  state.activityType = type;
  writeInterfacePreferences({ activityType: type });
  activityFilterButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.activityType === type);
  });
  loadActivityFeed(false).catch((error) => setSendStatus(error.message, 'error'));
}

// The rail reads the feed that is already loaded rather than asking the server for more:
// recent joins come from the join events, the pulse from the 7-day summary.
function renderOverviewRail() {
  if (!overviewJoinsList) {
    return;
  }

  const joins = state.recentJoins;

  overviewJoinsCount.textContent = String(joins.length);
  overviewJoinsList.replaceChildren();

  if (joins.length === 0) {
    const empty = document.createElement('p');

    empty.className = 'ov-rail-empty';
    empty.textContent = 'No recent arrivals';
    overviewJoinsList.append(empty);
  }

  joins.forEach((join) => {
    const row = document.createElement('div');
    const avatar = document.createElement('span');
    const copy = document.createElement('span');
    const name = document.createElement('strong');
    const when = document.createElement('span');
    const label = join.memberName || join.title || 'Someone';

    row.className = 'ov-person';
    const tone = String(join.memberId || label).slice(-1).charCodeAt(0) % 4;
    avatar.className = `ov-avatar tone-${tone + 1}`;
    avatar.textContent = [...label][0] || '?';
    copy.className = 'ov-person-copy';
    name.textContent = label;
    when.textContent = formatDashboardCaseDateTime(join.createdAt);
    copy.append(name, when);
    row.append(avatar, copy);
    overviewJoinsList.append(row);
  });

}

function getActivityIcon(type) {
  return {
    join: 'fa-user-plus',
    leave: 'fa-user-minus',
    moderation: 'fa-shield-halved',
    mailbox: 'fa-envelope-open-text',
    voice: 'fa-headphones',
  }[type] || 'fa-bolt';
}

function startOverviewSync() {
  if (state.overviewRefreshTimer) {
    return;
  }

  state.overviewRefreshTimer = window.setInterval(() => {
    if (document.hidden || dashboardView.hidden || getActiveTab() !== 'overview') {
      return;
    }

    loadDashboardHealth(false).catch(() => null);
    loadActivityFeed(false).catch(() => null);
  }, 15000);
}

function stopOverviewSync() {
  if (!state.overviewRefreshTimer) {
    return;
  }

  window.clearInterval(state.overviewRefreshTimer);
  state.overviewRefreshTimer = null;
}

async function handleMemberSearch(event) {
  event.preventDefault();
  const query = memberSearchInput.value.trim();

  if (query && query.length < 2 && !/^\d{17,20}$/.test(query)) {
    setSendStatus('Use at least two characters when searching for a member.', 'error');
    return;
  }

  memberSearchButton.disabled = true;
  memberResultCount.textContent = 'Searching';
  renderLoadingSkeleton(memberSearchResults, 4);

  try {
    const result = await api(`/api/members?query=${encodeURIComponent(query)}`);

    state.memberSearchResults = Array.isArray(result.members) ? result.members : [];
    renderMemberSearchResults();

    if (state.memberSearchResults.length === 1) {
      await loadMemberProfile(state.memberSearchResults[0].id);
    }
  } catch (error) {
    memberResultCount.textContent = 'Unavailable';
    setSendStatus(error.message, 'error');
  } finally {
    memberSearchButton.disabled = false;
  }
}

function renderMemberSearchResults() {
  memberSearchResults.replaceChildren();
  memberResultCount.textContent = `${state.memberSearchResults.length} found`;

  if (state.memberSearchResults.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'member-empty-state';
    empty.innerHTML = '<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><span>No matching members found.</span>';
    memberSearchResults.append(empty);
    return;
  }

  for (const member of state.memberSearchResults) {
    const button = document.createElement('button');
    const avatar = createMemberAvatar(member.avatarUrl, member.displayName);
    const copy = document.createElement('span');
    const name = document.createElement('strong');
    const username = document.createElement('small');
    const badges = document.createElement('span');

    button.type = 'button';
    button.className = 'member-result';
    button.classList.toggle('active', member.id === state.selectedMemberId);
    button.dataset.memberId = member.id;
    copy.className = 'member-result-copy';
    name.textContent = member.displayName;
    username.textContent = `@${member.username} · ${member.id}`;
    badges.className = 'member-result-badges';
    badges.textContent = `${member.caseCount} cases · ${member.warningCount} warnings`;
    copy.append(name, username, badges);
    button.append(avatar, copy);
    memberSearchResults.append(button);
  }
}

function handleMemberResultClick(event) {
  const button = event.target.closest('[data-member-id]');

  if (!button) {
    return;
  }

  loadMemberProfile(button.dataset.memberId).catch((error) => setSendStatus(error.message, 'error'));
}

async function loadMemberProfile(memberId) {
  state.selectedMemberId = memberId;
  renderMemberSearchResults();
  memberProfileEmpty.hidden = true;
  memberProfileContent.hidden = false;
  memberProfilePanel?.classList.add('is-drawer-open');
  memberProfileName.textContent = 'Gathering member history…';
  memberProfileUsername.textContent = memberId;

  const result = await api(`/api/member-profiles/${encodeURIComponent(memberId)}`);

  state.memberProfile = result.profile;
  renderMemberProfile();
}

function renderMemberProfile() {
  const profile = state.memberProfile;

  if (!profile) {
    return;
  }

  memberProfileName.textContent = profile.displayName;
  memberProfileUsername.textContent = `@${profile.username} · ${profile.id}`;
  memberProfileStatus.textContent = profile.inServer ? 'Current server member' : 'Stored member history';
  memberProfilePresence.textContent = profile.voiceChannel
    ? `In ${profile.voiceChannel}`
    : formatMemberPresence(profile.presence, profile.inServer);
  memberProfilePresence.classList.toggle('ready', ['online', 'idle', 'dnd'].includes(profile.presence));
  memberProfileAvatar.hidden = !profile.avatarUrl;
  memberProfileAvatarFallback.hidden = Boolean(profile.avatarUrl);

  if (profile.avatarUrl) {
    memberProfileAvatar.src = profile.avatarUrl;
    memberProfileAvatar.alt = `${profile.displayName}'s avatar`;
  } else {
    memberProfileAvatar.removeAttribute('src');
  }

  renderMemberProfileMetrics(profile);
  renderMemberProfileFacts(profile);
  renderMemberHistory(
    memberJoinHistory,
    profile.joins,
    (item) => ({
      icon: item.type === 'join' ? 'fa-right-to-bracket' : 'fa-right-from-bracket',
      title: item.type === 'join' ? 'Joined the server' : 'Left the server',
      detail: item.summary,
      time: item.createdAt,
    }),
    'No recorded join history yet.',
  );
  renderMemberHistory(
    memberModerationHistory,
    profile.moderation,
    (item) => ({
      icon: getModerationActionIcon(item.action),
      title: `${item.reference} · ${capitalizeDashboardText(item.action)}`,
      detail: `${item.reason} · ${capitalizeDashboardText(item.status)}`,
      time: item.createdAt,
    }),
    'No moderation cases or warnings.',
  );
  const currentRooms = (profile.currentRooms || []).map((room) => ({
    current: true,
    title: room.name,
    summary: `${room.memberCount} listening now`,
    createdAt: room.createdAt,
  }));
  renderMemberHistory(
    memberRoomHistory,
    [...currentRooms, ...(profile.roomHistory || [])],
    (item) => ({
      icon: item.current ? 'fa-volume-high' : getActivityIcon('voice'),
      title: item.current ? item.title : item.title,
      detail: item.current ? item.summary : item.summary,
      time: item.createdAt,
      badge: item.current ? 'Active' : '',
    }),
    'No temporary rooms recorded.',
  );
  renderMemberHistory(
    memberInteractionHistory,
    profile.interactions,
    (item) => ({
      icon: 'fa-terminal',
      title: item.title,
      detail: item.summary,
      time: item.createdAt,
    }),
    'No recent Bean command interactions.',
  );
}

function renderMemberProfileMetrics(profile) {
  const metrics = [
    ['fa-shield-halved', 'Cases', profile.metrics.cases],
    ['fa-triangle-exclamation', 'Warnings', profile.metrics.warnings],
    ['fa-headphones', 'Rooms', profile.metrics.roomsCreated],
    ['fa-wand-magic-sparkles', 'Interactions', profile.metrics.interactions],
  ];

  memberProfileMetrics.replaceChildren();

  for (const [icon, label, value] of metrics) {
    const card = document.createElement('article');
    card.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i>`;
    const copy = document.createElement('span');
    const strong = document.createElement('strong');
    const small = document.createElement('small');
    strong.textContent = Number(value || 0).toLocaleString();
    small.textContent = label;
    copy.append(strong, small);
    card.append(copy);
    memberProfileMetrics.append(card);
  }
}

function renderMemberProfileFacts(profile) {
  const facts = [
    ['Joined', profile.joinedAt ? formatDashboardCaseDateTime(profile.joinedAt) : 'Unknown'],
    ['Account created', profile.accountCreatedAt ? formatDashboardCaseDateTime(profile.accountCreatedAt) : 'Unknown'],
    ['Roles', profile.roles?.length ? profile.roles.join(', ') : 'No assigned roles'],
    ['Voice', profile.voiceChannel || 'Not connected'],
  ];

  memberProfileFacts.replaceChildren();

  for (const [label, value] of facts) {
    const item = document.createElement('div');
    const strong = document.createElement('strong');
    const span = document.createElement('span');
    strong.textContent = label;
    span.textContent = value;
    item.append(strong, span);
    memberProfileFacts.append(item);
  }
}

function renderMemberHistory(container, items, transform, emptyMessage) {
  container.replaceChildren();

  if (!items?.length) {
    const empty = document.createElement('p');
    empty.className = 'member-history-empty';
    empty.textContent = emptyMessage;
    container.append(empty);
    return;
  }

  for (const source of items.slice(0, 12)) {
    const data = transform(source);
    const item = document.createElement('article');
    const icon = document.createElement('span');
    const copy = document.createElement('div');
    const heading = document.createElement('div');
    const title = document.createElement('strong');
    const detail = document.createElement('p');
    const time = document.createElement('time');

    item.className = 'member-history-item';
    icon.innerHTML = `<i class="fa-solid ${data.icon}" aria-hidden="true"></i>`;
    title.textContent = data.title;
    detail.textContent = data.detail || 'Bean recorded this activity.';
    time.textContent = data.time ? formatDashboardCaseDateTime(data.time) : '';
    heading.append(title);

    if (data.badge) {
      const badge = document.createElement('small');
      badge.textContent = data.badge;
      heading.append(badge);
    }

    copy.append(heading, detail, time);
    item.append(icon, copy);
    container.append(item);
  }
}

function createMemberAvatar(url, displayName) {
  if (url) {
    const image = document.createElement('img');
    image.className = 'member-result-avatar';
    image.src = url;
    image.alt = '';
    return image;
  }

  const fallback = document.createElement('span');
  fallback.className = 'member-result-avatar member-result-avatar-fallback';
  fallback.textContent = String(displayName || '?').slice(0, 1).toUpperCase();
  return fallback;
}

function formatMemberPresence(presence, inServer) {
  if (!inServer) return 'No longer in server';
  return {
    online: 'Online',
    idle: 'Idle',
    dnd: 'Do not disturb',
    offline: 'Offline',
  }[presence] || 'Presence unavailable';
}

function getModerationActionIcon(action) {
  return {
    warn: 'fa-triangle-exclamation',
    timeout: 'fa-clock',
    kick: 'fa-person-walking-arrow-right',
    ban: 'fa-ban',
  }[action] || 'fa-shield-halved';
}

async function loadDashboardAnalytics(showNotification = false) {
  refreshAnalyticsButton.disabled = true;

  try {
    const query = new URLSearchParams({
      days: analyticsRangeInput.value,
      timezoneOffset: String(new Date().getTimezoneOffset()),
    });
    const result = await api(`/api/analytics?${query}`);
    state.analytics = result.analytics;
    renderDashboardAnalytics();

    if (showNotification) {
      setSendStatus('Community analytics refreshed.', 'success');
    }
  } finally {
    refreshAnalyticsButton.disabled = false;
  }
}

function renderDashboardAnalytics() {
  const analytics = state.analytics;

  if (!analytics) return;

  const netGrowth = analytics.joinLeave.joins - analytics.joinLeave.leaves;
  analyticsActiveMembers.textContent = analytics.members.activeInRange.toLocaleString();
  analyticsActiveCaption.textContent = `of ${analytics.members.total.toLocaleString()} members active in ${analytics.days} days`;
  analyticsNetGrowth.textContent = `${netGrowth >= 0 ? '+' : ''}${netGrowth.toLocaleString()}`;
  analyticsGrowthCaption.textContent = `${analytics.joinLeave.joins} joined · ${analytics.joinLeave.leaves} left`;
  analyticsVoicePeak.textContent = analytics.voice.sessions
    ? formatAnalyticsHour(analytics.voice.busiest.hour)
    : 'No data';
  analyticsVoiceCaption.textContent = `${analytics.voice.sessions.toLocaleString()} voice joins recorded`;
  analyticsMailboxReactions.textContent = analytics.mailbox.engagement.available
    ? analytics.mailbox.engagement.reactions.toLocaleString()
    : 'Unavailable';
  analyticsMailboxCaption.textContent = `${analytics.mailbox.published} published · ${analytics.mailbox.failed} failed`;
  analyticsGrowthTotal.textContent = `${netGrowth >= 0 ? '+' : ''}${netGrowth} net`;
  analyticsModerationTotal.textContent = `${analytics.moderation.total} cases`;
  analyticsPresenceStatus.textContent = analytics.members.presenceAvailable ? 'Presence connected' : 'Presence intent off';
  analyticsPresenceStatus.classList.toggle('ready', analytics.members.presenceAvailable);
  analyticsMailboxStatus.textContent = analytics.mailbox.engagement.available ? 'Reactions connected' : 'History unavailable';
  analyticsMailboxStatus.classList.toggle('ready', analytics.mailbox.engagement.available);

  renderAnalyticsGrowthChart(analytics.joinLeave.daily);
  renderAnalyticsVoiceChart(analytics.voice.hours);
  renderAnalyticsModeration(analytics.moderation);
  renderAnalyticsBreakdown(analyticsMemberBreakdown, [
    ['fa-users', 'Total members', analytics.members.total],
    ['fa-circle', 'Online now', analytics.members.presenceAvailable ? analytics.members.online : 'Intent off'],
    ['fa-headphones', 'In voice now', analytics.members.inVoice],
    ['fa-bolt', `Active in ${analytics.days} days`, analytics.members.activeInRange],
  ]);
  renderAnalyticsBreakdown(analyticsMailboxBreakdown, [
    ['fa-paper-plane', 'Published', analytics.mailbox.published],
    ['fa-calendar-check', 'Scheduled', analytics.mailbox.scheduled],
    ['fa-triangle-exclamation', 'Failed', analytics.mailbox.failed],
    ['fa-heart', 'Reacted posts', analytics.mailbox.engagement.available
      ? analytics.mailbox.engagement.reactedMessages
      : 'Unavailable'],
  ]);
}

function renderAnalyticsGrowthChart(daily) {
  analyticsGrowthChart.replaceChildren();
  const maximum = Math.max(1, ...daily.flatMap((item) => [item.joins, item.leaves]));
  const labelInterval = Math.max(1, Math.ceil(daily.length / 8));

  daily.forEach((day, index) => {
    const group = document.createElement('div');
    const bars = document.createElement('div');
    const join = document.createElement('span');
    const leave = document.createElement('span');
    const label = document.createElement('small');

    group.className = 'analytics-day-group';
    bars.className = 'analytics-day-bars';
    join.className = 'join-bar';
    leave.className = 'leave-bar';
    join.style.height = `${day.joins ? Math.max(7, day.joins / maximum * 100) : 2}%`;
    leave.style.height = `${day.leaves ? Math.max(7, day.leaves / maximum * 100) : 2}%`;
    join.title = `${day.date}: ${day.joins} joins`;
    leave.title = `${day.date}: ${day.leaves} leaves`;
    const last = daily.length - 1;
    label.textContent = index === last || (index % labelInterval === 0 && last - index >= labelInterval / 2)
      ? new Date(`${day.date}T12:00:00`).toLocaleDateString([], { month: 'short', day: 'numeric' })
      : '';
    bars.append(join, leave);
    group.append(bars, label);
    analyticsGrowthChart.append(group);
  });
}

function renderAnalyticsVoiceChart(hours) {
  analyticsVoiceChart.replaceChildren();
  const maximum = Math.max(1, ...hours.map((item) => item.count));

  for (const hour of hours) {
    const group = document.createElement('div');
    const bar = document.createElement('span');
    const label = document.createElement('small');

    group.className = 'analytics-hour-group';
    bar.style.height = `${hour.count ? Math.max(6, hour.count / maximum * 100) : 2}%`;
    bar.title = `${formatAnalyticsHour(hour.hour)}: ${hour.count} joins`;
    label.textContent = hour.hour % 3 === 0 ? String(hour.hour).padStart(2, '0') : '';
    group.append(bar, label);
    analyticsVoiceChart.append(group);
  }
}

function renderAnalyticsModeration(moderation) {
  analyticsModerationPatterns.replaceChildren();
  const maximum = Math.max(1, ...moderation.actions.map((item) => item.count));

  for (const item of moderation.actions) {
    const row = document.createElement('div');
    const heading = document.createElement('div');
    const label = document.createElement('span');
    const count = document.createElement('strong');
    const track = document.createElement('span');
    const bar = document.createElement('span');

    row.className = 'analytics-pattern-row';
    label.textContent = capitalizeDashboardText(item.action);
    count.textContent = item.count.toLocaleString();
    track.className = 'analytics-pattern-track';
    bar.style.width = `${item.count / maximum * 100}%`;
    heading.append(label, count);
    track.append(bar);
    row.append(heading, track);
    analyticsModerationPatterns.append(row);
  }

  const note = document.createElement('p');
  note.className = 'analytics-pattern-note';
  note.textContent = `${moderation.repeatMembers} repeat members · ${moderation.activeCases} active cases overall`;
  analyticsModerationPatterns.append(note);
}

function renderAnalyticsBreakdown(container, values) {
  container.replaceChildren();

  for (const [iconName, label, value] of values) {
    const card = document.createElement('article');
    card.innerHTML = `<i class="fa-solid ${iconName}" aria-hidden="true"></i>`;
    const copy = document.createElement('span');
    const small = document.createElement('small');
    const strong = document.createElement('strong');
    small.textContent = label;
    strong.textContent = typeof value === 'number' ? value.toLocaleString() : value;
    copy.append(small, strong);
    card.append(copy);
    container.append(card);
  }
}

function formatAnalyticsHour(hour) {
  return new Date(2026, 0, 1, Number(hour) || 0).toLocaleTimeString([], {
    hour: 'numeric',
  });
}

async function loadCommunityGrowth(showNotification = false) {
  if (!refreshCommunityGrowthButton) {
    return;
  }

  refreshCommunityGrowthButton.disabled = true;

  try {
    const [overview, profilesResult, channelsResult, rolesResult] = await Promise.all([
      api('/api/community-growth'),
      api('/api/community-growth/profiles?limit=100'),
      state.discordChannels.length
        ? Promise.resolve({ channels: state.discordChannels })
        : api('/api/channels').catch(() => ({ channels: [] })),
      state.discordRoles.length
        ? Promise.resolve({ roles: state.discordRoles })
        : api('/api/roles').catch(() => ({ roles: [] })),
    ]);

    state.communityGrowth = overview;
    state.communityGrowthProfiles = Array.isArray(profilesResult.profiles)
      ? profilesResult.profiles
      : [];
    state.discordChannels = Array.isArray(channelsResult.channels)
      ? channelsResult.channels
      : state.discordChannels;
    state.discordRoles = Array.isArray(rolesResult.roles)
      ? rolesResult.roles
      : state.discordRoles;
    renderCommunityGrowth();

    if (state.selectedGrowthProfileId) {
      await loadCommunityGrowthProfile(state.selectedGrowthProfileId, false).catch(() => {
        state.selectedGrowthProfileId = null;
        renderCommunityGrowthProfile(null);
      });
    }

    if (showNotification) {
      setSendStatus('Community Growth refreshed.', 'success');
    }
  } finally {
    refreshCommunityGrowthButton.disabled = false;
  }
}

function renderCommunityGrowth() {
  const growth = state.communityGrowth;

  if (!growth) {
    return;
  }

  growthSystemStatus.textContent = growth.settings.enabled ? 'Growth active' : 'Growth paused';
  growthSystemStatus.classList.toggle('ready', growth.settings.enabled);
  growthSystemStatus.classList.toggle('offline', !growth.settings.enabled);
  growthActiveProfiles.textContent = Number(growth.metrics.activeProfiles || 0).toLocaleString();
  growthProfileCaption.textContent = `${Number(growth.metrics.visibleProfiles || 0).toLocaleString()} public · ${Number(growth.metrics.profiles || 0).toLocaleString()} total`;
  growthSeasonTotal.textContent = Number(growth.metrics.seasonGrowth || 0).toLocaleString();
  growthSeasonCaption.textContent = growth.season.name;
  growthSeasonKudos.textContent = Number(growth.metrics.seasonKudos || 0).toLocaleString();
  growthActivitySeven.textContent = Number(growth.metrics.activity7d || 0).toLocaleString();
  growthSeasonName.textContent = growth.season.name;
  growthSeasonEnd.textContent = `Ends ${formatDateTime(growth.season.endsAt)}`;

  const suggestedEnd = new Date();
  suggestedEnd.setDate(suggestedEnd.getDate() + Number(growth.settings.seasonLengthDays || 90));
  growthNewSeasonEnd.value = suggestedEnd.toISOString().slice(0, 10);

  renderCommunityGrowthTraits();
  renderCommunityGrowthLeaderboard();
  renderCommunityGrowthSettings();
  renderCommunityGrowthActivity();
}

function renderCommunityGrowthTraits() {
  const growth = state.communityGrowth;
  const icons = {
    presence: 'fa-calendar-check',
    spark: 'fa-wand-magic-sparkles',
    support: 'fa-hand-holding-heart',
    community: 'fa-people-group',
    trust: 'fa-shield-heart',
  };

  growthTraitGrid.replaceChildren();

  for (const [trait, details] of Object.entries(growth.traits || {})) {
    const card = document.createElement('article');
    const icon = document.createElement('span');
    const name = document.createElement('strong');
    const description = document.createElement('p');

    card.className = 'growth-trait-card';
    icon.innerHTML = `<i class="fa-solid ${icons[trait] || 'fa-seedling'}" aria-hidden="true"></i>`;
    name.textContent = details.name;
    description.textContent = details.description;
    card.append(icon, name, description);
    growthTraitGrid.append(card);
  }
}

function renderCommunityGrowthLeaderboard() {
  const growth = state.communityGrowth;

  if (!growth) return;

  const trait = growthLeaderboardTrait.value;
  const profiles = [...state.communityGrowthProfiles]
    .filter((profile) => profile.visible)
    .map((profile) => ({
      ...profile,
      leaderboardScore: trait === 'total'
        ? profile.seasonTotal
        : Number(profile.seasonTraits?.[trait] || 0),
    }))
    .filter((profile) => profile.leaderboardScore > 0)
    .sort((left, right) => right.leaderboardScore - left.leaderboardScore || right.seasonTotal - left.seasonTotal)
    .slice(0, 15);

  growthLeaderboardList.replaceChildren();

  if (!growth.settings.publicLeaderboards) {
    growthLeaderboardList.innerHTML = '<div class="growth-empty-state">Public leaderboards are disabled. Staff can still inspect profiles and recognize contributions.</div>';
    return;
  }
  if (!profiles.length) {
    growthLeaderboardList.innerHTML = '<div class="growth-empty-state">The garden is ready. Meaningful participation will appear here.</div>';
    return;
  }

  profiles.forEach((profile, index) => {
    const button = document.createElement('button');
    const rank = document.createElement('span');
    const avatar = createGrowthAvatar(profile);
    const copy = document.createElement('span');
    const name = document.createElement('strong');
    const title = document.createElement('small');
    const score = document.createElement('strong');

    button.type = 'button';
    button.className = 'growth-leader-row';
    button.classList.toggle('is-selected', profile.userId === state.selectedGrowthProfileId);
    button.dataset.growthMemberId = profile.userId;
    rank.className = 'growth-leader-rank';
    rank.textContent = String(index + 1).padStart(2, '0');
    copy.className = 'growth-leader-copy';
    name.textContent = profile.displayName;
    title.textContent = `${profile.stage.name} · ${profile.title}`;
    score.className = 'growth-leader-score';
    score.textContent = profile.leaderboardScore.toLocaleString();
    copy.append(name, title);
    button.append(rank, avatar, copy, score);
    growthLeaderboardList.append(button);
  });
}

function renderCommunityGrowthSettings() {
  const settings = state.communityGrowth?.settings;

  if (!settings) return;

  growthEnabled.checked = settings.enabled;
  growthMessageEnabled.checked = settings.messageGrowthEnabled;
  growthReactionEnabled.checked = settings.reactionGrowthEnabled;
  growthVoiceEnabled.checked = settings.voiceGrowthEnabled;
  growthKudosEnabled.checked = settings.kudosEnabled;
  growthLeaderboardEnabled.checked = settings.publicLeaderboards;
  growthMinMessageLength.value = settings.minimumMessageLength;
  growthMinUniqueWords.value = settings.minimumUniqueWords;
  growthMessageCooldown.value = settings.messageCooldownSeconds;
  growthMessageDailyLimit.value = settings.messageDailyLimit;
  growthMessageChannelLimit.value = settings.messageChannelDailyLimit;
  growthReactionDailyLimit.value = settings.reactionDailyLimit;
  growthReactionMessageLimit.value = settings.reactionPerMessageLimit;
  growthVoiceMinimum.value = settings.voiceMinimumMinutes;
  growthVoiceDailyLimit.value = settings.voiceDailyLimit;
  growthKudosCooldown.value = settings.kudosPairCooldownDays;
  growthKudosSendLimit.value = settings.kudosDailySendLimit;
  growthKudosReceiveLimit.value = settings.kudosDailyReceiveLimit;
  renderGrowthExclusionPicker(
    'channels',
    state.discordChannels,
    settings.excludedChannelIds,
    (channel) => `#${channel.name}${channel.parentName ? ` · ${channel.parentName}` : ''}`,
  );
  renderGrowthExclusionPicker(
    'roles',
    state.discordRoles,
    settings.excludedRoleIds,
    (role) => `@${role.name}`,
  );
}

function renderGrowthExclusionPicker(type, items, selectedIds, createLabel) {
  const picker = document.querySelector(`[data-growth-exclusion-picker="${type}"]`);
  const list = picker?.querySelector(`[data-growth-picker-list="${type}"]`);

  if (!picker || !list) {
    return;
  }

  const selected = new Set(selectedIds || []);
  const readOnly = state.session?.permissions?.configure === false;

  list.replaceChildren();

  for (const item of items || []) {
    const option = document.createElement('label');
    const input = document.createElement('input');
    const check = document.createElement('span');
    const copy = document.createElement('span');
    const name = document.createElement('strong');
    const stateLabel = document.createElement('small');
    const label = createLabel(item);

    option.className = 'growth-picker-option';
    option.dataset.growthPickerOption = type;
    option.dataset.searchText = `${label} ${item.id}`.toLocaleLowerCase();
    input.type = 'checkbox';
    input.value = item.id;
    input.checked = selected.has(item.id);
    input.disabled = readOnly;
    input.dataset.growthPickerCheckbox = type;
    check.className = 'growth-picker-check';
    check.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
    copy.className = 'growth-picker-option-copy';
    name.textContent = label;
    stateLabel.textContent = input.checked ? 'Excluded from growth' : 'Growth enabled';
    copy.append(name, stateLabel);
    option.classList.toggle('is-selected', input.checked);
    option.append(input, check, copy);
    list.append(option);
  }

  updateGrowthExclusionPicker(type);
}

function handleGrowthExclusionPickerInput(event) {
  if (!event.target.matches('[data-growth-picker-search]')) {
    return;
  }

  updateGrowthExclusionPicker(event.target.dataset.growthPickerSearch);
}

function handleGrowthExclusionPickerChange(event) {
  if (!event.target.matches('[data-growth-picker-checkbox]')) {
    return;
  }

  updateGrowthExclusionPicker(event.target.dataset.growthPickerCheckbox);
}

function handleGrowthExclusionPickerClick(event) {
  const button = event.target.closest('[data-growth-picker-action]');

  if (!button) {
    return;
  }

  const type = button.dataset.growthPicker;
  const picker = document.querySelector(`[data-growth-exclusion-picker="${type}"]`);
  const checkboxes = [...picker.querySelectorAll('[data-growth-picker-checkbox]')];

  if (button.dataset.growthPickerAction === 'select') {
    checkboxes
      .filter((checkbox) => !checkbox.closest('[data-growth-picker-option]').hidden)
      .forEach((checkbox) => {
        checkbox.checked = true;
      });
  } else {
    checkboxes.forEach((checkbox) => {
      checkbox.checked = false;
    });
  }

  updateGrowthExclusionPicker(type);
}

function updateGrowthExclusionPicker(type) {
  const picker = document.querySelector(`[data-growth-exclusion-picker="${type}"]`);

  if (!picker) {
    return;
  }

  const search = picker.querySelector(`[data-growth-picker-search="${type}"]`);
  const count = picker.querySelector(`#growth-excluded-${type === 'channels' ? 'channel' : 'role'}-count`);
  const empty = picker.querySelector(`[data-growth-picker-empty="${type}"]`);
  const selectButton = picker.querySelector('[data-growth-picker-action="select"]');
  const clearButton = picker.querySelector('[data-growth-picker-action="clear"]');
  const query = search.value.trim().toLocaleLowerCase();
  const options = [...picker.querySelectorAll('[data-growth-picker-option]')];
  let visibleCount = 0;
  let visibleUncheckedCount = 0;
  let selectedCount = 0;

  for (const option of options) {
    const checkbox = option.querySelector('[data-growth-picker-checkbox]');
    const visible = !query || option.dataset.searchText.includes(query);

    option.hidden = !visible;
    option.classList.toggle('is-selected', checkbox.checked);
    option.querySelector('small').textContent = checkbox.checked
      ? 'Excluded from growth'
      : 'Growth enabled';
    if (visible) {
      visibleCount += 1;
      if (!checkbox.checked) visibleUncheckedCount += 1;
    }
    if (checkbox.checked) selectedCount += 1;
  }

  count.textContent = `${selectedCount} excluded`;
  count.classList.toggle('has-selection', selectedCount > 0);
  empty.hidden = visibleCount > 0;
  selectButton.disabled = visibleUncheckedCount === 0 || state.session?.permissions?.configure === false;
  clearButton.disabled = selectedCount === 0 || state.session?.permissions?.configure === false;
  selectButton.textContent = query ? `Select ${visibleCount} shown` : 'Select all';
}

function renderCommunityGrowthActivity() {
  const activity = state.communityGrowth?.recentActivity || [];
  const icons = {
    message: 'fa-message',
    reaction: 'fa-heart',
    voice: 'fa-headphones',
    kudos: 'fa-hand-holding-heart',
    'good-standing': 'fa-shield-heart',
    'staff-recognition': 'fa-award',
    season: 'fa-calendar-star',
    settings: 'fa-sliders',
  };

  growthRecentActivity.replaceChildren();

  if (!activity.length) {
    growthRecentActivity.innerHTML = '<div class="growth-empty-state">Meaningful growth moments will settle here.</div>';
    return;
  }

  for (const item of activity.slice(0, 12)) {
    const row = document.createElement('article');
    const icon = document.createElement('span');
    const copy = document.createElement('div');
    const name = document.createElement('strong');
    const summary = document.createElement('small');
    const time = document.createElement('time');

    row.className = 'growth-activity-item';
    icon.innerHTML = `<i class="fa-solid ${icons[item.type] || 'fa-seedling'}" aria-hidden="true"></i>`;
    name.textContent = item.displayName || 'Community';
    summary.textContent = item.points
      ? `+${item.points} ${capitalizeDashboardText(item.trait)} · ${item.summary}`
      : item.summary;
    time.dateTime = item.createdAt;
    time.textContent = formatDateTime(item.createdAt);
    copy.append(name, summary);
    row.append(icon, copy, time);
    growthRecentActivity.append(row);
  }
}

async function handleCommunityGrowthProfileSearch(event) {
  event.preventDefault();
  const query = growthProfileSearchInput.value.trim();

  if (query.length < 2) {
    setSendStatus('Use at least two characters to search growth profiles.', 'error');
    return;
  }

  const result = await api(`/api/community-growth/profiles?query=${encodeURIComponent(query)}&limit=20`);

  renderCommunityGrowthSearchResults(result.profiles || []);
}

function renderCommunityGrowthSearchResults(profiles) {
  growthProfileSearchResults.replaceChildren();

  if (!profiles.length) {
    growthProfileSearchResults.innerHTML = '<div class="growth-empty-state">No matching growth profiles found.</div>';
    return;
  }

  for (const profile of profiles) {
    const button = document.createElement('button');
    const name = document.createElement('strong');
    const detail = document.createElement('span');

    button.type = 'button';
    button.className = 'growth-search-result';
    button.dataset.growthMemberId = profile.userId;
    name.textContent = profile.displayName;
    detail.textContent = `${profile.stage.name} · ${profile.seasonTotal} this season${profile.visible ? '' : ' · Private'}`;
    button.append(name, detail);
    growthProfileSearchResults.append(button);
  }
}

function handleCommunityGrowthProfileClick(event) {
  const button = event.target.closest('[data-growth-member-id]');

  if (!button) return;

  loadCommunityGrowthProfile(button.dataset.growthMemberId, true)
    .catch((error) => setSendStatus(error.message, 'error'));
}

async function loadCommunityGrowthProfile(memberId, scrollIntoView = false) {
  const result = await api(`/api/community-growth/profiles/${encodeURIComponent(memberId)}`);

  state.selectedGrowthProfileId = result.profile.userId;
  renderCommunityGrowthProfile(result.profile);
  renderCommunityGrowthLeaderboard();
  growthRecognitionMember.value = result.profile.userId;

  if (scrollIntoView && window.innerWidth < 1180) {
    growthProfileContent.closest('.growth-profile-panel')?.scrollIntoView({
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
      block: 'start',
    });
  }
}

function renderCommunityGrowthProfile(profile) {
  growthProfileEmpty.hidden = Boolean(profile);
  growthProfileContent.hidden = !profile;

  if (!profile) return;

  growthProfileStage.textContent = `${profile.stage.name} · ${profile.season.name}`;
  growthProfileName.textContent = profile.displayName;
  growthProfileTitle.textContent = `@${profile.username} · ${profile.title}`;
  growthProfileVisibility.textContent = profile.visible ? 'Public' : 'Private';
  growthProfileVisibility.classList.toggle('ready', profile.visible);
  growthProfileVisibility.classList.toggle('offline', !profile.visible);
  growthProfileBio.textContent = profile.bio || 'No profile bio yet.';
  growthProfileLifetime.textContent = profile.total.toLocaleString();
  growthProfileSeason.textContent = profile.seasonTotal.toLocaleString();
  growthProfileKudos.textContent = profile.kudosReceived.toLocaleString();
  growthProfileBadgeCount.textContent = profile.badges.length.toLocaleString();
  growthProfileAvatar.hidden = !profile.avatarUrl;
  growthProfileAvatarFallback.hidden = Boolean(profile.avatarUrl);

  if (profile.avatarUrl) {
    growthProfileAvatar.src = profile.avatarUrl;
    growthProfileAvatar.alt = `${profile.displayName}'s avatar`;
  } else {
    growthProfileAvatar.removeAttribute('src');
  }

  const maximum = Math.max(10, ...Object.values(profile.traits));
  growthProfileTraits.replaceChildren();

  for (const [trait, score] of Object.entries(profile.traits)) {
    const row = document.createElement('div');
    const label = document.createElement('span');
    const track = document.createElement('span');
    const bar = document.createElement('i');
    const value = document.createElement('strong');

    row.className = 'growth-profile-trait';
    label.textContent = capitalizeDashboardText(trait);
    track.className = 'growth-trait-track';
    bar.style.width = `${Math.max(2, score / maximum * 100)}%`;
    value.textContent = `${score} · ${profile.seasonTraits[trait]} season`;
    track.append(bar);
    row.append(label, track, value);
    growthProfileTraits.append(row);
  }

  growthProfileBadges.replaceChildren();

  if (!profile.badges.length) {
    growthProfileBadges.innerHTML = '<span class="muted">No achievements yet.</span>';
  } else {
    for (const badge of profile.badges) {
      const item = document.createElement('span');

      item.className = 'growth-badge';
      item.title = badge.description;
      item.innerHTML = '<i class="fa-solid fa-award" aria-hidden="true"></i>';
      item.append(document.createTextNode(badge.name));
      growthProfileBadges.append(item);
    }
  }
}

function createGrowthAvatar(profile) {
  if (profile.avatarUrl) {
    const image = document.createElement('img');

    image.className = 'growth-leader-avatar';
    image.src = profile.avatarUrl;
    image.alt = '';
    return image;
  }

  const fallback = document.createElement('span');

  fallback.className = 'growth-leader-avatar';
  fallback.innerHTML = '<i class="fa-solid fa-user" aria-hidden="true"></i>';
  return fallback;
}

async function handleCommunityGrowthSettingsSave(event) {
  event.preventDefault();

  const settings = {
    enabled: growthEnabled.checked,
    messageGrowthEnabled: growthMessageEnabled.checked,
    reactionGrowthEnabled: growthReactionEnabled.checked,
    voiceGrowthEnabled: growthVoiceEnabled.checked,
    kudosEnabled: growthKudosEnabled.checked,
    publicLeaderboards: growthLeaderboardEnabled.checked,
    minimumMessageLength: Number(growthMinMessageLength.value),
    minimumUniqueWords: Number(growthMinUniqueWords.value),
    messageCooldownSeconds: Number(growthMessageCooldown.value),
    messageDailyLimit: Number(growthMessageDailyLimit.value),
    messageChannelDailyLimit: Number(growthMessageChannelLimit.value),
    reactionDailyLimit: Number(growthReactionDailyLimit.value),
    reactionPerMessageLimit: Number(growthReactionMessageLimit.value),
    voiceMinimumMinutes: Number(growthVoiceMinimum.value),
    voiceDailyLimit: Number(growthVoiceDailyLimit.value),
    kudosPairCooldownDays: Number(growthKudosCooldown.value),
    kudosDailySendLimit: Number(growthKudosSendLimit.value),
    kudosDailyReceiveLimit: Number(growthKudosReceiveLimit.value),
    excludedChannelIds: getGrowthExclusionValues('channels'),
    excludedRoleIds: getGrowthExclusionValues('roles'),
  };

  const result = await api('/api/community-growth/settings', {
    method: 'PUT',
    body: { settings },
  });

  state.communityGrowth = result;
  renderCommunityGrowth();
  growthSettingsStatus.textContent = `Saved ${formatDateTime(new Date())}. New scoring uses these guardrails immediately.`;
  setSendStatus('Community Growth settings saved.', 'success');
}

async function handleCommunityGrowthRecognition(event) {
  event.preventDefault();
  const memberId = growthRecognitionMember.value.trim();

  if (!/^\d{17,20}$/.test(memberId)) {
    setSendStatus('Enter a valid Discord member ID for recognition.', 'error');
    return;
  }

  const result = await api(
    `/api/community-growth/profiles/${encodeURIComponent(memberId)}/recognition`,
    {
      method: 'POST',
      body: {
        trait: growthRecognitionTrait.value,
        points: Number(growthRecognitionPoints.value),
        badgeId: growthRecognitionBadge.value,
        reason: growthRecognitionReason.value.trim(),
      },
    },
  );

  state.communityGrowth = result;
  state.selectedGrowthProfileId = result.profile.userId;
  state.communityGrowthProfiles = state.communityGrowthProfiles
    .filter((profile) => profile.userId !== result.profile.userId)
    .concat(result.profile);
  renderCommunityGrowth();
  renderCommunityGrowthProfile(result.profile);
  growthRecognitionReason.value = '';
  growthRecognitionBadge.value = '';
  setSendStatus(`Recognition granted to ${result.profile.displayName}.`, 'success');
}

async function handleCommunityGrowthSeasonStart(event) {
  event.preventDefault();
  const name = growthNewSeasonName.value.trim();
  const endsAt = growthNewSeasonEnd.value
    ? new Date(`${growthNewSeasonEnd.value}T23:59:59`).toISOString()
    : null;

  if (!window.confirm(`Start “${name}”? Current seasonal scores will reset, while lifetime growth and achievements remain.`)) {
    return;
  }

  const result = await api('/api/community-growth/season', {
    method: 'POST',
    body: { name, endsAt },
  });

  state.communityGrowth = result;
  state.communityGrowthProfiles = state.communityGrowthProfiles.map((profile) => ({
    ...profile,
    season: result.season,
    seasonTotal: 0,
    seasonTraits: Object.fromEntries(Object.keys(profile.seasonTraits || {}).map((trait) => [trait, 0])),
  }));
  state.selectedGrowthProfileId = null;
  renderCommunityGrowth();
  renderCommunityGrowthProfile(null);
  growthNewSeasonName.value = '';
  setSendStatus(`${result.season.name} is now active.`, 'success');
}

function getGrowthExclusionValues(type) {
  const picker = document.querySelector(`[data-growth-exclusion-picker="${type}"]`);

  return [...picker.querySelectorAll('[data-growth-picker-checkbox]:checked')]
    .map((checkbox) => checkbox.value);
}

function startDashboardNotifications() {
  if (state.notificationTimer) {
    return;
  }

  restoreNotificationCenter();
  state.notificationInitialLoad = true;
  state.notificationCursor = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  state.seenNotifications = new Set(state.notifications.map((item) => item.id));
  renderNotificationCenter();
  window.setTimeout(() => pollDashboardNotifications().catch(() => null), 1500);
  state.notificationTimer = window.setInterval(() => {
    if (!document.hidden && !dashboardView.hidden) {
      pollDashboardNotifications().catch(() => null);
    }
  }, 10000);
}

function stopDashboardNotifications() {
  if (state.notificationTimer) {
    window.clearInterval(state.notificationTimer);
  }

  state.notificationTimer = null;
  state.notificationCursor = null;
}

async function pollDashboardNotifications() {
  if (!state.notificationCursor) {
    return;
  }

  const result = await api(
    `/api/dashboard-notifications?after=${encodeURIComponent(state.notificationCursor)}`,
  );
  state.notificationCursor = result.generatedAt || new Date().toISOString();

  const incoming = result.notifications || [];
  const seenBefore = state.seenNotifications.size;

  for (const notification of incoming) {
    if (state.seenNotifications.has(notification.id)) {
      continue;
    }

    // A stuck source repeats every poll; toast the first occurrence only, the inbox keeps the rest.
    const isRepeat = state.notifications.some(
      (item) => getNotificationKey(item) === getNotificationKey(notification),
    );

    state.seenNotifications.add(notification.id);
    state.notifications.unshift(notification);

    if (!state.notificationInitialLoad && !isRepeat) {
      showDashboardNotification(notification);
    }
  }

  state.notificationInitialLoad = false;
  if (state.seenNotifications.size === seenBefore) return;
  state.notifications = state.notifications
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
    .slice(0, 100);
  persistNotificationCenter();
  renderNotificationCenter();
}

function showDashboardNotification(notification) {
  const toast = document.createElement('section');
  const icon = document.createElement('span');
  const copy = document.createElement('div');
  const title = document.createElement('strong');
  const message = document.createElement('p');
  const actions = document.createElement('div');
  const open = document.createElement('button');
  const close = document.createElement('button');

  toast.className = `toast live-notification ${notification.type || 'info'}`;
  toast.setAttribute('role', 'status');
  icon.className = 'live-notification-icon';
  icon.innerHTML = `<i class="fa-solid ${getNotificationIcon(notification.type)}" aria-hidden="true"></i>`;
  title.textContent = notification.title;
  message.textContent = notification.message;
  copy.append(title, message);
  actions.className = 'live-notification-actions';
  open.type = 'button';
  open.className = 'secondary';
  open.textContent = 'Take a look';
  open.addEventListener('click', () => {
    setActiveTab(notification.tab || 'overview');
    dismissToast(toast);

    if (notification.type === 'error') {
      revealHealthErrors();
    }
  });
  close.type = 'button';
  close.className = 'toast-close';
  close.setAttribute('aria-label', 'Dismiss notification');
  close.textContent = 'Close';
  close.addEventListener('click', () => dismissToast(toast));
  actions.append(open);
  toast.append(icon, copy, actions, close);
  toastRegion.append(toast);
  window.setTimeout(() => dismissToast(toast), notification.type === 'error' ? 12000 : 9000);
}

function getNotificationIcon(type) {
  return {
    case: 'fa-shield-halved',
    mailbox: 'fa-envelope-open-text',
    error: 'fa-triangle-exclamation',
    joins: 'fa-user-group',
  }[type] || 'fa-bell';
}

function openNotificationCenter() {
  closeOverviewCommandPalette();
  notificationCenter.inert = false;
  dashboardView.inert = true;
  notificationTrigger.setAttribute('aria-expanded', 'true');
  document.body.classList.add('notification-center-open');
  renderNotificationCenter();
  notificationCenter.querySelector('.notification-drawer [data-notification-close]').focus({ preventScroll: true });
}

function closeNotificationCenter() {
  if (notificationCenter.inert) {
    return;
  }

  notificationCenter.inert = true;
  dashboardView.inert = false;
  notificationTrigger.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('notification-center-open');
  notificationTrigger.focus({ preventScroll: true });
}

function handleNotificationCenterClick(event) {
  const action = event.target.closest('[data-notification-id]');

  if (!action) {
    return;
  }

  const notification = state.notifications.find((item) => item.id === action.dataset.notificationId);

  if (!notification) {
    return;
  }

  // Reading a collapsed row clears every repeat behind it, not just the newest.
  for (const id of (action.dataset.notificationIds || notification.id).split(' ')) {
    state.readNotifications.add(id);
  }

  persistNotificationCenter();
  renderNotificationCenter();
  setActiveTab(notification.tab || 'overview');
  closeNotificationCenter();

  // Take the reader directly to the relevant health entry.
  if (notification.type === 'error') {
    revealHealthErrors();
  }
}

function revealHealthErrors() {
  setActiveTab('config');
  setConfigSection('diagnostics');

  if (overviewHealth) {
    overviewHealth.open = true;
  }

  window.requestAnimationFrame(() => {
    healthErrorList.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'center' });
    healthErrorList.classList.add('is-flagged');
    window.setTimeout(() => healthErrorList.classList.remove('is-flagged'), 1800);
  });
}

function markAllNotificationsRead() {
  state.notifications.forEach((notification) => state.readNotifications.add(notification.id));
  persistNotificationCenter();
  renderNotificationCenter();
}

// A stuck error source (a dead YouTube feed, a failing webhook) re-reports on every poll, so
// the inbox fills with the same line dozens of times. Identical notifications collapse into
// one row carrying a repeat count and the most recent timestamp.
function getNotificationKey(notification) {
  return `${notification.type || 'info'}|${notification.title}|${notification.message}`;
}

function groupNotifications(notifications) {
  const groups = new Map();

  for (const notification of notifications) {
    const key = getNotificationKey(notification);
    const existing = groups.get(key);

    if (existing) {
      existing.count += 1;
      existing.ids.push(notification.id);
      existing.firstAt = notification.createdAt;
    } else {
      groups.set(key, {
        ...notification,
        count: 1,
        ids: [notification.id],
        firstAt: notification.createdAt,
      });
    }
  }

  return [...groups.values()];
}

function renderNotificationCenter() {
  if (!notificationCenterList) {
    return;
  }

  // Counted by group, so the badge matches the number of rows actually shown.
  const groups = groupNotifications(state.notifications);
  const unread = groups.filter((group) => group.ids.some((id) => !state.readNotifications.has(id)));

  notificationBadge.hidden = unread.length === 0;
  notificationBadge.textContent = unread.length > 99 ? '99+' : String(unread.length);
  notificationCenterSummary.textContent = unread.length
    ? `${unread.length} unread notification${unread.length === 1 ? '' : 's'}`
    : 'You are all caught up';
  markNotificationsReadButton.disabled = unread.length === 0;
  notificationCenterList.replaceChildren();

  if (state.notifications.length === 0) {
    notificationCenterList.innerHTML = `
      <div class="notification-center-empty">
        <span><i class="fa-solid fa-mug-hot" aria-hidden="true"></i></span>
        <strong>The room is quiet</strong>
        <p>Cases, publishing failures, bot errors, and unusual activity will collect here.</p>
      </div>
    `;
    return;
  }

  for (const group of groups) {
    const button = document.createElement('button');
    const isUnread = group.ids.some((id) => !state.readNotifications.has(id));
    const repeat = group.count > 1
      ? `<span class="notification-repeat">×${group.count}</span>`
      : '';
    const meta = group.count > 1
      ? `Latest ${formatDateTime(group.createdAt)} · since ${formatDateTime(group.firstAt)}`
      : formatDateTime(group.createdAt);

    button.type = 'button';
    button.className = `notification-center-item ${group.type || 'info'}${isUnread ? ' unread' : ''}`;
    button.dataset.notificationId = group.id;
    button.dataset.notificationIds = group.ids.join(' ');
    button.innerHTML = `
      <span class="notification-center-icon"><i class="fa-solid ${getNotificationIcon(group.type)}" aria-hidden="true"></i></span>
      <span class="notification-center-copy">
        <strong>${escapeHtml(group.title)}${repeat}</strong>
        <span>${escapeHtml(group.message)}</span>
        <small>${escapeHtml(meta)}</small>
      </span>
      <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
    `;
    notificationCenterList.append(button);
  }
}

function restoreNotificationCenter() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(notificationStorageKey) || '[]');
    const read = JSON.parse(window.localStorage.getItem(notificationReadStorageKey) || '[]');

    state.notifications = Array.isArray(saved) ? saved.slice(0, 100) : [];
    state.readNotifications = new Set(Array.isArray(read) ? read : []);
  } catch {
    state.notifications = [];
    state.readNotifications = new Set();
  }
}

function persistNotificationCenter() {
  try {
    window.localStorage.setItem(notificationStorageKey, JSON.stringify(state.notifications.slice(0, 100)));
    window.localStorage.setItem(notificationReadStorageKey, JSON.stringify([...state.readNotifications].slice(-500)));
  } catch {
    // The live in-memory notification center remains available when storage is blocked.
  }
}

async function loadDiscordChannels(force = false) {
  if (state.discordChannelsLoading || (state.discordChannelsLoaded && !force)) {
    return;
  }

  state.discordChannelsLoading = true;

  try {
    const result = await api('/api/channels');

    state.discordChannels = Array.isArray(result.channels) ? result.channels : [];
    state.discordChannelDefaults = result.defaults || {};
    state.discordChannelsLoaded = true;
    state.discordChannelsError = '';
    renderDiscordChannelSelects();
  } catch (error) {
    state.discordChannels = [];
    state.discordChannelsError = error.message;
    renderDiscordChannelSelects();
    throw error;
  } finally {
    state.discordChannelsLoading = false;
  }
}

function renderDiscordChannelSelects() {
  const definitions = [
    [channelInput, ''],
    [mailboxChannelInput, state.discordChannelDefaults.mailbox || ''],
    [welcomeChannelIdInput, state.discordChannelDefaults.welcome || ''],
    [
      liveChannelIdInput,
      state.activeEmbedBuilder === 'youtube'
        ? state.discordChannelDefaults.youtube || ''
        : state.discordChannelDefaults.stream || '',
    ],
  ];

  for (const [select, defaultValue] of definitions) {
    renderDiscordChannelSelect(select, select.value || defaultValue);
  }

  updateMailboxDestination();
}

function renderDiscordChannelSelect(select, selectedValue = '') {
  if (!select) {
    return;
  }

  const placeholder = document.createElement('option');

  placeholder.value = '';
  placeholder.textContent = state.discordChannels.length
    ? 'Select a Discord channel…'
    : state.discordChannelsError
      ? 'Could not load Discord channels'
      : 'No writable Discord channels found';
  select.replaceChildren(placeholder);

  const groups = new Map();

  for (const channel of state.discordChannels) {
    const groupName = channel.parentName || 'Server channels';

    if (!groups.has(groupName)) {
      groups.set(groupName, []);
    }

    groups.get(groupName).push(channel);
  }

  for (const [groupName, channels] of groups) {
    const group = document.createElement('optgroup');

    group.label = groupName;

    for (const channel of channels) {
      const option = document.createElement('option');

      option.value = channel.id;
      option.textContent = `# ${channel.name}`;
      group.append(option);
    }

    select.append(group);
  }

  select.disabled = state.discordChannels.length === 0;
  setChannelSelectValue(select, selectedValue);
  updateChannelSelectAppearance(select);
}

function setChannelSelectValue(select, channelId) {
  if (!select) {
    return;
  }

  const value = String(channelId || '').trim();

  if (!value) {
    select.value = '';
    updateChannelSelectAppearance(select);
    return;
  }

  if (![...select.options].some((option) => option.value === value)) {
    const unavailable = document.createElement('option');

    unavailable.value = value;
    unavailable.textContent = `Unavailable channel · ${value}`;
    unavailable.dataset.unavailable = 'true';
    select.append(unavailable);
  }

  select.value = value;
  select.disabled = false;
  updateChannelSelectAppearance(select);
}

function updateChannelSelectAppearance(select) {
  const shell = select?.closest('.cozy-channel-select');

  if (!shell) {
    return;
  }

  const selectedOption = select.selectedOptions?.[0];

  shell.classList.toggle('has-value', Boolean(select.value));
  shell.classList.toggle('has-unavailable-value', selectedOption?.dataset.unavailable === 'true');
  shell.classList.toggle('is-disabled', select.disabled);
}

function getDiscordChannelLabel(channelId) {
  const channel = state.discordChannels.find((item) => item.id === String(channelId || ''));
  return channel ? `#${channel.name}` : channelId ? `channel ${channelId}` : 'no channel selected';
}

function updateMailboxDestination() {
  if (!mailboxDestination) {
    return;
  }

  mailboxDestination.textContent = mailboxChannelInput?.value
    ? getDiscordChannelLabel(mailboxChannelInput.value)
    : 'Choose a channel';
}

function setGuildName(guildName) {
  const name = String(guildName || '').trim();

  if (!name) {
    return;
  }

  state.guildName = name;
  guildNameElements.forEach((element) => {
    element.textContent = name;
  });

}

function setGuildIdentity(ping) {
  if (!ping) {
    return;
  }

  const count = Number(ping.guildMemberCount);
  if (Number.isFinite(count) && count > 0) {
    const label = `Members: ${count.toLocaleString()}`;
    document.querySelectorAll('[data-guild-members]').forEach((element) => {
      element.textContent = label;
    });
  }

  if (ping.guildIconUrl) {
    document.querySelectorAll('[data-guild-icon]').forEach((image) => {
      image.src = ping.guildIconUrl;
    });
  }
}

async function refreshServerRail() {
  const session = state.session;
  const previousIdentity = state.botIdentity;
  if (!session || dashboardView.hidden || document.hidden || serverRailRefreshPending
      || Date.now() - serverRailLastRefreshAt < 2000) return;
  serverRailRefreshPending = true;
  serverRailLastRefreshAt = Date.now();
  try {
    const latest = await api('/api/session', { recoverSession: false });
    if (state.session !== session || latest.guildId !== session.guildId) return;
    // Keep a second tab in sync without replacing the editor's draft or a newer save.
    if (!state.botProfileBusy && state.botIdentity === previousIdentity) {
      if (latest.botIdentity?.displayName !== session.botIdentity?.displayName
          || latest.botIdentity?.avatarUrl !== session.botIdentity?.avatarUrl) {
        session.botIdentity = latest.botIdentity;
        renderBotIdentity(latest.botIdentity);
        updatePreview();
      }
      setBotStatus(latest.botReady, latest.tag);
    }
    if (JSON.stringify(latest.guilds) !== JSON.stringify(session.guilds)) {
      session.guilds = latest.guilds;
      renderServerRail(session);
    }
  } catch {
    // A temporary connection failure can retry on the next focus or polling tick.
  } finally {
    serverRailRefreshPending = false;
  }
}

// A short rail can show floating tooltips. A long rail needs to scroll inside
// its column, so use the browser's tooltip outside the clipping boundary.
function updateServerRailOverflow() {
  const rail = document.querySelector('.server-rail');
  if (!rail.clientHeight) return;
  const overflow = rail.scrollHeight > rail.clientHeight + 1;
  rail.classList.toggle('is-scrollable', overflow);
  for (const control of rail.querySelectorAll('button, a')) {
    if (overflow) control.title = control.getAttribute('aria-label');
    else control.removeAttribute('title');
  }
  if (overflow) {
    const active = rail.querySelector('.is-active');
    if (active) rail.scrollTop = active.offsetTop - rail.clientHeight / 2;
  }
}

function renderServerRail(session) {
  const list = document.getElementById('server-rail-list');
  list.replaceChildren(...(session.guilds || []).map((guild) => {
    const wrap = document.createElement('div');
    wrap.className = 'server-rail-switcher-wrap';
    const active = guild.id === session.guildId;
    wrap.classList.toggle('is-active', active);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'server-rail-server';
    button.setAttribute('aria-label', guild.name);
    button.setAttribute('aria-pressed', String(active));
    if (guild.iconUrl) {
      const icon = document.createElement('img');
      icon.src = guild.iconUrl;
      icon.alt = '';
      button.append(icon);
    } else {
      const initials = document.createElement('span');
      initials.className = 'server-rail-initials';
      initials.textContent = guild.name.trim().split(/\s+/).slice(0, 2).map((word) => Array.from(word)[0]).join('').toUpperCase();
      initials.setAttribute('aria-hidden', 'true');
      button.append(initials);
    }
    const tooltip = document.createElement('span');
    tooltip.className = 'server-rail-tooltip';
    tooltip.setAttribute('aria-hidden', 'true');
    tooltip.textContent = guild.name;
    button.append(tooltip);
    button.addEventListener('click', () => {
      if (active) {
        setNavigationOpen(false);
        return;
      }
      if (hasProfileDraft() && !window.confirm(`Discard your unsaved profile changes for ${state.guildName} and switch servers?`)) return;
      window.sessionStorage.setItem(selectedGuildKey, guild.id);
      window.location.reload();
    });
    wrap.append(button);
    return wrap;
  }));
}

function getActiveTab() {
  return getDashboardTabFromLocation()
    || dashboardView.dataset.activeTab
    || readInterfacePreferences().activeTab
    || tabButtons.find((button) => button.getAttribute('aria-selected') === 'true')?.dataset.tab
    || 'overview';
}

function setActiveTab(tab, options = {}) {
  const nextTab = tabPanels.some((panel) => panel.dataset.panel === tab) ? tab : 'overview';
  const primaryTab = workspaceGroupByTab[nextTab] || nextTab;
  const nextRoute = dashboardRouteByTab[nextTab];
  const historyMode = options.history || 'push';

  const previousTab = dashboardView.dataset.activeTab;
  if (dashboardView.classList.contains('navigation-open')) setNavigationOpen(false);
  if (previousTab !== nextTab) {
    closeActivePicker?.();
    closeOverviewCommandPalette();
    closeDetailDrawer('member');
    closeDetailDrawer('case');
  }
  dashboardView.dataset.activeTab = nextTab;
  writeInterfacePreferences({ activeTab: nextTab });

  if (nextRoute && historyMode !== 'none') {
    const currentPath = normalizeDashboardPath(window.location.pathname);
    const method = historyMode === 'replace' || currentPath === nextRoute ? 'replaceState' : 'pushState';

    window.history[method]({ beanDashboardTab: nextTab }, '', nextRoute);
  }

  document.title = `${getDashboardTabLabel(nextTab)} · Bean Dashboard`;
  renderChannelHeader(nextTab);

  for (const button of tabButtons) {
    const isSelected = button.dataset.tab === primaryTab;

    button.setAttribute('aria-selected', String(isSelected));
    button.toggleAttribute('aria-current', isSelected);
  }

  for (const panel of tabPanels) {
    panel.hidden = panel.dataset.panel !== nextTab;
  }

  dashboardView.querySelectorAll('[data-workspace-switcher] [data-tab-link]').forEach((button) => {
    const isSelected = button.dataset.tabLink === nextTab;

    button.classList.toggle('is-current', isSelected);
    button.toggleAttribute('aria-current', isSelected);
  });

  createNavList?.querySelectorAll('[data-tab-link]').forEach((button) => {
    const isSelected = button.dataset.tabLink === nextTab;

    button.classList.toggle('is-current', isSelected);
    button.toggleAttribute('aria-current', isSelected);
  });

  featureNavList?.querySelectorAll('[data-tab-link]').forEach((button) => {
    const isSelected = button.dataset.tabLink === nextTab;

    button.classList.toggle('is-current', isSelected);
    button.toggleAttribute('aria-current', isSelected);
  });

  if (previousTab !== nextTab) {
    positionChannelSelection(!previousTab);
    if (previousTab) animateChannelHeader();
  }

  if (nextTab === 'bot' && !dashboardView.hidden) {
    refreshBotSettings().catch((error) => setSendStatus(error.message, 'error'));
  }

  if (nextTab === 'config' && !dashboardView.hidden) {
    loadDashboardConfiguration(false).catch((error) => setSendStatus(error.message, 'error'));
  }

  if (nextTab === 'live-embed' && !dashboardView.hidden) {
    loadLiveEmbedSettings(false, 'live').catch((error) => setSendStatus(error.message, 'error'));
  }

  if (nextTab === 'welcome-embed' && !dashboardView.hidden) {
    loadJoinRole().catch((error) => { document.getElementById('join-role-status').textContent = error.message; });
    loadWelcomeMessageSettings(false).catch((error) => setSendStatus(error.message, 'error'));
  }

  if (nextTab === 'reaction-roles' && !dashboardView.hidden) {
    loadReactionRoles(false).catch((error) => setSendStatus(error.message, 'error'));
  }

  if (nextTab === 'bean-protection' && !dashboardView.hidden) {
    loadProtection(false).catch((error) => setSendStatus(error.message, 'error'));
  }

  if (nextTab === 'cases' && !dashboardView.hidden) {
    loadModerationCases(false).catch((error) => setSendStatus(error.message, 'error'));
  }

  if (nextTab === 'overview' && !dashboardView.hidden) {
    startOverviewSync();
    Promise.all([
      loadDashboardHealth(false),
      loadActivityFeed(false),
      loadScheduledMailboxPosts(false),
    ]).catch((error) => setSendStatus(error.message, 'error'));
  } else {
    stopOverviewSync();
  }

  if (nextTab === 'members' && !dashboardView.hidden) {
    if (!compactScreen.matches) memberSearchInput.focus({ preventScroll: true });
  }

  if (nextTab === 'analytics' && !dashboardView.hidden) {
    loadDashboardAnalytics(false).catch((error) => setSendStatus(error.message, 'error'));
  }

  if (nextTab === 'community-growth' && !dashboardView.hidden) {
    loadCommunityGrowth(false).catch((error) => setSendStatus(error.message, 'error'));
  }

  if (nextTab === 'mailbox' && !dashboardView.hidden) {
    startMailboxScheduleSync();
    loadScheduledMailboxPosts(false).catch((error) => setSendStatus(error.message, 'error'));
  } else {
    stopMailboxScheduleSync();
  }

  if (nextTab === 'voice-rooms' && !dashboardView.hidden) {
    startVoiceRoomSync();
    loadVoiceRooms(false).catch((error) => setSendStatus(error.message, 'error'));
  } else {
    stopVoiceRoomSync();
  }

  if (nextTab === 'messages' && !dashboardView.hidden) {
    startSavedMessagesSync();
    loadSavedMessages().catch((error) => setSendStatus(error.message, 'error'));
  } else {
    stopSavedMessagesSync();
  }
}

function handleDashboardPopState() {
  if (!state.session || dashboardView.hidden) {
    return;
  }

  const tab = getDashboardTabFromLocation();

  if (tab) {
    setActiveTab(tab, { history: 'none' });
    return;
  }

  setActiveTab(getActiveTab(), { history: 'replace' });
}

function getDashboardTabFromLocation() {
  return dashboardTabByRoute.get(normalizeDashboardPath(window.location.pathname)) || null;
}

function getSafeDashboardPath(value) {
  const normalized = normalizeDashboardPath(value);

  return dashboardTabByRoute.has(normalized) ? normalized : null;
}

function normalizeDashboardPath(value) {
  const path = String(value || '').trim().split(/[?#]/, 1)[0];

  if (!path.startsWith('/') || path.startsWith('//')) {
    return '';
  }

  if (path.length > 1) {
    return path.replace(/\/+$/, '');
  }

  return path;
}

function getDashboardTabLabel(tab) {
  if (tab === 'bot') return 'Bean profile';
  return tabButtons.find((button) => button.dataset.tab === (workspaceGroupByTab[tab] || tab))
    ?.querySelector('.tab-label')?.textContent?.trim()
    || createNavList?.querySelector(`[data-tab-link="${tab}"] span`)?.textContent?.trim()
    || featureNavList?.querySelector(`[data-tab-link="${tab}"] span`)?.textContent?.trim()
    || contextWorkspaceDefinitions.config.items.find((item) => item.tab === tab)?.label
    || 'Dashboard';
}

/* Channel topics, in Bean's voice. Label and icon come from the nav item that owns the
   tab, so only the topic line lives here — renaming a nav entry renames the header too. */
const dashboardTabTopics = {
  overview: 'The room at a glance. What happened, who arrived, what still needs you.',
  members: 'Look someone up. History, cases, and notes, all on one card.',
  'community-growth': 'How the room is filling up, and what Bean can do to help it along.',
  analytics: 'The slower numbers. Trends worth watching over weeks, not minutes.',
  config: 'Channels, roles, and the wiring behind everything Bean does here.',
  bot: 'Customize Bean’s nickname, avatar, banner and bio for this server.',
  messages: 'Write something and send it as Bean. Embeds, plain text, whatever fits.',
  mailbox: 'Updates, news, notices, and everything worth opening.',
  'live-embed': 'Tell the room when you go live. Twitch and YouTube, announced automatically.',
  'welcome-embed': 'The first thing a new member sees. Make it feel like the door was held open.',
  'auto-responder': 'Canned replies for the questions that get asked every single week.',
  cases: 'Warnings, timeouts, and bans. Every call logged, every call reversible.',
  'bean-protection': 'Raid defence and quarantine. Bean watches the door so you do not have to.',
  'invite-moderation': 'Stop other servers advertising in yours. Allow the ones you trust.',
  'audit-logging': 'The paper trail. Who changed what, when, and in which channel.',
  'report-system': 'Let members flag trouble quietly, without a public callout.',
  tickets: 'Private threads for the conversations that should not happen in the open.',
  'reaction-roles': 'Members pick their own roles from a message. No mod needed.',
  'voice-rooms': 'Rooms that appear when someone needs one and vanish when they leave.',
  automations: 'If this happens, do that. The rules that run while you are asleep.',
  backup: 'Snapshots of the server setup, so a bad day is only ever a restore away.',
  giveaways: 'Run a draw, pick a winner, keep it fair.',
  boosts: 'Say thank you to the people keeping the lights on.',
};

/* Every page already ships its own refresh control; rather than maintaining a tab →
   handler map that would drift, the header just drives whichever one the active panel
   owns, and hides itself on the pages that have none. */
function getPanelRefreshButton(tab) {
  return document.querySelector(`[data-panel="${tab}"] [id^="refresh-"]`);
}

function renderChannelHeader(tab) {
  const header = document.querySelector('#channel-header');

  if (!header) {
    return;
  }

  const navIcon = getChannelIcon(tab);

  header.querySelector('#channel-header-icon').className =
    `channel-header-icon ${navIcon || 'fa-solid fa-hashtag'}`;
  header.querySelector('#channel-header-name').textContent = getDashboardTabLabel(tab);
  header.querySelector('#channel-header-topic').textContent = dashboardTabTopics[tab] || '';

  const refresh = header.querySelector('#channel-refresh');

  if (refresh) {
    refresh.hidden = !getPanelRefreshButton(tab);
  }

  const search = header.querySelector('#channel-search');
  const searchInput = header.querySelector('#channel-search-input');
  const searchConfig = getChannelSearchConfig(tab);

  search.hidden = !searchConfig;
  searchInput.placeholder = searchConfig?.placeholder || 'Search';
  searchInput.setAttribute('aria-label', searchInput.placeholder);
  searchInput.value = '';
}

function handleChannelRefresh() {
  const button = getPanelRefreshButton(getActiveTab());
  if (!button || button.disabled) return;
  if (!reducedMotion.matches) {
    const icon = document.querySelector('#channel-refresh i');
    icon.getAnimations().forEach((animation) => animation.cancel());
    icon.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], {
      duration: 480, easing: 'cubic-bezier(.2,.7,.3,1)',
    });
  }
  button.click();
}

function handleChannelSearch(event) {
  event.preventDefault();

  const input = document.querySelector('#channel-search-input');
  const query = input?.value.trim();

  if (!query) {
    return;
  }

  const searchConfig = getChannelSearchConfig(getActiveTab());

  if (!searchConfig) {
    return;
  }

  input.value = '';
  searchConfig.submit(query);
}

function getChannelSearchConfig(tab) {
  if (tab === 'overview' || tab === 'members') {
    return {
      placeholder: 'Search members',
      submit: (query) => {
        setActiveTab('members');
        memberSearchInput.value = query;
        memberSearchForm.requestSubmit();
      },
    };
  }

  if (tab === 'cases') {
    return {
      placeholder: 'Search cases',
      submit: (query) => {
        setActiveTab('cases');
        caseSearchInput.value = query;
        caseSearchInput.dispatchEvent(new Event('input', { bubbles: true }));
      },
    };
  }

  if (tab === 'community-growth') {
    return {
      placeholder: 'Search growth profiles',
      submit: (query) => {
        setActiveTab('community-growth');
        growthProfileSearchInput.value = query;
        growthProfileSearchForm.requestSubmit();
      },
    };
  }

  return null;
}

function getChannelIcon(tab) {
  const icon = dashboardSidebar.querySelector(`[data-tab="${tab}"] i, [data-tab-link="${tab}"] i`);
  return icon?.className || (tab === 'bot' ? 'fa-solid fa-robot' : 'fa-solid fa-hashtag');
}

function openChannelSwitcher(create = false) {
  if (!state.session || dashboardView.inert || dashboardView.hidden) return;
  if (dashboardView.classList.contains('navigation-open')) setNavigationOpen(false);
  closeOverviewCommandPalette();
  closeActivePicker?.();
  const search = switcher.querySelector('input');
  switcher.dataset.mode = create ? 'create' : 'jump';
  const label = create ? 'Create something' : 'Jump to a channel';
  switcher.setAttribute('aria-label', label);
  search.setAttribute('aria-label', label);
  search.placeholder = create ? 'What would you like to create?' : 'Jump to a channel…';
  search.value = '';
  switcher.showModal();
  search.focus({ preventScroll: true });
  search.dispatchEvent(new Event('input'));
}

function getChannelResults(value, mode) {
  const query = value.toLowerCase().trim().replace(/^#/, '');
  const preferred = ['messages', 'mailbox', 'live-embed', 'welcome-embed', 'cases', 'bean-protection', 'members', 'config'];
  const tabs = mode === 'inline' && !query ? preferred : Object.keys(dashboardRouteByTab);
  const items = [];
  for (const tab of tabs) {
    if (dashboardPageLayouts[tab] === 'placeholder') continue;
    if (mode === 'create' && dashboardPageLayouts[tab] !== 'composer') continue;
    const label = getDashboardTabLabel(tab);
    const description = dashboardTabTopics[tab] || '';
    const title = label.toLowerCase();
    if (query && ![title, description.toLowerCase(), tab].some((text) => text.includes(query))) continue;
    const rank = title.startsWith(query) ? 0 : title.includes(query) ? 1 : 2;
    items.push({ tab, label, description, rank });
  }
  items.sort((a, b) => a.rank - b.rank);
  return mode === 'inline' ? items.slice(0, 8) : items;
}

function bindChannelSearch(input, list) {
  const inline = list === overviewCommandPalette;
  let results = [];
  let selection = -1;

  function select(index, scroll = true) {
    if (!results.length) return;
    selection = Math.max(0, Math.min(results.length - 1, index));
    list.querySelectorAll('[data-command-index]').forEach((row, i) => {
      row.classList.toggle('is-selected', i === selection);
      row.setAttribute('aria-selected', String(i === selection));
      if (i !== selection) return;
      input.setAttribute('aria-activedescendant', row.id);
      if (!scroll) return;
      if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
      if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) {
        list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight;
      }
    });
  }

  function render() {
    const mode = inline ? 'inline' : switcher.dataset.mode;
    results = getChannelResults(input.value, mode);
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    input.removeAttribute('aria-activedescendant');
    list.replaceChildren();
    const heading = document.createElement('p');
    heading.className = results.length ? 'ov-command-heading' : 'ov-command-empty';
    heading.textContent = !results.length ? 'No matching channels'
      : input.value.trim() ? 'Search results' : mode === 'create' ? 'Create' : inline ? 'Jump to' : state.guildName;
    list.append(heading);
    results.forEach(({ tab, label, description }, index) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.tabIndex = -1;
      row.setAttribute('role', 'option');
      row.id = list.id + '-' + tab;
      row.dataset.commandIndex = String(index);
      row.className = 'ov-command-result';
      row.innerHTML = `<span class="ov-command-result-icon"><i class="${getChannelIcon(tab)}" aria-hidden="true"></i></span>
        <span class="ov-command-result-copy"><strong>${escapeHtml(label)}</strong><small>${escapeHtml(description)}</small></span>`;
      list.append(row);
    });
    list.scrollTop = 0;
    select(0);
  }

  function choose(index) {
    const result = results[index];
    if (!result) return;
    input.value = '';
    if (inline) closeOverviewCommandPalette();
    else switcher.close();
    if (getActiveTab() !== result.tab) setActiveTab(result.tab);
  }

  if (inline) {
    input.addEventListener('focus', render);
    input.addEventListener('click', () => { if (list.hidden) render(); });
    input.addEventListener('blur', closeOverviewCommandPalette);
  }
  input.addEventListener('input', render);
  input.addEventListener('keydown', (event) => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (inline) closeOverviewCommandPalette();
      else switcher.close();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(event.key)) return;
    event.preventDefault();
    if (list.hidden) render();
    if (event.key === 'Enter') choose(selection);
    else select(selection + (event.key === 'ArrowDown' ? 1 : -1));
  });
  list.addEventListener('mousedown', (event) => event.preventDefault());
  list.addEventListener('pointermove', (event) => {
    const row = event.target.closest('[data-command-index]');
    if (row && event.pointerType === 'mouse' && Number(row.dataset.commandIndex) !== selection) {
      select(Number(row.dataset.commandIndex), false);
    }
  });
  list.addEventListener('click', (event) => {
    const row = event.target.closest('[data-command-index]');
    if (row) choose(Number(row.dataset.commandIndex));
  });
}

function closeOverviewCommandPalette() {
  overviewCommandPalette.hidden = true;
  overviewCommandSearch.setAttribute('aria-expanded', 'false');
  overviewCommandSearch.removeAttribute('aria-activedescendant');
}

function handleOverviewCommandOutsideClick(event) {
  if (!event.target.closest('.ov-command-bar')) closeOverviewCommandPalette();
}

function handleGlobalKeydown(event) {
  if (event.defaultPrevented || event.isComposing || dashboardView.hidden) return;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !event.altKey) {
    event.preventDefault();
    if (switcher.open) switcher.close();
    else openChannelSwitcher();
    return;
  }
  if (event.key !== 'Escape' || switcher.open) return;
  if (!notificationCenter.inert) closeNotificationCenter();
  else if (dashboardView.classList.contains('navigation-open')) setNavigationOpen(false);
  else if (compactScreen.matches) {
    closeDetailDrawer('case');
    closeDetailDrawer('member');
  }
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function startSavedMessagesSync() {
  if (state.savedMessagesRefreshTimer) {
    return;
  }

  state.savedMessagesRefreshTimer = window.setInterval(() => {
    if (document.hidden || dashboardView.hidden || getActiveTab() !== 'messages') {
      return;
    }

    loadSavedMessages({ silent: true }).catch(() => null);
  }, 5000);
}

function stopSavedMessagesSync() {
  if (!state.savedMessagesRefreshTimer) {
    return;
  }

  window.clearInterval(state.savedMessagesRefreshTimer);
  state.savedMessagesRefreshTimer = null;
}

async function loadVoiceRooms(showNotification = false) {
  renderLoadingSkeleton(voiceRoomList, 3);

  try {
    const result = await api('/api/temp-voice');

    state.voiceRooms.settings = result.settings || {};
    state.voiceRooms.channels = Array.isArray(result.channels) ? result.channels : [];
    state.voiceRooms.totals = result.totals || {};
    state.voiceRooms.storage = result.storage || null;

    renderVoiceRooms();

    if (showNotification) {
      setSendStatus('Voice rooms refreshed.', 'success');
    }
  } catch (error) {
    renderLoadingFailure(voiceRoomList, error.message);
    throw error;
  }
}

function startVoiceRoomSync() {
  if (state.voiceRoomsRefreshTimer) {
    return;
  }

  state.voiceRoomsRefreshTimer = window.setInterval(() => {
    if (document.hidden || dashboardView.hidden || getActiveTab() !== 'voice-rooms') {
      return;
    }

    loadVoiceRooms(false).catch(() => null);
  }, 10000);
}

function stopVoiceRoomSync() {
  if (!state.voiceRoomsRefreshTimer) {
    return;
  }

  window.clearInterval(state.voiceRoomsRefreshTimer);
  state.voiceRoomsRefreshTimer = null;
}

function renderVoiceRooms() {
  const settings = state.voiceRooms.settings || {};
  const totals = state.voiceRooms.totals || {};

  const featureEnabled = state.configuration?.features?.temporaryVoice ?? settings.enabled !== false;

  voiceRoomEnabledInput.checked = featureEnabled;
  setSelectValueWithUnavailableOption(
    voiceRoomTriggerIdInput,
    settings.triggerChannelId || '',
    'Unavailable voice channel',
  );
  voiceRoomCount.textContent = Number(totals.rooms || 0).toLocaleString();
  voiceMemberCount.textContent = Number(totals.members || 0).toLocaleString();

  voiceRoomStatus.classList.remove('ready', 'offline');
  voiceRoomStatus.textContent = featureEnabled ? 'Ready for guests' : 'Rooms paused';
  voiceRoomStatus.classList.add(featureEnabled ? 'ready' : 'offline');

  const storage = state.voiceRooms.storage;
  voiceRoomStorageStatus.classList.remove('ready', 'offline');

  if (!storage) {
    voiceRoomStorageStatus.textContent = 'Storage unavailable';
    voiceRoomStorageStatus.classList.add('offline');
  } else {
    voiceRoomStorageStatus.textContent = storage.persistent ? 'Saved persistently' : 'Storage is temporary';
    voiceRoomStorageStatus.classList.add(storage.persistent ? 'ready' : 'offline');
    voiceRoomStorageStatus.title = storage.persistent
      ? 'Voice room tracking survives restarts.'
      : 'Attach a Railway volume so room tracking survives redeploys.';
  }

  renderVoiceRoomList();
}

function renderVoiceRoomList() {
  const rooms = state.voiceRooms.channels;
  voiceRoomList.replaceChildren();
  voiceRoomListCount.textContent = rooms.length + ' room' + (rooms.length === 1 ? '' : 's');

  if (rooms.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'voice-room-empty';
    empty.innerHTML =
      '<span><i class="fa-solid fa-mug-saucer" aria-hidden="true"></i></span>' +
      '<div><strong>It is quiet in here</strong><p>New temporary rooms will appear as soon as someone creates one.</p></div>';
    voiceRoomList.append(empty);
    return;
  }

  for (const room of rooms) {
    const card = document.createElement('article');
    const icon = document.createElement('span');
    const copy = document.createElement('div');
    const heading = document.createElement('div');
    const title = document.createElement('strong');
    const badge = document.createElement('span');
    const meta = document.createElement('p');
    const members = document.createElement('div');
    const remove = document.createElement('button');

    card.className = 'voice-room-card';
    icon.className = 'voice-room-card-icon ' + (room.private ? 'private' : 'public');
    icon.innerHTML = '<i class="fa-solid ' + (room.private ? 'fa-lock' : 'fa-volume-high') + '" aria-hidden="true"></i>';
    copy.className = 'voice-room-card-copy';
    heading.className = 'voice-room-card-heading';
    title.textContent = room.name;
    badge.className = 'voice-room-visibility ' + (room.private ? 'private' : 'public');
    badge.textContent = room.hidden && room.locked ? 'Hidden & locked'
      : room.hidden ? 'Hidden' : room.locked ? 'Locked' : 'Open';
    const occupancy = room.userLimit
      ? room.memberCount + ' / ' + room.userLimit
      : String(room.memberCount);
    meta.textContent =
      'Hosted by ' + room.ownerName + ' · ' + occupancy + ' listening' +
      (room.deleting ? ' · tidying up soon' : '');
    members.className = 'voice-room-members';

    const memberNames = Array.isArray(room.memberNames) ? room.memberNames : [];
    if (memberNames.length) {
      for (const memberName of memberNames.slice(0, 6)) {
        const chip = document.createElement('span');
        chip.textContent = memberName;
        members.append(chip);
      }
    } else {
      const emptyChip = document.createElement('span');
      emptyChip.className = 'empty';
      emptyChip.textContent = 'Empty · 10-second grace period';
      members.append(emptyChip);
    }

    remove.className = 'danger voice-room-delete';
    remove.type = 'button';
    remove.dataset.channelId = room.channelId;
    remove.dataset.channelName = room.name;
    remove.innerHTML = '<i class="fa-solid fa-trash-can" aria-hidden="true"></i><span>Delete</span>';

    heading.append(title, badge);
    copy.append(heading, meta, members);
    card.append(icon, copy, remove);
    voiceRoomList.append(card);
  }
}

async function handleVoiceRoomSettingsSave(event) {
  event.preventDefault();
  saveVoiceRoomSettingsButton.disabled = true;

  try {
    const result = await api('/api/temp-voice/settings', {
      method: 'PUT',
      body: {
        settings: {
          enabled: voiceRoomEnabledInput.checked,
          triggerChannelId: voiceRoomTriggerIdInput.value,
        },
      },
    });

    state.voiceRooms.settings = result.settings;
    renderVoiceRooms();
    setSendStatus('Voice room setup saved.', 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    saveVoiceRoomSettingsButton.disabled = false;
  }
}

async function handleVoiceRoomListClick(event) {
  const button = event.target.closest('[data-channel-id]');

  if (!button) {
    return;
  }

  const channelId = button.dataset.channelId;
  const channelName = button.dataset.channelName || 'this room';

  if (!window.confirm('Delete #' + channelName + ' now? Members inside will be disconnected.')) {
    return;
  }

  button.disabled = true;

  try {
    await api('/api/temp-voice/channels/' + encodeURIComponent(channelId), {
      method: 'DELETE',
    });
    await loadVoiceRooms(false);
    setSendStatus('Voice room deleted.', 'success');
  } catch (error) {
    button.disabled = false;
    setSendStatus(error.message, 'error');
  }
}

async function loadModerationCases(showNotification = false) {
  renderLoadingSkeleton(caseList, 5);

  try {
    const result = await api('/api/moderation-cases');

    state.moderationCases = Array.isArray(result.cases)
      ? result.cases.map(sanitizeModerationCase).filter(Boolean)
      : [];
    state.overviewLoaded.cases = true;
    state.moderationCaseStorage = result.storage || null;
    renderModerationCaseStorage();
    renderModerationCases();

    if (showNotification) {
      setSendStatus('Moderation cases refreshed.', 'success');
    }
  } catch (error) {
    renderLoadingFailure(caseList, error.message);
    throw error;
  }
}

function sanitizeModerationCase(moderationCase) {
  if (!moderationCase || typeof moderationCase !== 'object') {
    return null;
  }

  const number = Number.parseInt(moderationCase.number, 10);

  if (!Number.isInteger(number) || number < 1) {
    return null;
  }

  return {
    ...moderationCase,
    number,
    reference: String(moderationCase.reference || `CASE-${String(number).padStart(6, '0')}`),
    action: String(moderationCase.action || 'warn').toLowerCase(),
    status: String(moderationCase.status || 'active').toLowerCase(),
    userId: String(moderationCase.userId || ''),
    userTag: String(moderationCase.userTag || 'Unknown user'),
    moderatorId: String(moderationCase.moderatorId || ''),
    moderatorTag: String(moderationCase.moderatorTag || 'Unknown moderator'),
    reason: String(moderationCase.reason || 'No reason recorded.'),
    durationMs: Number.isFinite(Number(moderationCase.durationMs))
      ? Number(moderationCase.durationMs)
      : null,
    reasonHistory: Array.isArray(moderationCase.reasonHistory) ? moderationCase.reasonHistory : [],
    statusHistory: Array.isArray(moderationCase.statusHistory) ? moderationCase.statusHistory : [],
  };
}

function renderModerationCases() {
  const filteredCases = getFilteredModerationCases();
  const filteredNumbers = new Set(filteredCases.map((moderationCase) => moderationCase.number));

  if (!filteredNumbers.has(state.selectedCaseNumber)) {
    state.selectedCaseNumber = filteredCases[0]?.number || null;
  }

  renderModerationCaseMetrics();
  caseResultCount.textContent = `${filteredCases.length} case${filteredCases.length === 1 ? '' : 's'}`;
  caseList.replaceChildren();

  if (filteredCases.length === 0) {
    const empty = document.createElement('p');

    empty.className = 'case-empty-list';
    empty.textContent = state.moderationCases.length
      ? 'No cases match these filters.'
      : 'No moderation cases have been recorded yet.';
    caseList.append(empty);
  } else {
    const memberCounts = countCasesByMember(state.moderationCases);

    for (const moderationCase of filteredCases) {
      caseList.append(createModerationCaseListItem(moderationCase, memberCounts));
    }
  }

  renderSelectedModerationCase();
}

function getFilteredModerationCases() {
  const query = caseSearchInput.value.trim().toLowerCase();
  const action = caseActionFilter.value;
  const status = caseStatusFilter.value;
  const dateDays = Number.parseInt(caseDateFilter.value, 10);
  const cutoff = Number.isInteger(dateDays)
    ? Date.now() - dateDays * 24 * 60 * 60 * 1000
    : null;

  return state.moderationCases.filter((moderationCase) => {
    if (action && moderationCase.action !== action) return false;
    if (status && getModerationCaseEffectiveStatus(moderationCase) !== status) return false;
    if (cutoff && Date.parse(moderationCase.createdAt) < cutoff) return false;
    if (!query) return true;

    return [
      moderationCase.reference,
      moderationCase.number,
      moderationCase.action,
      moderationCase.status,
      moderationCase.userId,
      moderationCase.userTag,
      moderationCase.moderatorId,
      moderationCase.moderatorTag,
      moderationCase.reason,
    ].some((value) => String(value || '').toLowerCase().includes(query));
  });
}

function renderModerationCaseMetrics() {
  const cases = state.moderationCases;
  const recentCutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const openCases = cases.filter(
    (moderationCase) => getModerationCaseEffectiveStatus(moderationCase) === 'active',
  );
  const activeCases = cases.filter(
    (moderationCase) => getModerationCaseEffectiveStatus(moderationCase) !== 'revoked',
  );
  const memberCounts = countCasesByMember(activeCases);
  const actionCounts = activeCases.reduce((counts, moderationCase) => {
    counts[moderationCase.action] = (counts[moderationCase.action] || 0) + 1;
    return counts;
  }, {});
  const commonAction = Object.entries(actionCounts).sort((left, right) => right[1] - left[1])[0];

  caseTotalCount.textContent = cases.length.toLocaleString();
  renderOverviewSummary();
  caseRecentCount.textContent = cases
    .filter((moderationCase) => Date.parse(moderationCase.createdAt) >= recentCutoff)
    .length
    .toLocaleString();
  caseRepeatCount.textContent = [...memberCounts.values()]
    .filter((count) => count > 1)
    .length
    .toLocaleString();
  caseCommonAction.textContent = commonAction
    ? `${getModerationActionLabel(commonAction[0])} (${commonAction[1]})`
    : 'None';
}

function countCasesByMember(cases) {
  return cases.reduce((counts, moderationCase) => {
    counts.set(moderationCase.userId, (counts.get(moderationCase.userId) || 0) + 1);
    return counts;
  }, new Map());
}

function createModerationCaseListItem(moderationCase, memberCounts) {
  const button = document.createElement('button');
  const heading = document.createElement('span');
  const reference = document.createElement('strong');
  const action = document.createElement('span');
  const meta = document.createElement('span');
  const member = document.createElement('span');
  const created = document.createElement('span');
  const reason = document.createElement('span');
  const flags = document.createElement('span');
  const status = document.createElement('span');
  const memberCaseCount = memberCounts.get(moderationCase.userId) || 0;

  button.type = 'button';
  button.className = `case-list-item${state.selectedCaseNumber === moderationCase.number ? ' active' : ''}`;
  button.dataset.caseNumber = String(moderationCase.number);
  heading.className = 'case-list-heading';
  reference.textContent = moderationCase.reference;
  action.className = 'case-action-pill';
  action.textContent = getModerationActionLabel(moderationCase.action);
  heading.append(reference, action);
  meta.className = 'case-list-meta';
  member.textContent = moderationCase.userTag;
  created.textContent = formatDashboardCaseDate(moderationCase.createdAt);
  meta.append(member, created);
  reason.className = 'case-list-reason';
  reason.textContent = moderationCase.reason;
  flags.className = 'case-list-flags';
  status.className = `case-status-badge ${getModerationCaseEffectiveStatus(moderationCase)}`;
  status.textContent = capitalizeDashboardText(getModerationCaseEffectiveStatus(moderationCase));
  flags.append(status);

  if (memberCaseCount > 1) {
    const repeat = document.createElement('span');

    repeat.className = 'case-repeat-pill';
    repeat.textContent = `${memberCaseCount} cases`;
    flags.append(repeat);
  }

  button.append(heading, meta, reason, flags);
  return button;
}

function handleCaseListClick(event) {
  const item = event.target.closest('.case-list-item');

  if (!item) {
    return;
  }

  state.selectedCaseNumber = Number.parseInt(item.dataset.caseNumber, 10);
  caseDetailPanel?.classList.add('is-drawer-open');
  renderModerationCases();
}

function closeDetailDrawer(kind) {
  if (kind === 'member') {
    memberProfilePanel?.classList.remove('is-drawer-open');
    return;
  }

  caseDetailPanel?.classList.remove('is-drawer-open');
}

function renderSelectedModerationCase() {
  const moderationCase = state.moderationCases.find(
    (item) => item.number === state.selectedCaseNumber,
  );

  caseDetailEmpty.hidden = Boolean(moderationCase);
  caseDetailContent.hidden = !moderationCase;

  if (!moderationCase) {
    return;
  }

  const status = getModerationCaseEffectiveStatus(moderationCase);
  const memberCases = state.moderationCases
    .filter((item) => item.userId === moderationCase.userId)
    .sort((left, right) => right.number - left.number);
  const latestStatusChange = moderationCase.statusHistory.at(-1);

  caseDetailReference.textContent = moderationCase.reference;
  caseDetailTitle.textContent = `${getModerationActionLabel(moderationCase.action)} · ${moderationCase.userTag}`;
  caseDetailStatus.className = `case-status-badge ${status}`;
  caseDetailStatus.textContent = capitalizeDashboardText(status);
  caseDetailFields.replaceChildren(
    createCaseDetailField('Member', `${moderationCase.userTag}\n${moderationCase.userId}`),
    createCaseDetailField('Moderator', `${moderationCase.moderatorTag}\n${moderationCase.moderatorId}`),
    createCaseDetailField('Action', getModerationActionLabel(moderationCase.action)),
    createCaseDetailField('Created', formatDashboardCaseDateTime(moderationCase.createdAt)),
    ...(moderationCase.durationMs
      ? [createCaseDetailField('Duration', formatDashboardDuration(moderationCase.durationMs))]
      : []),
    createCaseDetailField('DM Delivery', formatDashboardDelivery(moderationCase.dmDelivered)),
    createCaseDetailField('Case Log', formatDashboardDelivery(moderationCase.logDelivered)),
    createCaseDetailField('Reason', moderationCase.reason, true),
    ...(moderationCase.reasonHistory.length
      ? [createCaseDetailField(
          'Reason Corrections',
          moderationCase.reasonHistory
            .map((entry) => `${formatDashboardCaseDateTime(entry.editedAt)} · ${entry.editorTag}\n${entry.previousReason} → ${entry.newReason}`)
            .join('\n\n'),
          true,
        )]
      : []),
    ...(latestStatusChange
      ? [createCaseDetailField(
          'Revocation Audit',
          `${latestStatusChange.editorTag} · ${formatDashboardCaseDateTime(latestStatusChange.changedAt)}\n${latestStatusChange.reason}`,
          true,
        )]
      : []),
  );

  caseMemberIndicator.textContent = memberCases.length > 1
    ? `Repeat member · ${memberCases.length} cases`
    : 'First recorded case';
  caseMemberTimeline.replaceChildren(
    ...memberCases.slice(0, 20).map((item) => createCaseTimelineItem(item, moderationCase.number)),
  );
  caseReasonInput.value = moderationCase.reason;
  caseRevokeReason.value = '';
  caseRevokeForm.hidden = status === 'revoked';
  saveCaseReasonButton.disabled = false;
  revokeCaseButton.disabled = false;
}

function createCaseDetailField(label, value, wide = false) {
  const field = document.createElement('section');
  const name = document.createElement('span');
  const content = document.createElement('p');

  field.className = `case-detail-field${wide ? ' wide' : ''}`;
  name.textContent = label;
  content.textContent = value;
  field.append(name, content);
  return field;
}

function createCaseTimelineItem(moderationCase, currentNumber) {
  const item = document.createElement('section');
  const heading = document.createElement('strong');
  const meta = document.createElement('span');
  const reason = document.createElement('span');

  item.className = `case-timeline-item${moderationCase.number === currentNumber ? ' current' : ''}`;
  heading.textContent = `${moderationCase.reference} · ${getModerationActionLabel(moderationCase.action)}`;
  meta.textContent = `${capitalizeDashboardText(getModerationCaseEffectiveStatus(moderationCase))} · ${formatDashboardCaseDateTime(moderationCase.createdAt)}`;
  reason.textContent = moderationCase.reason;
  item.append(heading, meta, reason);
  return item;
}

async function handleCaseReasonSave(event) {
  event.preventDefault();
  const moderationCase = state.moderationCases.find(
    (item) => item.number === state.selectedCaseNumber,
  );

  if (!moderationCase) {
    return;
  }

  const reason = caseReasonInput.value.trim();

  if (!reason || reason === moderationCase.reason) {
    setSendStatus(reason ? 'Enter a different reason before saving.' : 'A case reason is required.', 'error');
    return;
  }

  saveCaseReasonButton.disabled = true;

  try {
    const result = await api(`/api/moderation-cases/${moderationCase.number}/reason`, {
      method: 'PATCH',
      body: { reason },
    });

    replaceModerationCase(result.case);
    setSendStatus(
      `${moderationCase.reference} reason corrected.${result.logged ? '' : ' The case-file log was unavailable.'}`,
      'success',
    );
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    saveCaseReasonButton.disabled = false;
  }
}

async function handleCaseRevocation(event) {
  event.preventDefault();
  const moderationCase = state.moderationCases.find(
    (item) => item.number === state.selectedCaseNumber,
  );
  const reason = caseRevokeReason.value.trim();

  if (!moderationCase || !reason) {
    setSendStatus('A revocation reason is required.', 'error');
    return;
  }

  if (!window.confirm(`Revoke ${moderationCase.reference}? The original case will remain in the audit trail.`)) {
    return;
  }

  revokeCaseButton.disabled = true;

  try {
    const result = await api(`/api/moderation-cases/${moderationCase.number}/status`, {
      method: 'PATCH',
      body: { status: 'revoked', reason },
    });

    replaceModerationCase(result.case);
    setSendStatus(
      `${moderationCase.reference} revoked.${result.logged ? '' : ' The case-file log was unavailable.'}`,
      'success',
    );
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    revokeCaseButton.disabled = false;
  }
}

function replaceModerationCase(input) {
  const moderationCase = sanitizeModerationCase(input);

  if (!moderationCase) {
    return;
  }

  const index = state.moderationCases.findIndex((item) => item.number === moderationCase.number);

  if (index === -1) {
    state.moderationCases.unshift(moderationCase);
  } else {
    state.moderationCases[index] = moderationCase;
  }

  state.selectedCaseNumber = moderationCase.number;
  renderModerationCases();
}

function renderModerationCaseStorage() {
  const storage = state.moderationCaseStorage;

  caseStorageStatus.classList.remove('ready', 'offline');

  if (!storage) {
    caseStorageStatus.textContent = 'Storage unavailable';
    caseStorageStatus.classList.add('offline');
    return;
  }

  caseStorageStatus.textContent = storage.persistent ? 'Saved persistently' : 'Storage is temporary';
  caseStorageStatus.classList.add(storage.persistent ? 'ready' : 'offline');
  caseStorageStatus.title = storage.persistent
    ? `Storage: ${storage.source}`
    : 'Attach a Railway volume so cases survive redeploys.';
}

function getModerationCaseEffectiveStatus(moderationCase) {
  if (moderationCase.status === 'revoked') {
    return 'revoked';
  }

  if (
    moderationCase.action === 'timeout' &&
    moderationCase.durationMs &&
    Date.parse(moderationCase.createdAt) + moderationCase.durationMs <= Date.now()
  ) {
    return 'expired';
  }

  return moderationCase.status || 'active';
}

function getModerationActionLabel(action) {
  return {
    warn: 'Warning',
    timeout: 'Timeout',
    kick: 'Kick',
    ban: 'Ban',
  }[action] || 'Moderation';
}

function formatDashboardCaseDate(value) {
  const date = new Date(value);

  return Number.isFinite(date.getTime())
    ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date)
    : 'Unknown date';
}

function formatDashboardCaseDateTime(value) {
  const date = new Date(value);

  return Number.isFinite(date.getTime())
    ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date)
    : 'Unknown date';
}

function formatDashboardDuration(milliseconds) {
  const totalMinutes = Math.max(1, Math.round(Number(milliseconds) / 60000));
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  return [
    days ? `${days}d` : '',
    hours ? `${hours}h` : '',
    minutes ? `${minutes}m` : '',
  ].filter(Boolean).join(' ');
}

function formatDashboardDelivery(value) {
  return value === true ? 'Delivered' : (value === false ? 'Failed' : 'Not recorded');
}

function capitalizeDashboardText(value) {
  const text = String(value || '');

  return text ? `${text[0].toUpperCase()}${text.slice(1)}` : 'Unknown';
}

function handleSavedMessageClick(event) {
  const button = event.target.closest('.saved-message-chip');

  if (!button) {
    return;
  }

  loadSavedMessage(button.dataset.messageId);
}

async function handleSaveMessage() {
  const payload = collectPayload();
  const savedMessage = {
    id: state.currentMessageId || createId(),
    name: payload.name || createUntitledMessageName(),
    channelId: payload.channelId,
    color: payload.color,
    image: payload.image,
    sender: payload.sender,
    attachments: payload.attachments,
    blocks: payload.blocks,
    buttons: payload.buttons,
    allowMentions: payload.allowMentions,
    updatedAt: new Date().toISOString(),
  };
  const existingIndex = state.savedMessages.findIndex((message) => message.id === savedMessage.id);

  if (existingIndex >= 0) {
    state.savedMessages[existingIndex] = savedMessage;
  } else {
    state.savedMessages = [savedMessage, ...state.savedMessages];
  }

  if (!(await persistSavedMessages())) {
    return;
  }

  state.currentMessageId = savedMessage.id;
  messageNameInput.value = savedMessage.name;
  renderSavedMessages();
  markBuilderSaved('message', 'Saved to Bean');
  setSendStatus(`Saved "${savedMessage.name}".`, 'success');
}

async function handleDeleteMessage() {
  const message = state.savedMessages.find((savedMessage) => savedMessage.id === state.currentMessageId);

  if (!message || message.id === welcomeMessageId) {
    return;
  }

  if (!window.confirm(`Delete "${message.name}"? This cannot be undone.`)) {
    return;
  }

  deleteMessageButton.disabled = true;

  try {
    const result = await api(`/api/saved-messages/${encodeURIComponent(message.id)}`, {
      method: 'DELETE',
    });

    state.savedMessages = Array.isArray(result.messages)
      ? result.messages.map(sanitizeSavedMessage).filter(Boolean)
      : state.savedMessages.filter((savedMessage) => savedMessage.id !== message.id);
    writeLocalSavedMessages(state.savedMessages);
    resetComposer();
    setSendStatus(`Deleted "${message.name}".`, 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    updateDeleteMessageButton();
  }
}

async function handleImportMessage() {
  const messageUrl = window.prompt('Paste the Discord message link to import.');

  if (!messageUrl) {
    return;
  }

  const name = window.prompt('Saved message name', 'Guidelines.') || '';

  importMessageButton.disabled = true;

  try {
    const result = await api('/api/import-message', {
      method: 'POST',
      body: {
        url: messageUrl.trim(),
        name: name.trim(),
      },
    });

    state.savedMessages = Array.isArray(result.messages)
      ? result.messages.map(sanitizeSavedMessage).filter(Boolean)
      : state.savedMessages;
    writeLocalSavedMessages(state.savedMessages);

    if (result.message) {
      state.currentMessageId = result.message.id;
      applyMessage(result.message);
    }

    renderSavedMessages();
    setSendStatus(`Imported "${result.message?.name || 'message'}".`, 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    importMessageButton.disabled = false;
  }
}

function loadSavedMessage(id) {
  const message = state.savedMessages.find((savedMessage) => savedMessage.id === id);

  if (!message) {
    return;
  }

  state.currentMessageId = message.id;
  applyMessage(message);
  renderSavedMessages();
  setActiveTab('messages');
  setSendStatus(`Loaded "${message.name}".`, 'success');
}

function resetComposer() {
  state.currentMessageId = null;
  applyMessage({
    name: '',
    channelId: '',
    color: null,
    image: null,
    blocks: [],
    buttons: [],
    allowMentions: false,
  });
  renderSavedMessages();
  setSendStatus('', '');
}

function applyMessage(message) {
  messageNameInput.value = message.name || '';
  setChannelSelectValue(channelInput, message.channelId || '');
  messageColorInput.value = normalizeMessageColor(message.color);
  messageColorPicker.value = messageColorInput.value || '#f6c75f';
  allowMentionsInput.checked = Boolean(message.allowMentions);
  state.image = message.image || null;
  state.attachments = Array.isArray(message.attachments) ? message.attachments : [];
  document.querySelector('#message-sender').value = message.sender === 'webhook' ? 'webhook' : 'bean';
  document.querySelector('#message-sender').beanPicker?.sync();
  document.querySelector('#message-webhook-url').value = '';
  document.querySelector('#message-files').value = '';
  imageInput.value = '';
  sectionsContainer.innerHTML = '';
  buttonsContainer.innerHTML = '';

  for (const block of message.blocks || []) {
    if (block.type === 'text') {
      addSection(block.content, block.accessory);
      continue;
    }

    if (block.type === 'divider') {
      addDivider(block.spacing);
      continue;
    }

    if (block.type === 'spacer') {
      addSpacerBlock(block.spacing);
    }
  }

  for (const button of message.buttons || []) {
    addButton(button.label, button.url, button.emoji);
  }

  updatePreview();
}

async function loadSavedMessages(options = {}) {
  if (state.savedMessagesRequest) {
    return state.savedMessagesRequest;
  }

  state.savedMessagesRequest = loadSavedMessagesFromServer(options).finally(() => {
    state.savedMessagesRequest = null;
  });

  return state.savedMessagesRequest;
}

async function loadSavedMessagesFromServer(options = {}) {
  const localMessages = options.migrateLocal === false ? [] : readLocalSavedMessages();
  const shouldShowLoadingState = !options.silent;

  if (shouldShowLoadingState) {
    refreshMessagesButton.disabled = true;
  }

  try {
    const result = await api('/api/saved-messages');
    const serverMessages = Array.isArray(result.messages)
      ? result.messages.map(sanitizeSavedMessage).filter(Boolean)
      : [];

    state.savedMessages = ensureWelcomeMessage(mergeSavedMessages(serverMessages, localMessages));
    renderSavedMessages();
    writeLocalSavedMessages(state.savedMessages);

    if (localMessages.length > 0) {
      await persistSavedMessages(false);
    }

    if (options.showNotification) {
      setSendStatus('Saved messages refreshed.', 'success');
    }
  } catch (error) {
    if (localMessages.length > 0) {
      state.savedMessages = ensureWelcomeMessage(localMessages);
      renderSavedMessages();
    }

    if (!options.silent) {
      throw error;
    }
  } finally {
    if (shouldShowLoadingState) {
      refreshMessagesButton.disabled = false;
    }
  }
}

async function persistSavedMessages(showError = true) {
  try {
    const result = await api('/api/saved-messages', {
      method: 'PUT',
      body: { messages: state.savedMessages },
    });

    state.savedMessages = Array.isArray(result.messages)
      ? result.messages.map(sanitizeSavedMessage).filter(Boolean)
      : state.savedMessages;
    writeLocalSavedMessages(state.savedMessages);

    return true;
  } catch (error) {
    if (showError) {
      setSendStatus(error.message, 'error');
    }

    return false;
  }
}

function readLocalSavedMessages() {
  let messages = [];

  try {
    messages = JSON.parse(window.localStorage.getItem(savedMessagesStorageKey) || '[]');
  } catch {
    messages = [];
  }

  return Array.isArray(messages) ? messages.map(sanitizeSavedMessage).filter(Boolean) : [];
}

function writeLocalSavedMessages(messages) {
  try {
    window.localStorage.setItem(savedMessagesStorageKey, JSON.stringify(messages));
  } catch {
    // Server storage is still the source of truth if browser storage is unavailable.
  }
}

function mergeSavedMessages(serverMessages, localMessages) {
  const merged = [...serverMessages];

  for (const localMessage of localMessages) {
    const existingIndex = merged.findIndex((message) => message.id === localMessage.id);

    if (existingIndex === -1) {
      merged.unshift(localMessage);
      continue;
    }

    if (isNewerSavedMessage(localMessage, merged[existingIndex])) {
      merged[existingIndex] = localMessage;
    }
  }

  return merged;
}

function ensureWelcomeMessage(messages) {
  if (messages.some((message) => message.id === welcomeMessageId)) {
    return messages;
  }

  return [seededWelcomeMessage, ...messages];
}

function isNewerSavedMessage(candidate, current) {
  return Date.parse(candidate.updatedAt || '') > Date.parse(current.updatedAt || '');
}

function sanitizeSavedMessage(message) {
  if (!message || typeof message !== 'object') {
    return null;
  }

  return {
    id: String(message.id || createId()),
    name: String(message.name || 'Untitled message'),
    channelId: String(message.channelId || ''),
    color: normalizeMessageColor(message.color) || null,
    image: message.image && typeof message.image === 'object' ? message.image : null,
    sender: message.sender === 'webhook' ? 'webhook' : 'bean',
    attachments: Array.isArray(message.attachments) ? message.attachments : [],
    blocks: sanitizeBlocks(message),
    buttons: Array.isArray(message.buttons)
      ? message.buttons.map((button) => ({
          label: String(button?.label || ''),
          url: String(button?.url || ''),
          emoji: String(button?.emoji || ''),
        }))
      : [],
    allowMentions: Boolean(message.allowMentions),
    updatedAt: String(message.updatedAt || new Date().toISOString()),
  };
}

function sanitizeBlocks(message) {
  const sourceBlocks = Array.isArray(message.blocks)
    ? message.blocks
    : (Array.isArray(message.sections) ? message.sections.map((section) => ({ type: 'text', content: section })) : []);

  return sourceBlocks
    .map((block) => {
      const type = String(block?.type || '').toLowerCase();

      if (type === 'text') {
        return {
          type,
          content: String(block.content || ''),
          accessory: sanitizeAccessory(block.accessory),
        };
      }

      if (type === 'divider' || type === 'spacer') {
        return {
          type,
          spacing: normalizeBlockSpacing(block.spacing),
        };
      }

      return null;
    })
    .filter(Boolean);
}

function renderSavedMessages() {
  savedMessagesContainer.innerHTML = '';
  savedMessageCount.textContent = `${state.savedMessages.length} saved`;

  for (const message of state.savedMessages) {
    const button = document.createElement('button');
    const title = document.createElement('strong');
    const meta = document.createElement('span');

    button.className = 'saved-message-chip';
    button.classList.toggle('active', message.id === state.currentMessageId);
    button.type = 'button';
    button.dataset.messageId = message.id;
    title.textContent = message.name;
    meta.textContent = createSavedMessageMeta(message);
    button.append(title, meta);
    savedMessagesContainer.append(button);
  }

  updateDeleteMessageButton();
}

function updateDeleteMessageButton() {
  const hasDeletableMessage =
    Boolean(state.currentMessageId) &&
    state.currentMessageId !== welcomeMessageId &&
    state.savedMessages.some((message) => message.id === state.currentMessageId);

  deleteMessageButton.disabled = !hasDeletableMessage;
  deleteMessageButton.title =
    state.currentMessageId === welcomeMessageId ? 'The built-in Welcome Message cannot be deleted.' : '';
}

function createSavedMessageMeta(message) {
  const textCount = message.blocks.filter((block) => block.type === 'text' && block.content.trim()).length;
  const dividerCount = message.blocks.filter((block) => block.type === 'divider').length;
  const spacerCount = message.blocks.filter((block) => block.type === 'spacer').length;
  const accessoryCount = message.blocks.filter((block) => block.type === 'text' && block.accessory?.label && block.accessory?.url).length;
  const buttonCount = message.buttons.filter((button) => button.label.trim() && button.url.trim()).length;
  const totalButtonCount = accessoryCount + buttonCount;

  return `${textCount} text, ${dividerCount + spacerCount} layout, ${totalButtonCount} ${totalButtonCount === 1 ? 'button' : 'buttons'}`;
}

function createUntitledMessageName() {
  return `Untitled Message ${state.savedMessages.length + 1}`;
}

function createId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `message-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function addSection(value, accessory = null) {
  const index = sectionsContainer.querySelectorAll('.text-block').length + 1;
  const block = document.createElement('section');
  block.className = 'text-block content-block';
  block.dataset.blockType = 'text';
  block.innerHTML = `
    <div class="block-header">
      <h2>Text ${index}</h2>
      <div class="block-actions">
        <button class="secondary move-up" type="button">Up</button>
        <button class="secondary move-down" type="button">Down</button>
        <button class="secondary remove" type="button">Remove</button>
      </div>
    </div>
    <textarea class="section-input" spellcheck="true"></textarea>
    <label class="toggle-row">
      <input class="accessory-enabled" type="checkbox" />
      <span>Accessory button</span>
    </label>
    <div class="button-fields accessory-fields" hidden>
      <label class="field">
        Label
        <input class="accessory-label" maxlength="80" />
      </label>
      <label class="field">
        URL
        <input class="accessory-url" type="url" />
      </label>
    </div>
  `;

  block.querySelector('textarea').value = value;
  block.querySelector('.accessory-enabled').checked = Boolean(accessory);
  block.querySelector('.accessory-label').value = accessory?.label || '';
  block.querySelector('.accessory-url').value = accessory?.url || '';
  updateAccessoryFields(block);
  block.querySelector('.accessory-enabled').addEventListener('change', () => {
    updateAccessoryFields(block);
    updatePreview();
  });
  block.querySelector('.move-up').addEventListener('click', () => moveBlock(block, -1));
  block.querySelector('.move-down').addEventListener('click', () => moveBlock(block, 1));
  block.querySelector('.remove').addEventListener('click', () => {
    block.remove();
    updatePreview();
  });

  sectionsContainer.append(block);
  updatePreview();
}

function addDivider(spacing) {
  addLayoutBlock('divider', spacing);
}

function addSpacerBlock(spacing) {
  addLayoutBlock('spacer', spacing);
}

function addLayoutBlock(type, spacing) {
  const block = document.createElement('section');
  const isDivider = type === 'divider';

  block.className = 'layout-block content-block';
  block.dataset.blockType = type;
  block.innerHTML = `
    <div class="block-header">
      <h2>${isDivider ? 'Divider' : 'Spacer'}</h2>
      <div class="block-actions">
        <button class="secondary move-up" type="button">Up</button>
        <button class="secondary move-down" type="button">Down</button>
        <button class="secondary remove" type="button">Remove</button>
      </div>
    </div>
    <label class="field">
      Spacing
      <select class="block-spacing">
        <option value="small">Small</option>
        <option value="large">Large</option>
      </select>
    </label>
  `;

  block.querySelector('.block-spacing').value = normalizeBlockSpacing(spacing);
  block.querySelector('.move-up').addEventListener('click', () => moveBlock(block, -1));
  block.querySelector('.move-down').addEventListener('click', () => moveBlock(block, 1));
  block.querySelector('.remove').addEventListener('click', () => {
    block.remove();
    updatePreview();
  });

  sectionsContainer.append(block);
  updatePreview();
}

function addButton(label, url, emoji = '') {
  const block = document.createElement('section');
  block.className = 'button-block';
  block.innerHTML = `
    <div class="block-header">
      <h2>Link Button</h2>
      <button class="secondary remove" type="button">Remove</button>
    </div>
    <div class="button-fields button-fields-with-emoji">
      <label class="field">
        Label
        <input class="button-label" maxlength="80" />
      </label>
      <label class="field">
        Emoji
        <input class="button-emoji" maxlength="100" placeholder="🔥 or <:name:id>" />
      </label>
      <label class="field">
        URL
        <input class="button-url" type="url" />
      </label>
    </div>
  `;

  block.querySelector('.button-label').value = label;
  block.querySelector('.button-emoji').value = emoji;
  block.querySelector('.button-url').value = url;
  block.querySelector('.remove').addEventListener('click', () => {
    block.remove();
    updatePreview();
  });

  buttonsContainer.append(block);
  updatePreview();
}

async function handleImageChange() {
  const file = imageInput.files[0];

  if (!file) {
    state.image = null;
    updatePreview();
    return;
  }

  if (!file.type.startsWith('image/')) {
    setSendStatus('Select an image file.', 'error');
    imageInput.value = '';
    return;
  }

  const fileLimit = state.session?.uploadLimits?.maxFileBytes || 60 * 1024 * 1024;
  if (file.size > fileLimit || (state.attachments || []).length >= 10) {
    setSendStatus(`Use an image up to ${Math.floor(fileLimit / 1024 / 1024)} MB and at most 10 files including the image.`, 'error');
    imageInput.value = '';
    return;
  }

  state.image = {
    name: file.name,
    dataUrl: await readFileAsDataUrl(file),
  };
  updatePreview();
}

function collectPayload() {
  return {
    name: messageNameInput.value.trim(),
    channelId: channelInput.value.trim(),
    color: messageColorInput.value.trim(),
    image: state.image,
    sender: document.querySelector('#message-sender').value || 'bean',
    attachments: state.attachments || [],
    blocks: collectBlocks(),
    buttons: [...buttonsContainer.querySelectorAll('.button-block')].map((block) => ({
      label: block.querySelector('.button-label').value,
      url: block.querySelector('.button-url').value,
      emoji: block.querySelector('.button-emoji')?.value || '',
    })),
    allowMentions: allowMentionsInput.checked,
  };
}

function collectBlocks() {
  return [...sectionsContainer.querySelectorAll('.content-block')]
    .map((block) => {
      const type = block.dataset.blockType;

      if (type === 'text') {
        return {
          type,
          content: block.querySelector('.section-input').value,
          accessory: collectAccessory(block),
        };
      }

      if (type === 'divider' || type === 'spacer') {
        return {
          type,
          spacing: normalizeBlockSpacing(block.querySelector('.block-spacing')?.value),
        };
      }

      return null;
    })
    .filter(Boolean);
}

function updatePreview() {
  const payload = collectPayload();
  const usesWebhook = payload.sender === 'webhook';
  document.querySelector('#message-webhook-field').hidden = !usesWebhook;
  document.querySelector('#message-webhook-url').required = usesWebhook;
  document.querySelector('#message-webhook-url').disabled = !usesWebhook;
  document.querySelector('#preview-sender-name').textContent = usesWebhook ? 'Your webhook' : state.botIdentity?.name || 'Bean';
  document.querySelector('#preview-sender-avatar').hidden = usesWebhook;
  document.querySelector('#preview-sender-avatar').src = state.botIdentity?.avatar || '/assets/bean-icon.png';
  renderMessageAttachments();
  const color = normalizeMessageColor(payload.color);
  const blocks = payload.blocks.filter((block) => {
    if (block.type !== 'text') {
      return true;
    }

    return block.content.trim();
  });
  const buttons = payload.buttons.filter((button) => button.label.trim() && button.url.trim());

  discordPreview.classList.toggle('has-accent-color', Boolean(color));
  discordPreview.style.setProperty('--preview-accent', color || 'transparent');

  previewImage.hidden = !state.image;

  if (state.image) {
    previewImage.src = state.image.dataUrl;
  }

  previewSections.innerHTML = '';

  for (const block of blocks) {
    if (block.type === 'text') {
      previewSections.append(createTextPreviewBlock(block));
      continue;
    }

    const divider = document.createElement('div');
    divider.className = `preview-layout preview-layout-${block.type} preview-layout-${block.spacing}`;
    divider.setAttribute('aria-hidden', 'true');
    previewSections.append(divider);
  }

  previewButtons.innerHTML = '';

  for (const button of buttons) {
    const anchor = document.createElement('a');
    anchor.className = 'preview-button';
    anchor.href = button.url;
    anchor.target = '_blank';
    anchor.rel = 'noreferrer';
    appendPreviewButtonContent(anchor, button);
    previewButtons.append(anchor);
  }

  sectionCount.textContent = `${blocks.length} block${blocks.length === 1 ? '' : 's'}`;
}

async function handleAttachmentChange(event) {
  const input = event.target;
  const files = [...input.files];
  const limit = state.session?.uploadLimits?.maxFileBytes || 60 * 1024 * 1024;
  input.disabled = true;
  sendButton.disabled = true;
  try {
    if (files.length + (state.attachments || []).length + (state.image ? 1 : 0) > 10) {
      throw new Error('Use at most 10 files, including the header image.');
    }
    if (files.some((file) => !file.size || file.size > limit)) {
      throw new Error(`Choose non-empty files up to ${Math.floor(limit / 1024 / 1024)} MB each.`);
    }
    const existing = state.attachments || [];
    const estimatedBytes = (files.reduce((sum, file) => sum + file.size, 0) * 4 / 3)
      + JSON.stringify(collectPayload()).length;
    if (estimatedBytes > (state.session?.uploadLimits?.maxBodyBytes || 128 * 1024 * 1024) - 65536) {
      throw new Error('These files exceed the dashboard upload limit together. Remove a file or use smaller files.');
    }
    const uploaded = await Promise.all(files.map(async (file) => ({ name: file.name, size: file.size, dataUrl: await readFileAsDataUrl(file) })));
    state.attachments = [...existing, ...uploaded];
    updatePreview();
    input.dispatchEvent(new Event('input', { bubbles: true }));
    setSendStatus('', '');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    input.value = '';
    input.disabled = false;
    sendButton.disabled = false;
  }
}

function renderMessageAttachments() {
  const list = document.querySelector('#message-file-list');
  const preview = document.querySelector('#preview-files');
  list.replaceChildren();
  preview.replaceChildren();
  (state.attachments || []).forEach((file, index) => {
    const card = document.createElement('div');
    card.className = 'message-file-card';
    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-file-arrow-down';
    icon.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    const name = document.createElement('strong');
    name.textContent = file.name;
    const size = document.createElement('small');
    const bytes = file.size || Math.floor((file.dataUrl?.split(',')[1]?.length || 0) * 3 / 4);
    size.textContent = `${(bytes / 1024 / 1024).toFixed(2)} MB`;
    label.append(name, size);
    card.append(icon, label);
    preview.append(card.cloneNode(true));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'secondary';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${file.name}`);
    remove.addEventListener('click', () => {
      state.attachments.splice(index, 1);
      updatePreview();
      document.querySelector('#message-files').dispatchEvent(new Event('input', { bubbles: true }));
    });
    card.append(remove);
    list.append(card);
  });
}

function handleMessageColorPickerInput() {
  messageColorInput.value = messageColorPicker.value.toUpperCase();
  updatePreview();
}

function handleMessageColorInput() {
  const color = normalizeMessageColor(messageColorInput.value);

  if (color) {
    messageColorPicker.value = color;
  }

  updatePreview();
}

function normalizeMessageColor(value) {
  const normalized = String(value || '').trim().replace(/^#/, '');

  return /^[0-9a-fA-F]{6}$/.test(normalized) ? `#${normalized.toUpperCase()}` : '';
}

async function loadWelcomeMessageSettings(showNotification = false) {
  let result = await api('/api/welcome-embed');

  result = await restoreWelcomeMessageBackupIfNeeded(result);
  state.welcomeSettings = result.settings || {};
  state.welcomeStorage = result.storage || null;
  applyWelcomeMessageSettings(state.welcomeSettings);
  renderWelcomeMessageStorageStatus(state.welcomeStorage);

  if (result.storage?.hasSavedSettings) {
    writeWelcomeMessageBackup(state.welcomeSettings);
  }

  if (showNotification) {
    setSendStatus('Welcome message refreshed.', 'success');
  }
}

async function restoreWelcomeMessageBackupIfNeeded(result) {
  if (state.welcomeRestoreAttempted || result.storage?.hasSavedSettings) {
    return result;
  }

  const backup = readWelcomeMessageBackup();

  if (!backup) {
    return result;
  }

  state.welcomeRestoreAttempted = true;

  try {
    const restored = await api('/api/welcome-embed', {
      method: 'PUT',
      body: { settings: backup },
    });

    setSendStatus('Welcome message restored from this browser after the bot restart.', 'success');
    return restored;
  } catch (error) {
    state.welcomeRestoreAttempted = false;
    setSendStatus(`Could not restore the welcome message browser backup: ${error.message}`, 'error');
    return result;
  }
}

function writeWelcomeMessageBackup(settings) {
  if (!Array.isArray(settings?.blocks) || !Array.isArray(settings?.buttons)) {
    return;
  }

  try {
    window.localStorage.setItem(welcomeEmbedStorageKey, JSON.stringify(settings));
  } catch {
    // Server-side storage remains authoritative when browser storage is unavailable.
  }
}

function readWelcomeMessageBackup() {
  try {
    const settings = JSON.parse(window.localStorage.getItem(welcomeEmbedStorageKey) || 'null');

    return Array.isArray(settings?.blocks) && Array.isArray(settings?.buttons) ? settings : null;
  } catch {
    return null;
  }
}

function applyWelcomeMessageSettings(settings) {
  setChannelSelectValue(welcomeChannelIdInput, settings.channelId || '');
  welcomeColorInput.value = normalizeMessageColor(settings.color);
  welcomeColorPicker.value = welcomeColorInput.value || '#2DD4BF';
  welcomeAllowMentionsInput.checked = settings.allowMentions !== false;
  state.welcomeImage = settings.image || null;
  welcomeImageInput.value = '';
  welcomeSectionsContainer.replaceChildren();
  welcomeButtonsContainer.replaceChildren();

  for (const block of settings.blocks || []) {
    if (block.type === 'text') {
      addWelcomeSection(block.content, block.accessory);
    } else if (block.type === 'divider' || block.type === 'spacer') {
      addWelcomeLayoutBlock(block.type, block.spacing);
    }
  }

  for (const button of settings.buttons || []) {
    addWelcomeMessageButton(button);
  }

  updateWelcomePreview();
}

async function handleSaveWelcomeMessage(event) {
  event.preventDefault();
  saveWelcomeMessageButton.disabled = true;

  try {
    const result = await api('/api/welcome-embed', {
      method: 'PUT',
      body: { settings: collectWelcomeMessageSettings() },
    });

    state.welcomeSettings = result.settings || {};
    state.welcomeStorage = result.storage || null;
    applyWelcomeMessageSettings(state.welcomeSettings);
    writeWelcomeMessageBackup(state.welcomeSettings);
    renderWelcomeMessageStorageStatus(state.welcomeStorage);
    markBuilderSaved('welcome', 'Saved to Bean');
    setSendStatus('Welcome message saved.', 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    saveWelcomeMessageButton.disabled = false;
  }
}

function collectWelcomeMessageSettings() {
  return {
    channelId: welcomeChannelIdInput.value.trim(),
    color: welcomeColorInput.value.trim(),
    image: state.welcomeImage,
    blocks: [...welcomeSectionsContainer.querySelectorAll('.welcome-content-block')]
      .map((block) => {
        const type = block.dataset.blockType;

        if (type === 'text') {
          const accessoryEnabled = block.querySelector('.welcome-accessory-enabled')?.checked;

          return {
            type,
            content: block.querySelector('.welcome-section-input').value,
            accessory: accessoryEnabled
              ? {
                  label: block.querySelector('.welcome-accessory-label').value,
                  url: block.querySelector('.welcome-accessory-url').value,
                  emoji: block.querySelector('.welcome-accessory-emoji').value,
                }
              : null,
          };
        }

        return {
          type,
          spacing: normalizeBlockSpacing(block.querySelector('.welcome-block-spacing')?.value),
        };
      })
      .filter(Boolean),
    buttons: [...welcomeButtonsContainer.querySelectorAll('.welcome-button-block')].map((block) => ({
      label: block.querySelector('.welcome-button-label').value,
      url: block.querySelector('.welcome-button-url').value,
      emoji: block.querySelector('.welcome-button-emoji').value,
    })),
    allowMentions: welcomeAllowMentionsInput.checked,
  };
}

function addWelcomeSection(value, accessory = null, focus = false) {
  const index = welcomeSectionsContainer.querySelectorAll('.welcome-text-block').length + 1;
  const block = document.createElement('section');

  block.className = 'text-block content-block welcome-content-block welcome-text-block';
  block.dataset.blockType = 'text';
  block.innerHTML = `
    <div class="block-header">
      <h2>Text ${index}</h2>
      <div class="block-actions">
        <button class="secondary welcome-move-up" type="button">Up</button>
        <button class="secondary welcome-move-down" type="button">Down</button>
        <button class="secondary welcome-remove" type="button">Remove</button>
      </div>
    </div>
    <textarea class="welcome-section-input" spellcheck="true"></textarea>
    <label class="toggle-row">
      <input class="welcome-accessory-enabled" type="checkbox" />
      <span>Accessory button</span>
    </label>
    <div class="button-fields button-fields-with-emoji welcome-accessory-fields" hidden>
      <label class="field">
        Label
        <input class="welcome-accessory-label" maxlength="80" />
      </label>
      <label class="field">
        Emoji
        <input class="welcome-accessory-emoji" maxlength="100" placeholder="👋 or <:name:id>" />
      </label>
      <label class="field">
        URL
        <input class="welcome-accessory-url" maxlength="512" placeholder="https://..." />
      </label>
    </div>
  `;

  block.querySelector('.welcome-section-input').value = value || '';
  block.querySelector('.welcome-accessory-enabled').checked = Boolean(accessory);
  block.querySelector('.welcome-accessory-label').value = accessory?.label || '';
  block.querySelector('.welcome-accessory-emoji').value = accessory?.emoji || '';
  block.querySelector('.welcome-accessory-url').value = accessory?.url || '';
  updateWelcomeAccessoryFields(block);
  block.querySelector('.welcome-accessory-enabled').addEventListener('change', () => {
    updateWelcomeAccessoryFields(block);
    updateWelcomePreview();
  });
  welcomeSectionsContainer.append(block);

  if (focus) {
    block.querySelector('.welcome-section-input').focus();
  }

  updateWelcomePreview();
}

function addWelcomeLayoutBlock(type, spacing = 'small') {
  const isDivider = type === 'divider';
  const block = document.createElement('section');

  block.className = 'layout-block content-block welcome-content-block';
  block.dataset.blockType = isDivider ? 'divider' : 'spacer';
  block.innerHTML = `
    <div class="block-header">
      <h2>${isDivider ? 'Divider' : 'Spacer'}</h2>
      <div class="block-actions">
        <button class="secondary welcome-move-up" type="button">Up</button>
        <button class="secondary welcome-move-down" type="button">Down</button>
        <button class="secondary welcome-remove" type="button">Remove</button>
      </div>
    </div>
    <label class="field">
      Spacing
      <select class="welcome-block-spacing">
        <option value="small">Small</option>
        <option value="large">Large</option>
      </select>
    </label>
  `;

  block.querySelector('.welcome-block-spacing').value = normalizeBlockSpacing(spacing);
  welcomeSectionsContainer.append(block);
  updateWelcomePreview();
}

function addWelcomeMessageButton(button = {}, focus = false) {
  if (welcomeButtonsContainer.querySelectorAll('.welcome-button-block').length >= 5) {
    setSendStatus('Welcome messages can contain up to 5 link buttons.', 'error');
    return;
  }

  const block = document.createElement('section');

  block.className = 'button-block welcome-button-block';
  block.innerHTML = `
    <div class="block-header">
      <h2>Link Button</h2>
      <div class="block-actions">
        <button class="secondary welcome-button-up" type="button">Up</button>
        <button class="secondary welcome-button-down" type="button">Down</button>
        <button class="secondary welcome-button-remove" type="button">Remove</button>
      </div>
    </div>
    <div class="button-fields button-fields-with-emoji">
      <label class="field">
        Label
        <input class="welcome-button-label" maxlength="80" />
      </label>
      <label class="field">
        Emoji
        <input class="welcome-button-emoji" maxlength="100" placeholder="👋 or <:name:id>" />
      </label>
      <label class="field">
        URL
        <input class="welcome-button-url" maxlength="512" placeholder="https://..." />
      </label>
    </div>
  `;

  block.querySelector('.welcome-button-label').value = button.label || '';
  block.querySelector('.welcome-button-emoji').value = button.emoji || '';
  block.querySelector('.welcome-button-url').value = button.url || '';
  welcomeButtonsContainer.append(block);
  updateWelcomeButtonLimit();

  if (focus) {
    block.querySelector('.welcome-button-label').focus();
  }

  updateWelcomePreview();
}

function handleWelcomeSectionsClick(event) {
  const block = event.target.closest('.welcome-content-block');

  if (!block) {
    return;
  }

  if (event.target.closest('.welcome-remove')) {
    block.remove();
  } else if (event.target.closest('.welcome-move-up') && block.previousElementSibling) {
    welcomeSectionsContainer.insertBefore(block, block.previousElementSibling);
  } else if (event.target.closest('.welcome-move-down') && block.nextElementSibling) {
    welcomeSectionsContainer.insertBefore(block.nextElementSibling, block);
  } else {
    return;
  }

  updateWelcomePreview();
}

function handleWelcomeButtonsClick(event) {
  const block = event.target.closest('.welcome-button-block');

  if (!block) {
    return;
  }

  if (event.target.closest('.welcome-button-remove')) {
    block.remove();
  } else if (event.target.closest('.welcome-button-up') && block.previousElementSibling) {
    welcomeButtonsContainer.insertBefore(block, block.previousElementSibling);
  } else if (event.target.closest('.welcome-button-down') && block.nextElementSibling) {
    welcomeButtonsContainer.insertBefore(block.nextElementSibling, block);
  } else {
    return;
  }

  updateWelcomeButtonLimit();
  updateWelcomePreview();
}

function updateWelcomeAccessoryFields(block) {
  block.querySelector('.welcome-accessory-fields').hidden =
    !block.querySelector('.welcome-accessory-enabled').checked;
}

function updateWelcomeButtonLimit() {
  addWelcomeButtonButton.disabled =
    welcomeButtonsContainer.querySelectorAll('.welcome-button-block').length >= 5;
}

async function handleWelcomeImageChange() {
  const file = welcomeImageInput.files[0];

  if (!file) {
    state.welcomeImage = null;
    updateWelcomePreview();
    return;
  }

  if (!file.type.startsWith('image/')) {
    setSendStatus('Select an image file.', 'error');
    welcomeImageInput.value = '';
    return;
  }

  state.welcomeImage = {
    name: file.name,
    dataUrl: await readFileAsDataUrl(file),
  };
  updateWelcomePreview();
}

function handleWelcomeColorPickerInput() {
  welcomeColorInput.value = welcomeColorPicker.value.toUpperCase();
  updateWelcomePreview();
}

function handleWelcomeColorInput() {
  const color = normalizeMessageColor(welcomeColorInput.value);

  if (color) {
    welcomeColorPicker.value = color;
  }

  updateWelcomePreview();
}

function updateWelcomePreview() {
  const settings = collectWelcomeMessageSettings();
  const color = normalizeMessageColor(settings.color);
  const blocks = settings.blocks
    .map((block) => {
      if (block.type !== 'text') {
        return block;
      }

      return {
        ...block,
        content: replaceWelcomePreviewPlaceholders(block.content),
        accessory: block.accessory
          ? {
              ...block.accessory,
              label: replaceWelcomePreviewPlaceholders(block.accessory.label),
              url: resolveWelcomePreviewUrl(block.accessory.url),
            }
          : null,
      };
    })
    .filter((block) => block.type !== 'text' || block.content.trim());
  const buttons = settings.buttons
    .map((button) => ({
      ...button,
      label: replaceWelcomePreviewPlaceholders(button.label),
      url: resolveWelcomePreviewUrl(button.url),
    }))
    .filter((button) => button.label && button.url);

  welcomeDiscordPreview.classList.toggle('has-accent-color', Boolean(color));
  welcomeDiscordPreview.style.setProperty('--preview-accent', color || 'transparent');
  welcomePreviewImage.hidden = !state.welcomeImage;

  if (state.welcomeImage) {
    welcomePreviewImage.src = state.welcomeImage.dataUrl;
  } else {
    welcomePreviewImage.removeAttribute('src');
  }

  welcomePreviewSections.replaceChildren();

  for (const block of blocks) {
    if (block.type === 'text') {
      welcomePreviewSections.append(createTextPreviewBlock(block));
      continue;
    }

    const layout = document.createElement('div');
    layout.className = `preview-layout preview-layout-${block.type} preview-layout-${block.spacing}`;
    layout.setAttribute('aria-hidden', 'true');
    welcomePreviewSections.append(layout);
  }

  welcomePreviewButtons.replaceChildren();

  for (const button of buttons) {
    const anchor = document.createElement('a');

    anchor.className = 'preview-button';
    anchor.href = button.url;
    anchor.target = '_blank';
    anchor.rel = 'noreferrer';
    appendPreviewButtonContent(anchor, button);
    welcomePreviewButtons.append(anchor);
  }

  welcomeSectionCount.textContent = `${blocks.length} block${blocks.length === 1 ? '' : 's'}`;
  updateWelcomeButtonLimit();
}

function replaceWelcomePreviewPlaceholders(template) {
  const values = {
    member: state.session?.user?.displayName || 'Server member',
    displayName: state.session?.user?.displayName || 'Server member',
    username: state.session?.user?.username || 'Member',
    userId: state.session?.user?.id || '',
    serverName: state.guildName,
    memberCount: String(state.session?.guildMemberCount || ''),
    avatarUrl: 'https://cdn.discordapp.com/embed/avatars/0.png',
    createdAt: '14 March 2025',
    joinedAt: 'Today',
  };

  return String(template || '').replace(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g, (placeholder, key) =>
    Object.hasOwn(values, key) ? values[key] : placeholder,
  );
}

function resolveWelcomePreviewUrl(template) {
  const value = replaceWelcomePreviewPlaceholders(template).trim();

  if (!value) {
    return '';
  }

  try {
    const url = new URL(value);

    return ['http:', 'https:'].includes(url.protocol) ? url.toString() : '';
  } catch {
    return '';
  }
}

function renderWelcomeMessageStorageStatus(storage) {
  welcomeMessageStorageStatus.classList.remove('ready', 'offline');

  if (!storage) {
    welcomeMessageStorageStatus.textContent = 'Storage unavailable';
    welcomeMessageStorageStatus.classList.add('offline');
    return;
  }

  if (storage.persistent) {
    welcomeMessageStorageStatus.textContent = storage.hasSavedSettings
      ? 'Saved persistently'
      : 'Persistent storage ready';
    welcomeMessageStorageStatus.classList.add('ready');
    welcomeMessageStorageStatus.title = `Storage: ${storage.source}`;
    return;
  }

  welcomeMessageStorageStatus.textContent = storage.hasSavedSettings
    ? 'Saved for this deployment'
    : 'Storage is temporary';
  welcomeMessageStorageStatus.classList.add('offline');
  welcomeMessageStorageStatus.title = 'Attach a Railway volume so settings survive bot restarts and redeploys.';
}

async function loadLiveEmbedSettings(showNotification = false, kind = state.activeEmbedBuilder) {
  const definition = embedBuilderDefinitions[kind];
  const requests = [api(definition.endpoint)];

  if (kind === 'live' && state.discordRoles.length === 0) {
    requests.push(api('/api/roles').catch(() => ({ roles: [] })));
  }

  const [initialResult, rolesResult] = await Promise.all(requests);
  let result = initialResult;

  if (rolesResult) {
    state.discordRoles = Array.isArray(rolesResult.roles) ? rolesResult.roles : [];
  }

  result = await restoreLiveEmbedBackupIfNeeded(result, kind);
  state.embedBuilderSettings[kind] = result.settings || {};
  state.embedBuilderStorage[kind] = result.storage || null;

  if (state.activeEmbedBuilder === kind) {
    applyLiveEmbedSettings(result.settings || {});
    renderLiveEmbedStorageStatus(result.storage);
    renderFeaturePageAvailability();
  }

  if (result.storage?.hasSavedSettings) {
    writeLiveEmbedBackup(result.settings, kind);
  }

  if (showNotification && state.activeEmbedBuilder === kind) {
    setSendStatus(`${definition.label} settings refreshed.`, 'success');
  }
}

function activateEmbedBuilder(kind) {
  const definition = embedBuilderDefinitions[kind];

  if (!definition) {
    return;
  }

  state.activeEmbedBuilder = kind;
  twitchDeliverySection.hidden = kind !== 'live';
  youtubeSourcesSection.hidden = kind !== 'youtube';
  embedBuilderTitle.textContent = definition.title;
  embedBuilderSubtitle.textContent = definition.subtitle;
  embedTimestampLabel.textContent = definition.timestampLabel;
  embedSaveHint.textContent = definition.saveHint;
  embedPreviewSubtitle.textContent = definition.previewSubtitle;
  embedPlaceholderList.replaceChildren(
    ...definition.placeholders.map((placeholder) => {
      const element = document.createElement('code');
      element.textContent = `{${placeholder}}`;
      return element;
    }),
  );

  for (const button of embedBuilderButtons) {
    const isActive = button.dataset.embedBuilder === kind;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  }

  const settings = state.embedBuilderSettings[kind];

  if (settings) {
    applyLiveEmbedSettings(settings);
    renderLiveEmbedStorageStatus(state.embedBuilderStorage[kind]);
    renderFeaturePageAvailability();
    return;
  }

  renderFeaturePageAvailability();
  loadLiveEmbedSettings(false, kind).catch((error) => setSendStatus(error.message, 'error'));
}

async function restoreLiveEmbedBackupIfNeeded(result, kind) {
  const definition = embedBuilderDefinitions[kind];

  if (state.embedBuilderRestoreAttempted[kind] || result.storage?.hasSavedSettings) {
    return result;
  }

  const backup = readLiveEmbedBackup(kind);

  if (!backup) {
    return result;
  }

  state.embedBuilderRestoreAttempted[kind] = true;

  try {
    const restored = await api(definition.endpoint, {
      method: 'PUT',
      body: { settings: backup },
    });

    setSendStatus(
      `${definition.label} restored from this browser after the bot restart.`,
      'success',
    );
    return restored;
  } catch (error) {
    state.embedBuilderRestoreAttempted[kind] = false;
    setSendStatus(
      `Could not restore the ${definition.label.toLowerCase()} browser backup: ${error.message}`,
      'error',
    );
    return result;
  }
}

function applyLiveEmbedSettings(settings) {
  const embed = settings.embed || {};
  const delivery = settings.delivery || {};

  setChannelSelectValue(liveChannelIdInput, settings.channelId || '');

  if (state.activeEmbedBuilder === 'youtube') {
    renderYouTubeSources(settings.sources || []);
  } else {
    applyTwitchDeliverySettings(delivery);
  }
  liveContentInput.value = settings.content || '';
  liveTitleInput.value = embed.title || '';
  liveTitleUrlInput.value = embed.titleUrl || '';
  liveDescriptionInput.value = embed.description || '';
  liveColorInput.value = normalizeMessageColor(embed.color);
  liveColorPicker.value = liveColorInput.value || '#2DD4BF';
  liveAuthorNameInput.value = embed.authorName || '';
  liveAuthorUrlInput.value = embed.authorUrl || '';
  liveAuthorIconUrlInput.value = embed.authorIconUrl || '';
  liveThumbnailUrlInput.value = embed.thumbnailUrl || '';
  liveImageUrlInput.value = embed.imageUrl || '';
  liveFooterTextInput.value = embed.footerText || '';
  liveFooterIconUrlInput.value = embed.footerIconUrl || '';
  liveTimestampInput.checked = Boolean(embed.timestamp);
  liveFieldsContainer.replaceChildren();
  liveButtonsContainer.replaceChildren();

  for (const block of embed.fields || []) {
    if (block.type === 'divider' || block.type === 'spacer') {
      addLiveEmbedLayoutBlock(block.type, block.spacing);
    } else {
      addLiveEmbedField(block);
    }
  }

  for (const button of settings.buttons || []) {
    addLiveEmbedButton(button);
  }

  updateLiveEmbedPreview();
}

async function handleSaveLiveEmbed(event) {
  event.preventDefault();
  saveLiveEmbedButton.disabled = true;
  const kind = state.activeEmbedBuilder;
  const definition = embedBuilderDefinitions[kind];

  try {
    const result = await api(definition.endpoint, {
      method: 'PUT',
      body: { settings: collectLiveEmbedSettings() },
    });

    state.embedBuilderSettings[kind] = result.settings || {};
    state.embedBuilderStorage[kind] = result.storage || null;
    applyLiveEmbedSettings(result.settings || {});
    writeLiveEmbedBackup(result.settings, kind);
    renderLiveEmbedStorageStatus(result.storage);
    markBuilderSaved('creator', 'Saved to Bean');
    setSendStatus(`${definition.label} saved.`, 'success');
  } catch (error) {
    setSendStatus(error.message, 'error');
  } finally {
    saveLiveEmbedButton.disabled = false;
  }
}

function writeLiveEmbedBackup(settings, kind = state.activeEmbedBuilder) {
  if (!settings?.embed || !Array.isArray(settings.buttons) || !Array.isArray(settings.embed.fields)) {
    return;
  }

  try {
    window.localStorage.setItem(embedBuilderDefinitions[kind].storageKey, JSON.stringify(settings));
  } catch {
    // Server-side storage remains authoritative when browser storage is unavailable.
  }
}

function readLiveEmbedBackup(kind = state.activeEmbedBuilder) {
  try {
    const settings = JSON.parse(
      window.localStorage.getItem(embedBuilderDefinitions[kind].storageKey) || 'null',
    );

    if (!settings?.embed || !Array.isArray(settings.buttons) || !Array.isArray(settings.embed.fields)) {
      return null;
    }

    return settings;
  } catch {
    return null;
  }
}

function renderLiveEmbedStorageStatus(storage) {
  liveEmbedStorageStatus.classList.remove('ready', 'offline');

  if (!storage) {
    liveEmbedStorageStatus.textContent = 'Storage unavailable';
    liveEmbedStorageStatus.classList.add('offline');
    return;
  }

  if (storage.persistent) {
    liveEmbedStorageStatus.textContent = storage.hasSavedSettings
      ? 'Saved persistently'
      : 'Persistent storage ready';
    liveEmbedStorageStatus.classList.add('ready');
    liveEmbedStorageStatus.title = `Storage: ${storage.source}`;
    return;
  }

  liveEmbedStorageStatus.textContent = storage.hasSavedSettings
    ? 'Saved for this deployment'
    : 'Storage is temporary';
  liveEmbedStorageStatus.classList.add('offline');
  liveEmbedStorageStatus.title = 'Attach a Railway volume so settings survive bot restarts and redeploys.';
}

function collectLiveEmbedSettings() {
  const settings = {
    channelId: liveChannelIdInput.value.trim(),
    content: liveContentInput.value,
    buttons: [...liveButtonsContainer.querySelectorAll('.live-button-block')].map((button) => ({
      label: button.querySelector('.live-button-label').value,
      url: button.querySelector('.live-button-url').value,
      emoji: button.querySelector('.live-button-emoji').value,
    })),
    embed: {
      title: liveTitleInput.value,
      titleUrl: liveTitleUrlInput.value,
      description: liveDescriptionInput.value,
      color: liveColorInput.value.trim(),
      authorName: liveAuthorNameInput.value,
      authorUrl: liveAuthorUrlInput.value,
      authorIconUrl: liveAuthorIconUrlInput.value,
      thumbnailUrl: liveThumbnailUrlInput.value,
      imageUrl: liveImageUrlInput.value,
      footerText: liveFooterTextInput.value,
      footerIconUrl: liveFooterIconUrlInput.value,
      timestamp: liveTimestampInput.checked,
      fields: [...liveFieldsContainer.querySelectorAll('.live-embed-block')].map((block) => {
        const type = block.dataset.blockType;

        if (type === 'divider' || type === 'spacer') {
          return {
            type,
            spacing: block.querySelector('.live-layout-spacing').value,
          };
        }

        return {
          type: 'field',
          name: block.querySelector('.live-field-name').value,
          value: block.querySelector('.live-field-value').value,
          inline: block.querySelector('.live-field-inline').checked,
        };
      }),
    },
  };

  if (state.activeEmbedBuilder === 'live') {
    settings.delivery = {
      mode: getSelectedTwitchDeliveryMode(),
      featuredUserId: liveFeaturedUserId.value.trim(),
      liveRoleId: liveRoleIdInput.value.trim(),
    };
  } else {
    settings.sources = collectYouTubeSources();
  }

  return settings;
}

function renderYouTubeSources(sources) {
  youtubeSourcesContainer.replaceChildren();

  for (const source of sources.slice(0, 3)) {
    addYouTubeSource(source);
  }

  if (youtubeSourcesContainer.children.length === 0) {
    addYouTubeSource();
  }

  updateYouTubeSourceControls();
}

function addYouTubeSource(source = {}, focus = false) {
  if (youtubeSourcesContainer.children.length >= 3) {
    setSendStatus('You can monitor up to three YouTube channels.', 'error');
    return;
  }

  const card = document.createElement('article');
  const index = youtubeSourcesContainer.children.length + 1;

  card.className = 'youtube-source-card';
  card.innerHTML = `
    <header class="youtube-source-header">
      <span class="youtube-source-number"><i class="fa-brands fa-youtube" aria-hidden="true"></i></span>
      <span>
        <strong>Channel ${index}</strong>
        <small>Public YouTube upload feed</small>
      </span>
      <button class="icon-button remove-youtube-source" type="button" aria-label="Remove YouTube channel">
        <i class="fa-solid fa-trash" aria-hidden="true"></i>
      </button>
    </header>
    <div class="form-grid youtube-source-fields">
      <label class="field span-2">
        Channel ID or channel URL
        <input
          class="youtube-source-channel-id"
          value="${escapeHtml(source.channelId || '')}"
          maxlength="200"
          placeholder="@creator, UC… or a YouTube channel URL"
          required
        />
        <small>Paste a handle, channel ID, or YouTube channel URL. Bean resolves handles when you save.</small>
      </label>
      <label class="field">
        Channel name
        <input
          class="youtube-source-display-name"
          value="${escapeHtml(source.displayName || '')}"
          maxlength="100"
          placeholder="Creator or channel name"
        />
      </label>
      <label class="field">
        YouTube handle
        <input
          class="youtube-source-handle"
          value="${escapeHtml(source.handle || '')}"
          maxlength="101"
          placeholder="@creator"
        />
      </label>
      <label class="field span-2 youtube-source-optional">
        <span>Linked Discord creator <span class="muted">(optional)</span></span>
        <input
          class="youtube-source-discord-user"
          value="${escapeHtml(source.discordUserId || '')}"
          maxlength="20"
          inputmode="numeric"
          pattern="\\d{17,20}"
          placeholder="Discord user ID used by the {member} placeholder"
        />
      </label>
    </div>
  `;
  youtubeSourcesContainer.append(card);
  updateYouTubeSourceControls();

  if (focus) {
    card.querySelector('.youtube-source-channel-id').focus();
    updateLiveEmbedPreview();
    liveEmbedForm.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

function handleYouTubeSourcesClick(event) {
  const removeButton = event.target.closest('.remove-youtube-source');

  if (!removeButton || youtubeSourcesContainer.children.length <= 1) {
    return;
  }

  removeButton.closest('.youtube-source-card').remove();
  updateYouTubeSourceControls();
  updateLiveEmbedPreview();
  liveEmbedForm.dispatchEvent(new Event('input', { bubbles: true }));
}

function updateYouTubeSourceControls() {
  const cards = [...youtubeSourcesContainer.querySelectorAll('.youtube-source-card')];
  const count = cards.length;

  youtubeSourceCount.textContent = `${count} / 3 channels`;
  addYouTubeSourceButton.disabled = count >= 3;

  cards.forEach((card, index) => {
    card.querySelector('.youtube-source-header strong').textContent = `Channel ${index + 1}`;
    card.querySelector('.remove-youtube-source').disabled = count <= 1;
  });
}

function collectYouTubeSources() {
  return [...youtubeSourcesContainer.querySelectorAll('.youtube-source-card')].map((card) => ({
    channelId: card.querySelector('.youtube-source-channel-id').value.trim(),
    displayName: card.querySelector('.youtube-source-display-name').value.trim(),
    handle: card.querySelector('.youtube-source-handle').value.trim(),
    discordUserId: card.querySelector('.youtube-source-discord-user').value.trim(),
  }));
}

function applyTwitchDeliverySettings(delivery) {
  const mode = delivery.mode || 'featured_with_role';
  const modeInput = liveDeliveryModeInputs.find((input) => input.value === mode)
    || liveDeliveryModeInputs[0];

  modeInput.checked = true;
  liveFeaturedUserId.value = delivery.featuredUserId || '';
  liveFeaturedUserSearch.value = delivery.featuredUserId || '';
  clearLiveFeaturedUserButton.hidden = !delivery.featuredUserId;
  renderLiveRoleOptions(delivery.liveRoleId || '');
  renderTwitchDeliveryControls();

  if (delivery.featuredUserId) {
    resolveLiveFeaturedUser(delivery.featuredUserId);
  }
}

function getSelectedTwitchDeliveryMode() {
  return liveDeliveryModeInputs.find((input) => input.checked)?.value || 'featured_with_role';
}

function renderTwitchDeliveryControls() {
  const mode = getSelectedTwitchDeliveryMode();
  const requiresFeaturedUser = mode === 'featured_with_role' || mode === 'featured_only';
  const usesRole = mode === 'featured_with_role'
    || mode === 'all_announcements'
    || mode === 'role_only';
  const labels = {
    featured_with_role: 'Featured + role',
    all_announcements: 'Announce everyone',
    featured_only: 'Featured only',
    role_only: 'Role only',
  };

  twitchDeliverySummary.textContent = labels[mode];
  liveFeaturedUserField.hidden = !requiresFeaturedUser;
  liveFeaturedUserSearch.required = requiresFeaturedUser;
  liveFeaturedUserSearch.setCustomValidity(
    requiresFeaturedUser && !liveFeaturedUserId.value
      ? 'Choose a server member from the search results.'
      : '',
  );
  liveRoleIdInput.required = usesRole;
  liveRoleIdInput.closest('label').hidden = !usesRole;

  liveDeliveryModeInputs.forEach((input) => {
    input.closest('.twitch-delivery-option').classList.toggle('is-selected', input.checked);
  });
}

function renderLiveRoleOptions(selectedRoleId) {
  const placeholder = document.createElement('option');

  placeholder.value = '';
  placeholder.textContent = state.discordRoles.length
    ? 'No Broadcasting role'
    : 'No manageable roles found';
  liveRoleIdInput.replaceChildren(placeholder);

  for (const role of state.discordRoles) {
    const option = document.createElement('option');

    option.value = role.id;
    option.textContent = `@ ${role.name}`;
    liveRoleIdInput.append(option);
  }

  setSelectValueWithUnavailableOption(liveRoleIdInput, selectedRoleId, 'Unavailable role');
}

function handleLiveFeaturedUserSearchInput() {
  window.clearTimeout(state.liveFeaturedUserSearchTimer);
  const query = liveFeaturedUserSearch.value.trim();

  if (
    liveFeaturedUserId.value
    && query !== liveFeaturedUserSearch.dataset.selectedLabel
    && query !== liveFeaturedUserId.value
  ) {
    liveFeaturedUserId.value = '';
    clearLiveFeaturedUserButton.hidden = true;
    liveFeaturedUserSearch.setCustomValidity(
      ['featured_with_role', 'featured_only'].includes(getSelectedTwitchDeliveryMode())
        ? 'Choose a server member from the search results.'
        : '',
    );
  }

  if (query.length < 2 && !/^\d{17,20}$/.test(query)) {
    hideLiveFeaturedUserResults();
    return;
  }

  state.liveFeaturedUserSearchTimer = window.setTimeout(() => {
    searchLiveFeaturedUsers(query);
  }, 220);
}

async function searchLiveFeaturedUsers(query) {
  const requestId = ++state.liveFeaturedUserRequest;

  liveFeaturedUserResults.hidden = false;
  liveFeaturedUserResults.innerHTML = '<p class="creator-member-result-state">Searching members…</p>';
  liveFeaturedUserSearch.setAttribute('aria-expanded', 'true');

  try {
    const result = await api(`/api/member-profiles?query=${encodeURIComponent(query)}`);

    if (requestId !== state.liveFeaturedUserRequest) {
      return;
    }

    renderLiveFeaturedUserResults(result.members || []);
  } catch (error) {
    if (requestId === state.liveFeaturedUserRequest) {
      liveFeaturedUserResults.innerHTML = `<p class="creator-member-result-state">${escapeHtml(error.message)}</p>`;
    }
  }
}

function renderLiveFeaturedUserResults(members) {
  liveFeaturedUserResults.replaceChildren();

  if (members.length === 0) {
    liveFeaturedUserResults.innerHTML = '<p class="creator-member-result-state">No matching server members found.</p>';
    return;
  }

  for (const member of members) {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'creator-member-result';
    button.dataset.memberId = member.id;
    button.dataset.memberLabel = member.displayName;
    button.setAttribute('role', 'option');
    button.innerHTML = `
      ${member.avatarUrl
        ? `<img src="${escapeHtml(member.avatarUrl)}" alt="" />`
        : '<span class="creator-member-avatar"><i class="fa-solid fa-user" aria-hidden="true"></i></span>'}
      <span>
        <strong>${escapeHtml(member.displayName)}</strong>
        <small>@${escapeHtml(member.username)} · ${escapeHtml(member.id)}</small>
      </span>
    `;
    liveFeaturedUserResults.append(button);
  }
}

function handleLiveFeaturedUserResultClick(event) {
  const button = event.target.closest('[data-member-id]');

  if (!button) {
    return;
  }

  selectLiveFeaturedUser(button.dataset.memberId, button.dataset.memberLabel);
}

function selectLiveFeaturedUser(memberId, label) {
  liveFeaturedUserId.value = memberId;
  liveFeaturedUserSearch.value = label;
  liveFeaturedUserSearch.dataset.selectedLabel = label;
  liveFeaturedUserSearch.setCustomValidity('');
  liveFeaturedUserHelp.textContent = `${label} will receive featured Twitch announcements.`;
  clearLiveFeaturedUserButton.hidden = false;
  hideLiveFeaturedUserResults();
  liveEmbedForm.dispatchEvent(new Event('input', { bubbles: true }));
}

function clearLiveFeaturedUser() {
  liveFeaturedUserId.value = '';
  liveFeaturedUserSearch.value = '';
  delete liveFeaturedUserSearch.dataset.selectedLabel;
  liveFeaturedUserHelp.textContent = 'This member receives the live announcement.';
  liveFeaturedUserSearch.setCustomValidity(
    ['featured_with_role', 'featured_only'].includes(getSelectedTwitchDeliveryMode())
      ? 'Choose a server member from the search results.'
      : '',
  );
  clearLiveFeaturedUserButton.hidden = true;
  hideLiveFeaturedUserResults();
  liveFeaturedUserSearch.focus();
}

function hideLiveFeaturedUserResults() {
  liveFeaturedUserResults.hidden = true;
  liveFeaturedUserSearch.setAttribute('aria-expanded', 'false');
}

async function resolveLiveFeaturedUser(memberId) {
  try {
    const result = await api(`/api/members?query=${encodeURIComponent(memberId)}`);
    const member = result.members?.find((item) => item.id === memberId);

    if (member && liveFeaturedUserId.value === memberId) {
      selectLiveFeaturedUser(member.id, member.displayName);
    }
  } catch {
    // The saved user ID remains usable even when the member lookup is temporarily unavailable.
  }
}

function addLiveEmbedField(field = {}, focus = false) {
  if (liveFieldsContainer.querySelectorAll('.live-embed-block').length >= 25) {
    setSendStatus('Live embeds can contain up to 25 fields and layout blocks.', 'error');
    return;
  }

  const block = document.createElement('section');
  block.className = 'live-field-block live-embed-block';
  block.dataset.blockType = 'field';
  block.innerHTML = `
    <div class="block-header">
      <h2>Embed Field</h2>
      <div class="block-actions">
        <button class="secondary move-live-field-up" type="button">Up</button>
        <button class="secondary move-live-field-down" type="button">Down</button>
        <button class="secondary remove-live-field" type="button">Remove</button>
      </div>
    </div>
    <div class="form-grid">
      <label class="field span-2">
        Field name
        <input class="live-field-name" maxlength="256" />
      </label>
      <label class="field span-2">
        Field value
        <textarea class="live-field-value compact-textarea" maxlength="1024"></textarea>
      </label>
      <label class="toggle-row span-2">
        <input class="live-field-inline" type="checkbox" />
        <span>Display inline</span>
      </label>
    </div>
  `;

  block.querySelector('.live-field-name').value = field.name || '';
  block.querySelector('.live-field-value').value = field.value || '';
  block.querySelector('.live-field-inline').checked = Boolean(field.inline);
  liveFieldsContainer.append(block);
  updateLiveFieldCount();

  if (focus) {
    block.querySelector('.live-field-name').focus();
  }

  updateLiveEmbedPreview();
}

function addLiveEmbedLayoutBlock(type, spacing = 'small') {
  if (liveFieldsContainer.querySelectorAll('.live-embed-block').length >= 25) {
    setSendStatus('Live embeds can contain up to 25 fields and layout blocks.', 'error');
    return;
  }

  const isDivider = type === 'divider';
  const block = document.createElement('section');

  block.className = 'live-field-block live-layout-block live-embed-block';
  block.dataset.blockType = isDivider ? 'divider' : 'spacer';
  block.innerHTML = `
    <div class="block-header">
      <h2>${isDivider ? 'Divider' : 'Spacer'}</h2>
      <div class="block-actions">
        <button class="secondary move-live-field-up" type="button">Up</button>
        <button class="secondary move-live-field-down" type="button">Down</button>
        <button class="secondary remove-live-field" type="button">Remove</button>
      </div>
    </div>
    <label class="field">
      Spacing
      <select class="live-layout-spacing">
        <option value="small">Small</option>
        <option value="large">Large</option>
      </select>
    </label>
  `;

  block.querySelector('.live-layout-spacing').value = spacing === 'large' ? 'large' : 'small';
  liveFieldsContainer.append(block);
  updateLiveFieldCount();
  updateLiveEmbedPreview();
}

function handleLiveFieldsClick(event) {
  const block = event.target.closest('.live-embed-block');

  if (!block) {
    return;
  }

  if (event.target.closest('.remove-live-field')) {
    block.remove();
  } else if (event.target.closest('.move-live-field-up') && block.previousElementSibling) {
    liveFieldsContainer.insertBefore(block, block.previousElementSibling);
  } else if (event.target.closest('.move-live-field-down') && block.nextElementSibling) {
    liveFieldsContainer.insertBefore(block.nextElementSibling, block);
  } else {
    return;
  }

  updateLiveFieldCount();
  updateLiveEmbedPreview();
}

function updateLiveFieldCount() {
  const count = liveFieldsContainer.querySelectorAll('.live-embed-block').length;
  liveFieldCount.textContent = `${count} / 25 block${count === 1 ? '' : 's'}`;
  addLiveFieldButton.disabled = count >= 25;
  addLiveDividerButton.disabled = count >= 25;
  addLiveSpacerButton.disabled = count >= 25;
}

function addLiveEmbedButton(button = {}, focus = false) {
  if (liveButtonsContainer.querySelectorAll('.live-button-block').length >= 5) {
    setSendStatus('Live announcements can contain up to 5 link buttons.', 'error');
    return;
  }

  const block = document.createElement('section');

  block.className = 'live-field-block live-button-block';
  block.innerHTML = `
    <div class="block-header">
      <h2>Link Button</h2>
      <div class="block-actions">
        <button class="secondary move-live-button-up" type="button">Up</button>
        <button class="secondary move-live-button-down" type="button">Down</button>
        <button class="secondary remove-live-button" type="button">Remove</button>
      </div>
    </div>
    <div class="form-grid">
      <label class="field">
        Label
        <input class="live-button-label" maxlength="80" />
      </label>
      <label class="field">
        Emoji
        <input class="live-button-emoji" maxlength="100" placeholder="🔥 or <:name:id>" />
      </label>
      <label class="field span-2">
        URL
        <input class="live-button-url" maxlength="512" placeholder="{streamUrl}" />
      </label>
    </div>
  `;

  block.querySelector('.live-button-label').value = button.label || '';
  block.querySelector('.live-button-emoji').value = button.emoji || '';
  block.querySelector('.live-button-url').value = button.url || '';
  liveButtonsContainer.append(block);
  updateLiveButtonCount();

  if (focus) {
    block.querySelector('.live-button-label').focus();
  }

  updateLiveEmbedPreview();
}

function handleLiveButtonsClick(event) {
  const block = event.target.closest('.live-button-block');

  if (!block) {
    return;
  }

  if (event.target.closest('.remove-live-button')) {
    block.remove();
  } else if (event.target.closest('.move-live-button-up') && block.previousElementSibling) {
    liveButtonsContainer.insertBefore(block, block.previousElementSibling);
  } else if (event.target.closest('.move-live-button-down') && block.nextElementSibling) {
    liveButtonsContainer.insertBefore(block.nextElementSibling, block);
  } else {
    return;
  }

  updateLiveButtonCount();
  updateLiveEmbedPreview();
}

function updateLiveButtonCount() {
  const count = liveButtonsContainer.querySelectorAll('.live-button-block').length;
  liveButtonCount.textContent = `${count} / 5 button${count === 1 ? '' : 's'}`;
  addLiveButton.disabled = count >= 5;
}

function handleLiveColorPickerInput() {
  liveColorInput.value = liveColorPicker.value.toUpperCase();
  updateLiveEmbedPreview();
}

function handleLiveColorInput() {
  const color = normalizeMessageColor(liveColorInput.value);

  if (color) {
    liveColorPicker.value = color;
  }

  updateLiveEmbedPreview();
}

function updateLiveEmbedPreview() {
  const settings = collectLiveEmbedSettings();
  const embed = settings.embed;
  const content = replaceLivePreviewPlaceholders(settings.content);
  const authorName = replaceLivePreviewPlaceholders(embed.authorName);
  const title = replaceLivePreviewPlaceholders(embed.title);
  const description = replaceLivePreviewPlaceholders(embed.description);
  const footerText = replaceLivePreviewPlaceholders(embed.footerText);
  const blocks = embed.fields
    .map((block) => {
      if (block.type === 'divider' || block.type === 'spacer') {
        return block;
      }

      return {
        type: 'field',
        name: replaceLivePreviewPlaceholders(block.name),
        value: replaceLivePreviewPlaceholders(block.value),
        inline: block.inline,
      };
    })
    .filter((block) => block.type !== 'field' || block.name || block.value);
  const buttons = settings.buttons
    .map((button) => ({
      label: replaceLivePreviewPlaceholders(button.label),
      url: resolveLivePreviewUrl(button.url),
      emoji: button.emoji || '',
    }))
    .filter((button) => button.label && button.url);

  livePreviewContent.textContent = content;
  livePreviewContent.hidden = !content;
  livePreviewCard.style.setProperty('--live-embed-color', normalizeMessageColor(embed.color) || '#4E5058');

  updateLivePreviewLink(
    livePreviewAuthorName,
    authorName,
    resolveLivePreviewUrl(embed.authorUrl),
  );
  livePreviewAuthor.hidden = !authorName;
  updateLivePreviewImage(livePreviewAuthorIcon, authorName ? resolveLivePreviewUrl(embed.authorIconUrl) : '');

  updateLivePreviewLink(livePreviewTitle, title, resolveLivePreviewUrl(embed.titleUrl));

  livePreviewDescription.textContent = description;
  livePreviewDescription.hidden = !description;

  updateLivePreviewImage(livePreviewThumbnail, resolveLivePreviewUrl(embed.thumbnailUrl));
  updateLivePreviewImage(livePreviewImage, resolveLivePreviewUrl(embed.imageUrl));

  livePreviewFields.replaceChildren();

  for (const block of blocks) {
    if (block.type === 'divider' || block.type === 'spacer') {
      const layoutElement = document.createElement('div');
      layoutElement.className =
        `live-preview-layout live-preview-layout-${block.type} live-preview-layout-${block.spacing}`;
      layoutElement.setAttribute('aria-hidden', 'true');
      livePreviewFields.append(layoutElement);
      continue;
    }

    const fieldElement = document.createElement('section');
    const nameElement = document.createElement('strong');
    const valueElement = document.createElement('p');

    fieldElement.className = `live-preview-field${block.inline ? ' inline' : ''}`;
    nameElement.textContent = block.name || 'Untitled field';
    valueElement.textContent = block.value || 'Empty field';
    fieldElement.append(nameElement, valueElement);
    livePreviewFields.append(fieldElement);
  }

  livePreviewButtons.replaceChildren();

  for (const button of buttons) {
    const anchor = document.createElement('a');

    anchor.className = 'live-preview-button';
    anchor.href = button.url;
    anchor.target = '_blank';
    anchor.rel = 'noreferrer';
    appendLivePreviewButtonContent(anchor, button);
    livePreviewButtons.append(anchor);
  }

  const timestampText = embed.timestamp
    ? new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date())
    : '';
  livePreviewFooterText.textContent = footerText;
  livePreviewTimestamp.textContent = timestampText ? `${footerText ? '• ' : ''}Today at ${timestampText}` : '';
  livePreviewFooter.hidden = !footerText && !timestampText;
  updateLivePreviewImage(livePreviewFooterIcon, footerText ? resolveLivePreviewUrl(embed.footerIconUrl) : '');

  const hasEmbed =
    authorName ||
    title ||
    description ||
    blocks.length > 0 ||
    !livePreviewThumbnail.hidden ||
    !livePreviewImage.hidden ||
    footerText ||
    timestampText;
  livePreviewCard.hidden = !hasEmbed && buttons.length === 0;
  updateLiveFieldCount();
  updateLiveButtonCount();
}

function appendLivePreviewButtonContent(anchor, button) {
  const customEmoji = button.emoji.match(/^<(a?):[^:>]+:(\d{17,20})>$/);

  if (customEmoji) {
    const image = document.createElement('img');
    const extension = customEmoji[1] ? 'gif' : 'webp';

    image.className = 'live-preview-button-emoji';
    image.src = `https://cdn.discordapp.com/emojis/${customEmoji[2]}.${extension}?size=32&quality=lossless`;
    image.alt = '';
    anchor.append(image, document.createTextNode(button.label));
    return;
  }

  anchor.textContent = button.emoji ? `${button.emoji} ${button.label}` : button.label;
}

function replaceLivePreviewPlaceholders(template) {
  const isYouTube = state.activeEmbedBuilder === 'youtube';
  const previewSource = isYouTube
    ? collectYouTubeSources()[0] || {}
    : {};
  const previewHandle = previewSource.handle || '@creator';
  const previewName = previewSource.displayName || previewHandle.replace(/^@/, '') || 'YouTube creator';
  const previewChannelUrl = previewHandle.startsWith('@')
    ? `https://www.youtube.com/${previewHandle}`
    : previewSource.channelId
      ? `https://www.youtube.com/channel/${previewSource.channelId}`
      : 'https://www.youtube.com';
  const sharedValues = {
    member: isYouTube
      ? previewSource.discordUserId ? `<@${previewSource.discordUserId}>` : previewName
      : liveFeaturedUserId.value ? '<@' + liveFeaturedUserId.value + '>' : 'Creator',
    displayName: isYouTube ? previewName : liveFeaturedUserSearch.value || 'Creator',
    avatarUrl: 'https://cdn.discordapp.com/embed/avatars/0.png',
  };
  const values = isYouTube
    ? {
        ...sharedValues,
        videoTitle: 'A new upload from ' + previewName,
        videoUrl: previewChannelUrl,
        videoId: 'sample',
        thumbnailUrl: state.session?.guildIconUrl || '/assets/bean-default-banner.png',
        channelHandle: previewHandle,
        channelUrl: previewChannelUrl,
        publishedAt: '26 July 2026',
      }
    : {
        ...sharedValues,
        streamTitle: 'Building something under control',
        streamUrl: 'https://www.twitch.tv/',
        gameName: 'Just Chatting',
        twitchUsername: 'creator',
        previewUrl: state.session?.guildIconUrl || '/assets/bean-default-banner.png',
      };

  return String(template || '').replace(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g, (placeholder, key) =>
    Object.hasOwn(values, key) ? values[key] : placeholder,
  );
}

function resolveLivePreviewUrl(template) {
  const value = replaceLivePreviewPlaceholders(template).trim();

  if (!value) {
    return '';
  }

  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.toString() : '';
  } catch {
    return '';
  }
}

function updateLivePreviewLink(element, text, url) {
  element.textContent = text;
  element.hidden = !text;

  if (url) {
    element.href = url;
    element.target = '_blank';
    element.rel = 'noreferrer';
  } else {
    element.removeAttribute('href');
    element.removeAttribute('target');
    element.removeAttribute('rel');
  }
}

function updateLivePreviewImage(element, url) {
  element.hidden = !url;

  if (url) {
    element.src = url;
  } else {
    element.removeAttribute('src');
  }
}

function setSendStatus(message, type) {
  if (!message) {
    return;
  }

  showToast(message, type);
}

function showToast(message, type = '') {
  const toast = document.createElement('section');
  const close = document.createElement('button');

  toast.className = `toast ${type === 'error' ? 'error' : 'success'}`;
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  close.className = 'toast-close';
  close.type = 'button';
  close.setAttribute('aria-label', 'Dismiss notification');
  close.textContent = 'Close';
  close.addEventListener('click', () => dismissToast(toast));
  toast.append(close);
  toastRegion.append(toast);

  window.setTimeout(() => dismissToast(toast), type === 'error' ? 7000 : 4500);
}

function dismissToast(toast) {
  if (!toast.isConnected || toast.classList.contains('is-hiding')) {
    return;
  }

  toast.classList.add('is-hiding');
  window.setTimeout(() => toast.remove(), 220);
}

function setApiStatus(message, type) {
  apiStatus.textContent = message;
  apiStatus.classList.toggle('success', type === 'success');
  apiStatus.classList.toggle('error', type === 'error');
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(reader.result));
    reader.addEventListener('error', () => reject(new Error('Could not read image.')));
    reader.readAsDataURL(file);
  });
}

async function api(path, options = {}) {
  const body = options.body ? JSON.stringify(options.body) : undefined;
  const largeUpload = Boolean(body && body.length >= 1024 * 1024);
  const publishing = ['/api/send-message', '/api/mailbox/send'].includes(path);
  const timeoutMs = largeUpload || publishing ? 300000 : 15000;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const headers = {};
  if (selectedGuildId) headers['X-Bean-Guild-Id'] = selectedGuildId;
  const sessionToken = getSessionToken();

  if (options.body) {
    headers['Content-Type'] = 'application/json';
  }

  if (sessionToken) {
    headers.Authorization = `Bearer ${sessionToken}`;
  }

  let response;
  let text;

  try {
    response = await fetch(path, {
      method: options.method || 'GET',
      headers: Object.keys(headers).length ? headers : undefined,
      body,
      cache: 'no-store',
      credentials: 'same-origin',
      signal: controller.signal,
    });
    text = await response.text();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(publishing
        ? 'Sending did not finish within five minutes. Check the Discord channel before trying again—the message may still have been sent.'
        : largeUpload
          ? 'The upload did not finish within five minutes. Check your connection and whether the save completed before retrying.'
          : 'The dashboard request timed out after 15 seconds. Check your connection and try again.');
    }

    throw new Error('Could not reach the dashboard API. Refresh the page and check Railway logs.');
  } finally {
    clearTimeout(timeout);
  }

  let data = {};

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { error: text.slice(0, 200) };
    }
  }

  if (!response.ok) {
    if (response.status === 413 && !data.error?.startsWith('This upload')) {
      throw new Error('The upload was rejected as too large by the server or hosting service. Check DASHBOARD_MAX_UPLOAD_MB and DASHBOARD_MAX_BODY_MB, or use a smaller file.');
    }
    if (path === '/api/session' && options.recoverSession !== false && response.status === 403 && selectedGuildId) {
      window.sessionStorage.removeItem(selectedGuildKey);
      window.location.reload();
    }
    throw new Error(data.error || 'Request failed.');
  }

  return data;
}

function getSessionToken() {
  try {
    return window.localStorage.getItem(sessionStorageKey);
  } catch {
    return null;
  }
}

function setSessionToken(value) {
  try {
    window.localStorage.setItem(sessionStorageKey, value);
  } catch {
    // Cookies can still carry the session if local storage is unavailable.
  }
}

function clearSessionToken() {
  try {
    window.localStorage.removeItem(sessionStorageKey);
  } catch {
    // Ignore storage failures; logout still clears the server cookie.
  }
}

function normalizeBlockSpacing(spacing) {
  return String(spacing || '').toLowerCase() === 'large' ? 'large' : 'small';
}

function sanitizeAccessory(accessory) {
  if (!accessory || typeof accessory !== 'object') {
    return null;
  }

  const label = String(accessory.label || '');
  const url = String(accessory.url || '');

  return label || url ? { label, url } : null;
}

function collectAccessory(block) {
  if (!block.querySelector('.accessory-enabled')?.checked) {
    return null;
  }

  return {
    label: block.querySelector('.accessory-label').value,
    url: block.querySelector('.accessory-url').value,
  };
}

function updateAccessoryFields(block) {
  block.querySelector('.accessory-fields').hidden = !block.querySelector('.accessory-enabled').checked;
}

function moveBlock(block, direction) {
  if (direction < 0 && block.previousElementSibling) {
    sectionsContainer.insertBefore(block, block.previousElementSibling);
  }

  if (direction > 0 && block.nextElementSibling) {
    sectionsContainer.insertBefore(block.nextElementSibling, block);
  }

  updatePreview();
}

function createTextPreviewBlock(block) {
  const accessory = block.accessory?.label?.trim() && block.accessory?.url?.trim() ? block.accessory : null;

  if (!accessory) {
    const pre = document.createElement('pre');
    pre.className = 'preview-section';
    pre.textContent = block.content.trim();
    return pre;
  }

  const wrapper = document.createElement('div');
  const pre = document.createElement('pre');
  const button = document.createElement('a');

  wrapper.className = 'preview-section-with-accessory';
  pre.className = 'preview-section';
  pre.textContent = block.content.trim();
  button.className = 'preview-button preview-accessory-button';
  button.href = accessory.url;
  button.target = '_blank';
  button.rel = 'noreferrer';
  appendPreviewButtonContent(button, accessory);
  wrapper.append(pre, button);

  return wrapper;
}

function appendPreviewButtonContent(anchor, button) {
  const customEmoji = String(button.emoji || '').match(/^<(a?):[^:>]+:(\d{17,20})>$/);

  if (customEmoji) {
    const image = document.createElement('img');
    const extension = customEmoji[1] ? 'gif' : 'webp';

    image.className = 'preview-button-emoji';
    image.src = `https://cdn.discordapp.com/emojis/${customEmoji[2]}.${extension}?size=32&quality=lossless`;
    image.alt = '';
    anchor.append(image, document.createTextNode(button.label));
    return;
  }

  anchor.textContent = button.emoji ? `${button.emoji} ${button.label}` : button.label;
}

async function loadJoinRole() {
  const [settings, result] = await Promise.all([api('/api/join-role'), api('/api/roles')]);
  const select = document.getElementById('join-role-select');
  select.replaceChildren(new Option('Disabled — no automatic role', ''));
  for (const role of result.roles || []) select.append(new Option('@ ' + role.name, role.id));
  setSelectValueWithUnavailableOption(select, settings.roleId || '', 'Unavailable role');
  enhanceDashboardSelect(select);
  document.getElementById('join-role-status').textContent = settings.membersIntentEnabled
    ? 'Bean needs Manage Roles and a higher role than the one selected. Changes apply to future joins.'
    : 'Enable Server Members Intent in Discord and ENABLE_SERVER_MEMBERS_INTENT=true on Railway for automatic roles to work.';
}

async function saveJoinRole(event) {
  event.preventDefault();
  const button = event.currentTarget.querySelector('button[type="submit"]');
  if (state.session?.permissions?.configure === false) return;
  button.disabled = true;
  const status = document.getElementById('join-role-status');
  try {
    const result = await api('/api/join-role', { method: 'PUT', body: { roleId: document.getElementById('join-role-select').value || null } });
    if (state.configuration) state.configuration.roles.autoJoin = result.roleId;
    if (state.savedConfiguration) state.savedConfiguration.roles.autoJoin = result.roleId;
    const configurationSelect = document.getElementById('config-role-autoJoin');
    if (configurationSelect) { configurationSelect.value = result.roleId || ''; enhanceDashboardSelect(configurationSelect); }
    status.textContent = result.membersIntentEnabled
      ? (result.roleId ? 'Saved. New members will receive this role.' : 'Saved. Automatic roles are disabled.')
      : 'Saved. Enable Server Members Intent in Discord and ENABLE_SERVER_MEMBERS_INTENT=true on Railway to activate.';
  } catch (error) { status.textContent = error.message; }
  finally { button.disabled = state.session?.permissions?.configure === false; }
}

function enhanceDashboardSelect(select) {
  if (select.beanPicker) { select.beanPicker.sync(); return; }
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'bean-picker-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  const name = select.getAttribute('aria-label') || select.closest('label')?.querySelector('strong')?.textContent || 'Choose a channel';
  const sync = () => {
    trigger.textContent = select.selectedOptions[0]?.textContent || 'Choose an option';
    trigger.disabled = select.disabled;
    trigger.setAttribute('aria-label', name + ': ' + trigger.textContent);
  };
  select.hidden = true;
  select.after(trigger);
  select.beanPicker = { sync };
  select.addEventListener('change', sync);
  new MutationObserver(sync).observe(select, { attributes: true, childList: true, subtree: true });
  sync();
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    const wasOpen = trigger.getAttribute('aria-expanded') === 'true';
    closeActivePicker?.();
    if (wasOpen) return;
    const menu = document.createElement('div');
    menu.className = 'bean-picker-menu';
    menu.setAttribute('popover', 'manual');
    const search = document.createElement('input');
    search.type = 'search'; search.placeholder = 'Search…';
    search.setAttribute('aria-label', 'Search ' + name);
    const options = document.createElement('div');
    options.className = 'bean-picker-options';
    options.id = select.id + '-options';
    options.setAttribute('role', 'listbox');
    options.setAttribute('aria-label', name);
    trigger.setAttribute('aria-controls', options.id);
    menu.append(search, options);
    document.body.append(menu);
    menu.showPopover?.();
    const positionMenu = () => {
      const bounds = trigger.getBoundingClientRect();
      menu.style.width = Math.min(Math.max(bounds.width, 240), window.innerWidth - 24) + 'px';
      menu.style.left = Math.max(12, Math.min(bounds.left, window.innerWidth - menu.offsetWidth - 12)) + 'px';
      const below = window.innerHeight - bounds.bottom - 16;
      const above = bounds.top - 16;
      const upwards = below < 240 && above > below;
      menu.style.maxHeight = Math.max(100, Math.min(360, upwards ? above : below)) + 'px';
      menu.style.top = 'auto'; menu.style.bottom = 'auto';
      if (upwards) menu.style.bottom = (window.innerHeight - bounds.top + 6) + 'px';
      else menu.style.top = (bounds.bottom + 6) + 'px';
    };
    positionMenu();
    trigger.setAttribute('aria-expanded', 'true');
    const close = (restoreFocus = false) => {
      menu.remove(); trigger.setAttribute('aria-expanded', 'false');
      document.removeEventListener('pointerdown', outside);
      window.removeEventListener('resize', positionMenu);
      window.removeEventListener('scroll', onScroll, true);
      closeActivePicker = null;
      if (restoreFocus) trigger.focus();
    };
    const outside = (event) => { if (!menu.contains(event.target) && !trigger.contains(event.target)) close(); };
    const onScroll = (event) => { if (!menu.contains(event.target)) close(); };
    closeActivePicker = close;
    document.addEventListener('pointerdown', outside);
    window.addEventListener('resize', positionMenu);
    window.addEventListener('scroll', onScroll, true);
    menu.addEventListener('focusout', (event) => { if (event.relatedTarget && !menu.contains(event.relatedTarget)) close(); });
    const render = () => {
      options.replaceChildren();
      let lastGroup = null;
      for (const option of select.options) {
        if (option.hidden || option.disabled || !option.textContent.toLowerCase().includes(search.value.toLowerCase())) continue;
        const group = option.parentElement.tagName === 'OPTGROUP' ? option.parentElement.label : '';
        if (group && group !== lastGroup) {
          const heading = document.createElement('div'); heading.className = 'bean-picker-group'; heading.textContent = group; options.append(heading);
        }
        lastGroup = group;
        const item = document.createElement('button'); item.type = 'button'; item.className = 'bean-picker-option';
        item.setAttribute('role', 'option'); item.setAttribute('aria-selected', String(option.value === select.value));
        item.textContent = option.textContent;
        item.addEventListener('click', () => { select.value = option.value; select.dispatchEvent(new Event('change', { bubbles: true })); close(true); });
        options.append(item);
      }
      if (!options.children.length) { const empty = document.createElement('p'); empty.className = 'bean-picker-group'; empty.textContent = 'No matches'; options.append(empty); }
    };
    menu.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(true); }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        if (event.target === search && ['Home', 'End'].includes(event.key)) return;
        event.preventDefault(); const items = [...options.querySelectorAll('button')];
        const current = items.indexOf(document.activeElement);
        const index = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1
          : event.key === 'ArrowDown' ? Math.min(current + 1, items.length - 1) : Math.max(current - 1, 0);
        items[index]?.focus();
      }
    });
    search.addEventListener('input', render);
    render(); search.focus({ preventScroll: true });
  });
}
