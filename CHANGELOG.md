# Live API validation and reliability update (2026-12-19)

- All five configured API providers checked with small real requests.
- Aqua's failed DeepSeek route replaced for .aquaask with live-tested GLM 4.7; extended AI timeouts.
- Keyless .vsearch uses a bounded native HTTPS request and passed live plugin retest.
- Fish Audio HTTP 402 billing error: add free local English speech using host FFmpeg
  libflite, with explicit local mode and default-voice fallback on billing/quota/missing key.
- Neoxr search initially returned results, then quota error remains account-side.
- 300 MB file-backed size limit unchanged. Local mocked downloader validation passed.
- Details, exact live versus simulated scope and remaining limitations: LIVE-API-TEST-REPORT.md.

# Independent video search comparison update

- Added .vsearchapi (Neoxr official YouTube Search route) and .vsearch (keyless YouTube search). Independent, expiring result lists with pick command.
- Both owner-private, for authorized non-adult video downloads only. API and keyless modes do not silently fallback into one another.
- Seven mocked tests passed; live service/WhatsApp access unverified.

# 300 MB private video catalog update

- Increased private direct-download cap to 300 MB (decimal), with ten-minute download timeout. File-backed delivery sends large files as MP4 documents.
- Added owner-maintained saved-title search, selection, addition and deletion on existing .xv/.ph commands. No external site-wide search.
- Private catalog excluded from project commits, Docker builds and the source-backup command. Eight mocked downloader checks passed; no live media accessed.

# Private direct-video command update

- Added .xv / .xvideos and .ph / .pornhub. Owner-only private chat, explicit opt-in, direct public video links only, no credentials/cookies or proxy configuration.
- Added five mocked tests for direct-link validation, permission gates, temp cleanup, size limits and arguments.
- Original provider commands and keys preserved.

# API provider pack — 2026-12-19

- Integrated Kyzz, Neoxr, Cuki, Aqua and Fish Audio environment keys.
- Added 15 command names across 14 modules; Kyzz/Aqua fallback, country brief, Pinterest search, Fish Audio, provider status/menu/test.
- Fixed misrouted Neoxr key in Bing search, corrected AniList request metadata, protected Fish Audio credits, and added nine offline provider tests.
- See API-PROVIDER-UPDATE.md for complete setup and verification limits.

# ASTRA V9

See [ASTRA-V9.md](ASTRA-V9.md) for the current release, commands, tests and deployment checks. Earlier release notes follow.

# Abdul MD 8.0.0

This release is based on all-main-fixed.zip, version 7.2.1. Abdul MD branding and the original CREDITS.md are retained.

## Commands and compatibility

The runtime accepts 8,882 names. The compact menu includes all 5,070 primary entries, 3,775 aliases and 37 v7 routes automatically in 13 categories. The v8 definitions include 105 names after the count commands were consolidated. All names in the supplied archive still resolve. See BUG_FIX_REPORT.md for results, setup changes and remaining warnings.

- .speed reports local response time without an argument. Reply to a video with .speed 1.5 for the original media function.
- .storage retains RPG inventory. .storage system is an owner-only disk report.
- .theme selects an individual theme. .settheme sets the owner's global default. The previous owner theme handler remains owner-only at .v7theme.
- .lang ur now chooses Urdu script. Use .lang roman for Roman Urdu. The original language handler remains accessible as .v7lang.
- .tutorial without arguments keeps the original guide. .botstatus gives an uptime summary. The old slot report is available at .myslot or .v7botstatus.
- .fav add ping and .fav remove ping are supported alongside .fav ping and .unfav ping. Version 8 imports the legacy favorites list on first use. Changes are kept separately after that. Personal lists require private chat.
- Group administrators control new welcome and goodbye messages. The existing owner restriction on .welcomestyle and .goodbyestyle is preserved. Owner-only controls and group-only settings remain separate. .ram and .cpu now require owner authorization.
- All 37 compatibility routes follow. The original handler receives its original trigger.

.alive → .v7alive  
.allmenu → .v7allmenu  
.apistatus → .v7apistatus  
.backup → .v7backup  
.botstatus → .v7botstatus  
.category → .v7category  
.clearcache → .v7clearcache  
.cleartemp → .v7cleartemp  
.cpu → .v7cpu  
.fav → .v7fav  
.favorite → .v7favorite  
.favorites → .v7favorites  
.goodbye → .v7goodbye  
.goodbyestyle → .v7goodbyestyle  
.health → .v7health  
.help → .v7help  
.lang → .v7lang  
.language → .v7language  
.listmenu → .v7listmenu  
.menu → .v7menu  
.menuall → .v7menuall  
.ping → .v7ping  
.ram → .v7ram  
.reloadplugins → .v7reloadplugins  
.resetgoodbye → .v7resetgoodbye  
.resetwelcome → .v7resetwelcome  
.runtime → .v7runtime  
.setgoodbye → .v7setgoodbye  
.setwelcome → .v7setwelcome  
.speed → .v7speed  
.storage → .v7storage  
.theme → .v7theme  
.tutorial → .v7tutorial  
.uptime → .v7uptime  
.welcome → .v7welcome  
.welcomestyle → .v7welcomestyle  
.zaban → .v7zaban

## Display and administration

- Ten canvas themes, personal and default preferences, automatic full command delivery, text fallback, search, suggestions, command information, private recent names, usage statistics and favorites.
- Custom join and leave cards, ten styles, fallback profile images, customizable backgrounds, mention and date tokens and group navigation.
- Roman Urdu as the default for new screens, four-language navigation and common responses, and a request-scoped legacy phrase dictionary. Translation coverage is partial for the imported packs.
- A responsive Studio tab extends the existing authenticated admin panel. It shows live memory and average CPU, controls menu appearance and greeting defaults, and works alongside the existing command, API, users, premium, maintenance and backup views.

## Runtime

Registry snapshot caching, media queue limits, pinned HTTP transfers, bounded temporary files, reconnect backoff, shutdown cleanup, locally stored preference recovery and additional offline tests. See BUG_FIX_REPORT.md and SOURCE_AUDIT.json for verification limits.
