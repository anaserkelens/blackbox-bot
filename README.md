# UNDR CTRL Bean Bot

A Discord.js bot for the UNDR CTRL community, ready to run locally and deploy to Railway.

## What It Does

- Registers slash commands with Discord.
- Runs a long-lived Discord bot process for Railway.
- Keeps secrets in environment variables instead of files.
- Uses the same folder shape as the reference bot: `commands`, `events`, `images`, and `utils`.
- Includes a protected browser dashboard for sending Components v2 messages instantly.
- Includes `/ping`, `/about`, `/server`, `/help`, `/profile`, `/achievements`, `/kudos`, `/community`, `/clear`, `/warn`, `/kick`, `/ban`, `/timeout`, `/protection`, `/raid`, `/emergency`, `/quarantine`, `/ticketsetup`, `/setupreactionrole`, `/teststream`, and `/testwelcome`.
- Includes optional event systems for Community Growth, Bean Protection, tickets, member logs, message logs, channel logs, scheduled event logs, moderation logs, user logs, invite moderation, reaction roles, and stream monitoring.

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in:

   ```bash
   DISCORD_TOKEN=...
   DISCORD_CLIENT_ID=...
   DISCORD_GUILD_ID=...
   WELCOME_CHANNEL_ID=...
   AUTO_REGISTER_COMMANDS=true
   DASHBOARD_DISCORD_OAUTH_ENABLED=true
   DASHBOARD_PUBLIC_URL=https://your-dashboard-domain
   DISCORD_CLIENT_SECRET=...
   ```

3. Start the bot:

   ```bash
   npm start
   ```

The bot automatically registers slash commands on startup when `AUTO_REGISTER_COMMANDS` is not set to `false`.

You can also register commands manually:

   ```bash
   npm run deploy:commands
   ```

## Discord Developer Portal Values

- `DISCORD_TOKEN`: Bot page -> Token.
- `DISCORD_CLIENT_ID`: General Information -> Application ID.
- `DISCORD_GUILD_ID`: Right-click your Discord server -> Copy Server ID. Developer Mode must be enabled in Discord settings.

Enable these privileged gateway intents in the Bot page only if you also enable their matching Railway variables:

- Presence Intent -> `ENABLE_PRESENCE_INTENT=true`
- Server Members Intent -> `ENABLE_SERVER_MEMBERS_INTENT=true`
- Message Content Intent -> `ENABLE_MESSAGE_CONTENT_INTENT=true`

Automatic welcome messages require the Server Members Intent in the Discord Developer Portal and `ENABLE_SERVER_MEMBERS_INTENT=true`.
Detailed message edit/delete logs require the Message Content Intent and `ENABLE_MESSAGE_CONTENT_INTENT=true`.

Invite the bot with both `bot` and `applications.commands` scopes. Detailed logging also needs View Audit Log, View Channels, Read Message History, and Send Messages in every log channel.

```text
https://discord.com/oauth2/authorize?client_id=YOUR_CLIENT_ID&permissions=412605631504&scope=bot%20applications.commands
```

## Railway Deployment

1. Push this repo to GitHub.
2. In Railway, create a new project and choose the GitHub repo.
3. Add these Railway variables:

   ```text
   DISCORD_TOKEN
   DISCORD_CLIENT_ID
   DISCORD_GUILD_ID
   WELCOME_CHANNEL_ID
   CASE_FILES_CHANNEL_ID
   ENTRY_LOG_CHANNEL_ID
   SIGNAL_LOG_CHANNEL_ID
   LINE_LOG_CHANNEL_ID
   OPERATION_LOG_CHANNEL_ID
   SYSTEM_LOG_CHANNEL_ID
   AUTO_REGISTER_COMMANDS
   PRESENCE_TEXTS
   PRESENCE_TEXT
   PRESENCE_ROTATION_SECONDS
   DASHBOARD_MAX_BODY_MB
   DASHBOARD_MAX_UPLOAD_MB
   DASHBOARD_SETTINGS_PATH
   DASHBOARD_DISCORD_OAUTH_ENABLED
   DASHBOARD_PUBLIC_URL
   DISCORD_CLIENT_SECRET
   DASHBOARD_SAVED_MESSAGES_PATH
   DASHBOARD_PRESENCE_PATH
   DASHBOARD_STREAM_EMBED_PATH
   DASHBOARD_WELCOME_EMBED_PATH
   MAILBOX_SCHEDULE_PATH
   DASHBOARD_ACTIVITY_PATH
   COMMUNITY_GROWTH_PATH
   MODERATION_CASES_PATH
   TEMP_VOICE_PATH
   TEMP_VOICE_TRIGGER_CHANNEL_ID
   ENABLE_SERVER_MEMBERS_INTENT
   ENABLE_MESSAGE_CONTENT_INTENT
   ENABLE_PRESENCE_INTENT
   COMMUNITY_NAME
   COMMUNITY_DESCRIPTION
   ```

4. Deploy. Railway will run `npm start` from `railway.toml`.

Slash commands are synced to every server Bean has joined on startup, and immediately when Bean joins another server. Keep `AUTO_REGISTER_COMMANDS=true` for this behavior. Manual registration with `npm run deploy:commands` requires `DISCORD_GUILD_ID` and targets only that server. An empty server list skips registration.

### Using Bean in multiple servers

1. Deploy the updated bot to the existing Railway service. Keep `DISCORD_GUILD_ID` set to your original server ID: it identifies the server whose existing configuration and saved files should be preserved.
2. Open the dashboard and choose the **+** in the server icon sidebar. Complete Discord’s installation flow for the other server. Ensure the application's Guild Install settings include the permissions needed by the features you use.
3. Refresh the dashboard and select the new server’s icon in the sidebar. Assign its channels and roles, and enable the features you want. New servers start without your original server's channel/role assignments.

The same Railway URL serves all servers. Server settings, messages, logs, cases, protection, growth, reaction roles, temporary voice rooms, and scheduled posts are isolated. New server files live under `guilds/<server-id>/` next to the corresponding configured storage file or on the Railway volume. Keep the persistent Railway volume attached. Do not replace the original server ID with the second server's ID.

Discord sign-in checks access separately for each server. Bean's owner can manage every joined server. Other users need server ownership, Administrator, Manage Server, or a configured dashboard role in that server. Server selection is saved per browser tab. The authenticated API requires `X-Bean-Guild-Id` for server data and edits. The initial `GET /api/session` can select an accessible server when the header is absent.

Installation uses Discord's [bot authorization flow](https://docs.discord.com/developers/topics/oauth2#bot-authorization-flow). No second bot token, Railway service, or OAuth callback URL is needed.

`/testwelcome` posts the currently saved Welcome Message template in the current channel. Like `/teststream`, it is restricted to `BOT_OWNER_USER_ID`, who must also have `FOUNDER_ROLE_ID`.

## Logging

All audit messages use Discord Components V2 containers with timestamps, reference IDs, actors, targets, reasons, before/after values, IDs, and relevant context:

| Category | Default channel | Coverage |
| --- | --- | --- |
| Case files | `1520858981227172000` | Kicks, bans, unbans, timeouts, and `/warn` cases |
| Entry log | `1520858940617785565` | Joins, leaves, and optional blocked invite-link moderation |
| Signal log | `1520859015905546380` | Message edits, deletes, bulk deletes, attachments, and transcript excerpts |
| Line log | `1520915998092558527` | Voice joins, moves, leaves, session duration, mute/deafen, camera, and streaming changes |
| Operation log | `1520916058272170185` | Bot startup, scheduled events, RSVPs, dashboard changes and publishing |
| Ticket log | `1520916058272170185` | Ticket creation, closure reasons and transcripts |
| System log | `1520859053012811876` | Channel creation/deletion/configuration, permission overwrites, role changes, member role assignments, nicknames, and user profiles |

Choose a private **Ticket log** channel under **Audit logging** for each server. The original server defaults to the operation log channel until you change it. Other servers start with no ticket log. Clearing this setting stops ticket records and transcripts from being posted. Bean invites members of the selected server's **Staff role** to private ticket threads.

`/warn member:<user> reason:<text>` sends the member a formal warning by DM and records the complete case in `#case-files`. If DMs are closed, the failed delivery is recorded in the case.

`/kick`, `/ban`, and `/timeout` provide bot-managed versions of Discord’s moderation actions. They enforce moderator permissions and role hierarchy, write identifiable audit-log reasons, DM the affected member through a Components V2 notice, and record DM delivery status in a single non-duplicated case log.

Bot-issued warnings, timeouts, kicks, and bans are stored in a sequential moderation ledger (`CASE-000001`, `CASE-000002`, and so on). Staff can use `/case number:<number>` to inspect one case, `/history member:<user>` to view a member’s ten most recent cases, and `/reason case:<number> reason:<text>` to correct a stored reason. Corrections retain their reason history and are logged in `#case-files`.

The ledger is stored at `RAILWAY_VOLUME_MOUNT_PATH/moderation-cases.json` when a Railway volume is attached. Set `MODERATION_CASES_PATH` to override its location. Without persistent storage, cases can reset after a redeployment.

The dashboard Cases tab provides staff-facing search and filters for case number, member, moderator, reason, action, status, and date. It includes case totals, 30-day activity, repeat-member indicators, member timelines, full reason-correction history, and audited case revocation. Dashboard corrections and revocations update the same persistent ledger and post a Components V2 audit entry in `#case-files`.

## Bean Protection

Bean Protection complements Discord AutoMod instead of replacing it. Discord remains responsible for blocking native spam and mention raids immediately. Bean listens for those executions, converts them into moderation cases, sends optional member notices, and preserves the incident in the Protection workspace.

With the Message Content intent enabled, Bean also detects per-member message floods and repeated-message spam. The first custom incident deletes the triggering message and records a warning. Repeated incidents inside the configured escalation window become progressively longer timeouts. Founder, Staff, Moderator, Administrator, Manage Messages, and Moderate Members accounts are exempt from behavioral enforcement.

Join-spike detection requires the Server Members intent. Staff can use `/raid enable reason:<text>`, `/raid disable reason:<text>`, and `/raid status`; while raid mode is active, every new arrival receives the configured quarantine role. Disabling raid mode deliberately preserves existing quarantine roles for staff review. Automatic raid mode is off by default and cannot be enabled until Bean can manage the selected quarantine role.

`/protection status` shows the current engine, raid, and Discord AutoMod state. `/protection incidents` shows recent evidence, while `/protection sync` creates or updates only the two rules named `Bean Protection · Discord Spam` and `Bean Protection · Mention Raids`. Syncing requires Manage Server and Bean also needs Manage Server; unrelated Discord AutoMod rules are never modified.

Every successfully quarantined member enters a persistent review queue. Staff can add notes and choose Release, Timeout, Kick, or Ban in the dashboard; bulk release is available when a raid is confirmed as a false positive. Timeout, kick, and ban decisions create standard moderation cases, while releases remain audited without creating a punitive case. `/quarantine list`, `/quarantine note`, `/quarantine release`, `/quarantine timeout`, `/quarantine kick`, and `/quarantine ban` provide the same workflow in Discord. New quarantine alerts also include quick Release and 10-minute Timeout buttons for moderators.

Emergency safety profiles coordinate a temporary server-wide response without overwriting the normal saved configuration. **Watch** tightens behavioral thresholds and raises Discord verification to at least Medium. **Raid** also enables new-member quarantine and raises verification to at least High. **Lockdown** requires explicit staff confirmation, enables quarantine, raises verification to Highest, and denies new messages, reactions, and threads for `@everyone` in public channels while leaving configured staff/log channels available.

Before activation, Bean snapshots raid state, verification level, and every affected `@everyone` channel permission. `/emergency activate`, `/emergency status`, and `/emergency restore` provide Discord controls; the Protection dashboard includes the same controls and an impact preview. Profiles restore automatically at expiry. Restoration is drift-safe: if staff deliberately change a managed value while the profile is active, Bean preserves that change instead of overwriting it. Interrupted activation and restoration work is detected and recovered automatically.

Protection settings, raid state, emergency snapshots and history, the latest 250 incidents, and up to 500 quarantine reviews are stored at `RAILWAY_VOLUME_MOUNT_PATH/bean-protection.json` when a volume is attached, or at `BEAN_PROTECTION_PATH` when overridden. The dedicated dashboard workspace controls detection thresholds, escalation times, alerts, member DMs, Discord rule sync, emergency profiles, raid mode, quarantine review, and incident history.

## Community Growth

Community Growth replaces ordinary message-count XP with five independent signals: **Presence**, **Spark**, **Support**, **Community**, and **Trust**. Profiles earn themed stages and descriptive titles, but there is no public “level 37” grind. Lifetime growth and achievements remain permanent while seasonal scores can start fresh.

- Meaningful messages grant limited Presence only after length, unique-word, cooldown, duplicate-content, per-channel, and daily checks.
- Reactions grant Spark only once per reactor per message, only on recent messages, and only up to the configured per-message and daily limits.
- Voice sessions grant Presence and Community only after the configured minimum session length and daily cap.
- `/kudos member:<user> reason:<text>` grants Support and Community with giver, recipient, pair-cooldown, and daily limits.
- A positive active day can grant one Trust point when the member has no active moderation case from the last 30 days.
- Staff recognition covers meaningful work Bean cannot observe, such as hosting an event, welcoming newcomers, or making a creative contribution.

Members can use `/profile`, `/achievements`, `/community leaderboard`, `/community season`, and `/community customize`. Right-clicking a member also exposes **Apps → View Bean Profile**. Members can customize their bio and accent color or keep their profile private; private profiles never appear on leaderboards.

The dashboard Growth workspace includes current-season metrics, all five trait explanations, sortable leaderboards, private staff profile search, achievements, quality controls, channel and role exclusions, staff recognition, special badges, seasonal resets, and a recent-growth audit timeline. Starting a season archives the previous leaders and resets seasonal traits only.

Community Growth uses `RAILWAY_VOLUME_MOUNT_PATH/community-growth.json` automatically when a Railway volume is attached. Set `COMMUNITY_GROWTH_PATH` to override the location. Meaningful-message scoring requires `ENABLE_MESSAGE_CONTENT_INTENT=true`; reaction and voice scoring continue without it.

## Temporary Voice Rooms

When a member joins the create lobby (`TEMP_VOICE_TRIGGER_CHANNEL_ID`, default `1520514900978307226`), Bean creates `— DISPLAY NAME'S ROOM` under the lobby's category, gives its creator room-management permission, moves them inside and sends them one DM with a settings panel. A blocked DM never cancels room creation or triggers a public fallback.

Bean needs Manage Channels, Manage Roles, Move Members, View Channels, Connect, and Speak in the lobby's server/category. The invite link above includes those permissions.

Tracked rooms are deleted after they remain completely empty for 10 seconds. Their IDs and owners are stored at `RAILWAY_VOLUME_MOUNT_PATH/temporary-voice.json` when a Railway volume is attached, or at `TEMP_VOICE_PATH` when overridden. The dashboard Voice Rooms tab can enable or pause creation, change the lobby, show active rooms and occupants, and delete a room immediately.

While connected to their room, the creator can use the DM buttons or open a private copy in the server with `/room panel`. Bean updates the same panel after a change. If the panel goes missing, run `/room panel` again.

- **Rename** and **Member limit** open short forms. A limit of `0` means unlimited. The existing `/room limit members:<0-99>` command still works.
- **Lock** denies Connect and **Hide** denies View Channel for `@everyone`. Explicit role and member permissions still apply. Unlock and Show restore only overrides changed by Bean. Existing server restrictions are left in place.
- After locking the room, choose **Add member** and paste a Discord user ID or member mention. The guest must belong to this server and be eligible to join. They can see and join this room even when hidden. Bean updates the owner's private panel without messaging or moving the guest.
- **Revoke access** removes the guest permissions Bean added. It leaves connected guests in place and preserves other permissions. The guest list survives unlocking, relocking and bot restarts until the room closes or the owner revokes access.
- **Refresh** reads the latest settings from Discord. Bean retires the DM controls when the room closes. Each action checks the server, room, creator and current voice connection again, including after a restart.

Optional systems can be enabled from their dedicated dashboard pages. Reaction roles are created there by connecting any existing Discord message link and emoji to any manageable role; no Rules channel or Verified role is required. See [.env.example](.env.example) for deployment and storage options.

The stream monitor supports four dashboard-controlled behaviors under **Creator Notifications → Twitch Live**: announce one featured creator while giving other streamers the live role (the migration default), announce every streamer and give them the live role, announce only one selected creator, or use the live role without announcements. The featured creator and Broadcasting role are selected from Discord in the dashboard; `FEATURED_STREAMER_USER_ID` and `LIVE_ROLE_ID` remain the first-run defaults. Enable `STREAM_MONITOR_ENABLED` and the Discord Developer Portal Presence Intent to use it.

The dashboard Live Embed tab controls both the featured Twitch announcement and the YouTube upload notification templates, including advanced embed fields, link buttons, and embed-safe divider/spacer layout blocks. Twitch settings are stored in `stream-embed.json`; YouTube settings are stored separately in `youtube-embed.json`. Both automatically use `RAILWAY_VOLUME_MOUNT_PATH` when a volume is attached. Use `DASHBOARD_STREAM_EMBED_PATH` and `DASHBOARD_YOUTUBE_EMBED_PATH` to override those locations.

The YouTube upload monitor watches up to three dashboard-selected channels through YouTube's public channel feeds every five minutes by default. Add channel IDs, handles, or channel URLs under **Creator Notifications → YouTube Upload**; all sources share the saved destination and notification design, while duplicate history is tracked independently for every channel. It can ping the `NEW UPLOAD` role and uses a Components V2 notification with the large video thumbnail plus a `Watch on YouTube` button. Previously seen video IDs are stored in `youtube-upload-state.json`, so restarts do not resend old uploads. The `YOUTUBE_*` variables in `.env.example` provide the first-run default source, polling interval, role, destination, and storage settings.

The Welcome Message tab provides a block-based Components V2 composer for automatic member greetings, matching the normal Messages layout. It supports uploaded header images, accent colors, text/divider/spacer blocks, accessory and action-row buttons, Unicode or custom server emoji on buttons, and member/server placeholders. New members are welcomed in `WELCOME_CHANNEL_ID` (default `1520407983354544171`). Settings are stored in `welcome-embed.json` on the Railway volume, or at `DASHBOARD_WELCOME_EMBED_PATH` when overridden. Enable the Server Members Intent in Discord and set `ENABLE_SERVER_MEMBERS_INTENT=true` so join events reach the bot.

Announcements with link buttons use a Discord Components V2 container so the buttons render inside the same bordered announcement block. Each button can optionally show a Unicode emoji or a custom Discord emoji such as `<:name:id>`. Buttonless announcements continue to use standard Discord embeds.

Member and role mentions in notification message content are enabled for real announcements, `/teststream`, and `/testyoutube`.

To keep live, YouTube, and welcome embed settings across Railway restarts and redeploys, attach a volume to the bot service (for example at `/data`). Railway provides `RAILWAY_VOLUME_MOUNT_PATH` automatically and the bot stores the settings and YouTube upload state files there. The dashboard shows whether storage is persistent and keeps separate browser backups that can restore missing server-side settings when the dashboard is reopened.

`/teststream` posts the currently saved live embed in the channel where the command is used. It is restricted at runtime to `BOT_OWNER_USER_ID`, who must also have `FOUNDER_ROLE_ID`; both IDs have UNDR CTRL defaults in `.env.example`.

`/testyoutube` posts the currently saved YouTube notification using the first configured channel's latest video when available. It has the same owner-plus-Founder restriction as `/teststream` and does not alter the upload monitor's seen-video state.

## Dashboard

Configure Discord OAuth to enable the browser dashboard. Railway will expose it at your service URL:

```text
https://your-service.up.railway.app/
```

The Settings workspace includes a persistent Configuration Center for general channels, roles, storage, Discord permissions, privileged intents, dashboard access, and audited change history. Every bot system now owns its enable switch on its dedicated feature page; disabled systems remain accessible but appear muted in the sidebar. Bean Protection has its own workspace for native AutoMod sync, behavioral thresholds, escalation, raid controls, quarantine review and bulk release, quarantine configuration, and recent incidents. Community Growth has a dedicated workspace for profiles, anti-farming controls, leaderboards, recognition, achievements, exclusions, and seasons. The Audit Logs page owns the case, member-entry, message, voice, operation, system, and ticket log destinations instead of mixing them into general channel settings. Settings write to `dashboard-settings.json` on the Railway volume, or to `DASHBOARD_SETTINGS_PATH` when explicitly configured. Saved channel and role choices are available to active systems immediately. Gateway intent changes and enabling a monitor that was disabled during startup still require updating the Discord Developer Portal/Railway variables when applicable and restarting Bean.

The dashboard is Discord-only. Set `DASHBOARD_DISCORD_OAUTH_ENABLED=true`, `DASHBOARD_PUBLIC_URL`, and `DISCORD_CLIENT_SECRET`, then add `DASHBOARD_PUBLIC_URL/auth/discord/callback` to the application's OAuth2 redirects in the Discord Developer Portal. Access follows the bot owner, Founder, Staff, and Moderator roles. Read and write permissions are enforced by the API, not only hidden in the interface.

The dashboard header includes a persistent notification inbox for cases, failed scheduled posts, bot errors, and join spikes. Message, Mailbox, Welcome, Twitch, and YouTube builders keep browser version history with autosave, undo, redo, and duplication. Welcome and creator-notification drafts can be test-sent from the dashboard without resolving real member or role pings. Staff filters, the current workspace, and compact-density preference are remembered per browser.

The dashboard sends messages through the running bot, so no restart or slash command is needed. The bot must already be online, and it must have permission to send messages and attach files in the target channel.

The Mailbox tab builds Components v2 posts for updates, news, announcements, and community notices. Posts can be sent immediately or scheduled for a future date and time; Bean checks the queue every five seconds and retries failed publications up to three times. Choose any writable server channel from the dashboard selector. Scheduled posts retain the selected channel, while `MAILBOX_CHANNEL_ID` supplies the default selection.

The Messages, Mailbox, Creator Notifications, and Welcome builders load their destination selectors from Discord. Only server channels the bot can view and send messages in are listed, grouped by Discord category. A previously saved channel that is deleted or no longer accessible remains visible as unavailable until another destination is selected.

The original server's Scheduled Mailbox queue is stored at `RAILWAY_VOLUME_MOUNT_PATH/scheduled-mailbox.json` when a Railway volume is attached. Set `MAILBOX_SCHEDULE_PATH` to override its location. Additional servers use `guilds/<server-id>/scheduled-mailbox.json` beside that file. Manage the queue in the dashboard. If a queue cannot be read, Bean reports the error in that server's health panel and retries on subsequent checks. A failed operation log entry does not cause a delivered post to be sent again.

The Overview tab includes a Bot Health panel for deployment uptime, Discord gateway latency, API availability, persistent-storage state, and errors captured during the current deployment. Beside it, the Activity Feed combines recent joins and departures, moderation activity, Mailbox publications, and temporary-room changes. Its newest 2,000 entries use `RAILWAY_VOLUME_MOUNT_PATH/activity-feed.json` when a Railway volume is attached, or `DASHBOARD_ACTIVITY_PATH` when overridden. These views are authenticated dashboard features and do not add public Discord commands.

The Members tab searches the connected Discord server by display name, username, or member ID. A profile combines current Discord details with join and departure history, moderation cases and warnings, temporary-room history, and recent slash-command interactions with Bean. General bot startup and system actions are deliberately excluded from the public Activity Feed. Member-aware history begins accumulating after this version is deployed; existing moderation cases are available immediately.

The Analytics tab provides 7, 30, and 90-day views of joins and leaves, voice-channel join hours, moderation actions, active-member counts, and Mailbox publishing. Mailbox engagement counts reactions on Bean's 50 most recent messages in the configured Mailbox channel and requires View Channel and Read Message History permissions. Online-member analytics also require `ENABLE_PRESENCE_INTENT=true` and the matching Discord Developer Portal intent.

While the authenticated dashboard is open, it checks every ten seconds for new moderation cases, failed Scheduled Mailbox posts, captured bot errors, and unusual join activity. Five or more joins within five minutes trigger a join-spike notification. These cozy notification cards appear without refreshing and link directly to the relevant Dashboard workspace.

### Bean's server profile

Select the server in the sidebar and open **Settings → Bean profile**. Bean's owner can change the nickname, avatar, banner and bio for that server. Bean needs **Change Nickname** in the server to change its nickname. Discord keeps the account username and tag across servers.

- Use the reset button beside one field to restore that field alone. **Reset server profile** restores all four in the selected server.
- Clearing the nickname or bio previews the account value before you save. Unsaved changes stay in the current tab while you visit other dashboard pages. Switching servers or using the profile's **Refresh** button prompts you before discarding a draft.
- Image resets upload the bundled blue Bean avatar and banner to that server. This works even if a previous dashboard version overwrote the account artwork. Other servers continue to show their own overrides or the current Discord account images.
- Resetting the name or bio removes the server override. The preview uses the last successful server bio stored in `server-profile-<server-id>.json` beside the dashboard settings, since discord.js does not return the bio on a guild member. Keep that folder on a persistent volume.
- Discord has one live presence for the bot. The existing rotation still loads at startup from `DASHBOARD_PRESENCE_PATH`, the Railway volume, or the local presence file. The deployment uses `PRESENCE_TEXTS`, `PRESENCE_ROTATION_SECONDS` and `PRESENCE_TEXT` as defaults. The dashboard cannot change or automatically restore presence.

**One-time account artwork repair.** On startup, Bean#2164 restores its original blue avatar and banner for DMs and servers using the account defaults. This leaves custom server profiles alone. Bean records completion in `bean-artwork-restored-<bot-id>.json` on the Railway volume or beside the configured settings or saved messages file. Keep that receipt across deployments to prevent reapplying the artwork. If no persistent location is configured, automatic repair is skipped. In that case run `node scripts/restore-bean-artwork.js` once in the service environment with its existing bot token.

Saved dashboard messages are shared only within their server. On Railway, attach a persistent volume if you want them to survive redeploys. When a Railway volume is attached, the bot automatically stores saved messages at `RAILWAY_VOLUME_MOUNT_PATH/saved-messages.json`; you can override that with `DASHBOARD_SAVED_MESSAGES_PATH`.

The dashboard also keeps a browser backup after each successful save. If Railway starts with an empty store, opening a browser that still has that backup can repopulate the shared store.

## Adding Commands

Create a new file in `commands` that exports:

```js
const { SlashCommandBuilder } = require('discord.js');

const data = new SlashCommandBuilder()
  .setName('example')
  .setDescription('Describe the command.');

async function execute(interaction) {
  await interaction.reply('Hello from UNDR CTRL.');
}

module.exports = { data, execute };
```

Then run:

```bash
npm run deploy:commands
```

### Automatic role on join

Open **Welcome message → Role on join**, select a role, and choose **Save join role**. Choose **Disabled — no automatic role** to turn it off. This setting is separate for each server and works independently of the welcome-message toggle. It affects future human members, not existing members or bots. Members with pending membership screening receive the role after screening completes.

Bean needs Manage Roles and its highest role must sit above the assigned role. Enable Server Members Intent in the Discord Developer Portal and set `ENABLE_SERVER_MEMBERS_INTENT=true` on Railway. The dashboard checks the selected role before saving; if permissions or the role change later, assignment failures appear in the bot logs. The optional `AUTO_JOIN_ROLE_ID` environment variable supplies the original server's default.

### Message sender and downloadable files

The Discord Message builder offers **Send as → Bean** or **Discord webhook**. Select Discord webhook and paste its URL, copied from Discord channel settings → Integrations → Webhooks. The message uses that webhook’s existing name and avatar, with Discord’s APP badge. Select the matching destination channel in the current server; Bean verifies the webhook belongs to that server and channel before publishing. For a thread, use its parent channel’s webhook. No webhook creation or Manage Webhooks permission is needed by Bean. The URL is used only for sending and is not included in saved messages or browser draft history; paste it again when loading a saved message.

Use **Header image** for the large picture, text blocks for the title/description (and a `## Download` heading), and **Downloadable files** for ZIPs, PDFs, and other downloads. File cards appear beneath the content/buttons inside the message container. Files are included in server-saved messages and can be removed individually. Large drafts may exceed browser backup storage; use **Save Message** to retain them on Bean's persistent storage.

The defaults are `DASHBOARD_MAX_UPLOAD_MB=60` per file and `DASHBOARD_MAX_BODY_MB=128` per request. Existing Railway environment overrides remain in effect: update those values if they still use lower limits. Up to 10 attachments total are supported, including the header image. Discord's server upload limits still apply to bot and webhook posts. JSON uploads use base64 (roughly one-third extra space), and saving sends the saved-message collection, so larger collections may need a higher request limit or fewer attached files.
