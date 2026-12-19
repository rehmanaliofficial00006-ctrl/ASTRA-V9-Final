# ASTRA V9 — live API and command validation
Date: 2026-12-19 (Pakistan time)

This report covers five configured providers, the newly added commands and the full local
test suite. The bot was not paired to a real WhatsApp account. Live command checks invoked
the actual plugin run() method using a simulated WhatsApp context and real provider requests.
No provider response text, personal details, credentials or adult media are retained here.

## Live observations

| Provider / route | Live finding |
| --- | --- |
| Kyzz /api/ai/deepai | HTTP 200; valid text result. All seven Kyzz-backed AI commands returned replies. |
| Neoxr /api/country | HTTP 200; valid country data, .astracountry returned a reply. |
| Neoxr /api/yts | HTTP 200 on initial live request; eight supported results. A second request through .vsearchapi returned a provider quota/limit error. No forced retry or alternate provider. |
| Cuki /api/search/pinterest | HTTP 200; valid search results, .astrapins returned links. |
| Aqua /api/deepseek-pro | Initial timeout, then HTTP 500. |
| Aqua /api/meta-ai, /api/claude-4-5, /api/gpt-oss2b | HTTP 500. Individual legacy endpoints remain upstream-dependent. |
| Aqua /api/glm47 | HTTP 200 valid result; switched new .aquaask to GLM 4.7 and verified its actual command returned a reply. |
| Aqua /api/ai/webpilot | HTTP 200 in a separate small endpoint probe. |
| Fish Audio /v1/tts | Single authorized, short attempt returned HTTP 402 (credit/billing). No synthesis audio from Fish Audio and no additional attempts. |
| Keyless YouTube search | Initially failed; direct public HTML fetch worked. Reworked .vsearch to use bounded native fetch. Actual plugin retest returned a result list without a key. |

## Fixes

- Use the working Aqua GLM 4.7 route for new Aqua AI queries, allowing 45 seconds for
  Aqua and 30 seconds for Kyzz. Keep direct-provider commands independent.
- Use credential-free native HTTPS fetch for new keyless search, with 25-second timeout,
  5 MiB response cap, no redirect and no account/cookies. Continue using the defensive
  ytInitialData parser. The external website can still change or deny access.
- Add free local English synthetic speech via FFmpeg libflite + libmp3lame.
  Direct: .astravoice local|Hello from Astra (also .fishsay local|Hello).
  Automatic fallback if the default Fish voice returns billing/quota/missing key,
  unless FISHAUDIO_LOCAL_FALLBACK=0. A specified Fish voice ID is never replaced.
  Explicit local mode never calls Fish Audio. Host must support FFmpeg's flite filter.
  Only English/ASCII text is supported in this local fallback, with a synthetic English
  voice, not Fish voice cloning or the original Fish voice.
  A real local synthesis returned 12,716 MP3 bytes (ID3 header). Plugin audio dispatch
  was simulated; actual WhatsApp voice delivery was not tested.
- New local voice also reports upload failures safely.
- No changes to the 300,000,000-byte downloader cap or owner/privacy gates.
  Names searched by .vsearchapi and .vsearch are limited to non-adult YouTube results
  with independent five-minute pick sessions. .xv/.ph search only the private saved
  catalog. No site-wide adult searches, explicit media or actual adult downloads
  were accessed or tested.

## Command matrix

| Command | Validation |
| --- | --- |
| .astrai, .astracode, .astrasummary, .astratranslate, .astrarewrite, .astraquiz, .kyzzask | Live provider replies through command handlers |
| .aquaask | Live provider reply after route fix |
| .astracountry, .astrapins | Live command replies |
| .vsearchapi | Live initial endpoint result; subsequent command hit quota; mocked result selection passed |
| .vsearch | Live successful command retest after native fetch fix; mocked selection passed |
| .astravoice, .fishsay | Shared Fish TTS route tested once (HTTP 402); free local command generated MP3; mocked Fish MP3 and access checks passed |
| .providerstatus, .providermenu | Local command output verified |
| .providertest | Underlying individual provider checks verified with live requests; Fish Audio command test intentionally only reports key configuration |
| .xv, .xvideos, .ph, .pornhub | Offline route/permissions/catalog/300 MB and simulated delivery checks; no external media fetched |

## Automated validation

Root dependencies: 1,007 packages installed. APIHub dependencies: 17 packages installed.
The first comprehensive run passed checks up to the source scan, which found the missing
APIHub dependency @distube/ytdl-core. APIHub installation corrected the environment;
the repeated complete source scan found no errors and zero unresolved imports.

Final targeted suite: 10 provider tests, 8 keyless/video search tests, 8 private downloader
tests, all passed. Registry scan reports 8,910 command names, 4,925 menu entries.
This does not mean every one of those legacy commands was tested with its live external service.
No 300 MB media was actually transferred to WhatsApp; a sparse file verifies the size boundary.
Real downloads require installed yt-dlp (provided by the project's Dockerfile or separately
installed on other hosts), supported media formats, sufficient space, network, access and rights.
Runtime use of the local TTS on your host requires FFmpeg with flite and libmp3lame.

The account-side Fish Audio billing status and Neoxr quota require action by their account owner.
The zip includes the user's private .env; do not share it publicly. Rotate exposed API keys if needed.

Final complete rerun: `npm test` exited 0 after both dependency installs and the fixes.
Source audit: 7,232 JavaScript files, 494 JSON files, 16,399 imports, zero errors,
zero unresolved imports. Full local integration checks passed.
