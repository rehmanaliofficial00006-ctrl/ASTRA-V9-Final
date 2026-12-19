# ASTRA V9 — API Provider Pack

**Latest validation (19 Dec 2026):** See LIVE-API-TEST-REPORT.md for actual
live API/command results and account-side limitations. Earlier verification notes
below describe the previous builds, before this live test.

This private build integrates five user-supplied keys through private environment variables:
KYZZ_API_KEY, NEOXR_API_KEY, CUKI_API_KEY, AQUA_API_KEY, and FISHAUDIO_API_KEY.
No credential values are embedded in the new JavaScript files, tests, catalog, changelog, or this guide.

## Setup (local, VPS, or Pterodactyl)

1. Extract the ZIP into a private folder. For local use, copy .env.example to .env.
2. Edit the existing .env and set OWNER_NUMBER to your own WhatsApp number including country
   code, without +. For Pakistan, use 923XXXXXXXXX. Do not send the keys in chat.
3. Keep existing deployment settings or set a strong OWNER_MENU_PASSWORD if using web admin.
4. Run using Node 22.17+, 24+, or 26+ as required by the original project:
   ```sh
   npm ci
   npm start
   ```
5. Pair the bot and run .providerstatus as the owner.
6. Optional: .providertest all makes small live requests to four providers. It may use
   API quota; Fish Audio is only checked for configured key presence (no synthesis).
7. If the owner uses .astravoice Hello from ASTRA, Fish Audio will synthesize speech
   directly and may charge credits.

The private variables file is supplied separately. Do not upload this ZIP or
the .env to a public repo, send it to another person, or store it in a shared location.
The existing .gitignore and .dockerignore exclude .env. For Railway / container deployment,
enter all five provider variables, OWNER_NUMBER, and other applicable settings in the
hosting dashboard's private Variables panel and deploy source without .env.
Hosting environment values take precedence over local .env. Stored admin overrides may
take precedence as in the original project; restart after changing provider keys because
some old plugins cache their config when loaded.

## New commands (15 trigger names, 14 modules)

| Command | Provider | Example |
| --- | --- | --- |
| .astrai | Kyzz → Aqua fallback | .astrai Explain JavaScript |
| .astracode | Kyzz → Aqua fallback | .astracode Node.js REST API example |
| .astrasummary | Kyzz → Aqua fallback | .astrasummary Paste an article |
| .astratranslate | Kyzz → Aqua fallback | .astratranslate Urdu\|Good morning |
| .astrarewrite | Kyzz → Aqua fallback | .astrarewrite Please send the report now |
| .astraquiz | Kyzz → Aqua fallback | .astraquiz Computer networks |
| .kyzzask | Kyzz only | .kyzzask What is Python? |
| .aquaask | Aqua GLM 4.7 only | .aquaask Explain SQL |
| .astracountry | Neoxr | .astracountry Pakistan\|Turkey |
| .astrapins | Cuki | .astrapins Mountain landscape |
| .astravoice | Fish Audio | .astravoice Hello from ASTRA |
| .fishsay | Fish Audio | Alias for .astravoice |
| .providermenu | Local menu | .providermenu neoxr 2 |
| .providerstatus | Local status | .providerstatus |
| .providertest | Live check; may consume quota | .providertest kyzz |

Owner-only: .astravoice, .fishsay, .providerstatus and .providertest.
The existing .abdulaivn/.abdulvn/.aivn commands are also owner-only now to protect
Fish Audio credits. Fish Audio auto-response voice generation is OFF unless explicitly
enabled with FISHAUDIO_AUTO_VOICE=1. Non-Fish auto voice behavior is unchanged.
The new TTS command returns MP3 audio; the legacy voice-note command uses the
bot's existing FFmpeg conversion. To pick a licensed/authorized Fish Audio voice, set
FISHAUDIO_VOICE_ID or use .astravoice <32-character voice ID>|<text>.
The default Fish model is s3-pro, configurable via FISHAUDIO_MODEL. Fish Audio can
charge for synthesis. Do not enable automatic voice or disclose keys without considering cost.
Fish Audio docs: https://docs.fish.audio/features/text-to-speech

Other provider endpoint routes were based on the existing project, not newly guessed API paths.
Kyzz fallback sends the same AI prompt to Aqua only if Kyzz fails. Use .kyzzask or .aquaask
to limit a prompt to one provider. Do not submit private information to third-party AI services.
The new Cuki search returns up to 5 deduplicated Pinterest links, not downloaded images.
Neoxr country results are formatted as a single brief or two adjacent country briefs.

The existing provider commands are still available, subject to entitlement, their original
requirements, quota, and upstream endpoint availability. Use .providermenu <provider>
to browse their names; provider status reports configuration, not guaranteed API access.

## Reliability & key handling

- Fixed routes, HTTPS, no credential-bearing redirects in the new request helper.
- Timeouts, response body size caps, bounded provider concurrency, no automatic retries
  inside provider calls, and redacted user-facing errors.
- Existing API admin store and environment store synchronize the five provider values.
- Corrected old .bingimage/.carigambar/.imagesearch to use its actual FAA_API_KEY
  instead of sending a Neoxr credential to FAA. These still need FAA credentials.
- Corrected the AniList .findanime/.carianime request variable and removed the
  inaccurate Neoxr dependency metadata for those commands.
- Added targeted redaction for the five environment keys in normal bot replies and
  console logs. This is not a full security audit of all legacy scripts.

## Verification

Run the independent mocked integration suite without external requests:
```sh
npm run test:providers
node test/v9.cjs
```
The new suite passed all 9 tests (key mapping, fallback, errors, parsing, TTS,
bounds, access control, plugin dispatch, and menu output). The existing V9 test passed.
The full registry catalog was updated from the previous checked-in audit plus the
new modules; 8,577 names, 4,883 displayed entries, after duplicate removal.
The complete npm dependency installation and full bot runtime tests were not possible
in the restricted build environment (dependencies were not cached). No real API key was
sent to an external service, no Fish Audio credits were consumed, and no actual WhatsApp
session was started. Test live services on your hosting account after pairing.
Run `npm run commands` to independently rebuild the complete command audit after
installing dependencies, and `npm test` for the entire suite.

Security: these credentials were supplied in chat; consider rotating them after
deployment. Replace the .env values on your server with the new keys if you rotate them.

## Private direct-video command update

.xv / .xvideos, .ph / .pornhub, .xn / .xnxx and .rtd / .redtube are owner-only private-chat commands. An adult owner must explicitly opt in with ADULT_DOWNLOADS_ENABLED=1 and restart. Use only publicly accessible, consensual adult videos the owner is authorized to download. No playlists, browser cookies, logins, paywall or restrictions bypass. No extra API keys are needed.

The size limit is now 300 MB (300,000,000 bytes) and the download timeout is ten minutes. Files over 64 MiB use document delivery, with a local file path passed to Baileys instead of loading the entire video into a JavaScript buffer. Files are deleted after the upload completes or fails. Hosting disk, network, WhatsApp upload limits and the supported MP4 format still apply.

Plain names are sent to the corresponding website. The first valid video result downloads automatically. The explicit search subcommand uses the owner's saved catalog, stored locally in .astra-private/video-catalog.json (or under the configured data volume). Saved titles stay local during catalog searches. The source/archive exclusions cover the catalog folder; chat history or other host-level backups may still retain private information.

- .xv add <title>|<authorized direct link> — save a title and link
- .xv search <title> — find up to 10 matching saved titles
- .xv <title> — download the first public result automatically
- .xv pick <ID> — download the selected saved link
- .xv remove <ID> — delete a saved link
- .xv <direct link> — download a direct authorized video link

The same subcommands work for .ph, .xn and .rtd. Use .xn <name> for XNXX and .rtd <name> for RedTube. The .rt alias still shows uptime. Catalog entries are separated by command/site ID, and IDs are stable. It supports up to 200 entries. The commands continue to require yt-dlp installed in the existing bot's bin directory or system PATH.

Verification: npm run test:private-downloaders passed eight mocked tests, including the 300 MB physical size boundary with a sparse test file, catalog matching, owner checks, large-document dispatch and cleanup. No live website downloads or real WhatsApp 300 MB uploads were performed. The nine previous provider tests also passed.


## Independent non-adult video search comparison

Two new owner-only private-chat command names:

| Command | Search engine | Example |
| --- | --- | --- |
| .vsearchapi | Neoxr API | .vsearchapi Python beginner tutorial |
| .vsearch | Keyless YouTube | .vsearch Python beginner tutorial |

Usage: Each command shows up to eight supported YouTube video results. Select a result with
.vsearchapi pick 1 or .vsearch pick 1. Result lists are independent, kept only in memory
for five minutes and separated by owner/chat. No saved links or extra API keys are needed.
Neoxr uses the existing NEOXR_API_KEY. The keyless version uses the existing YouTube
HTML search parser and never falls back to Neoxr. Both use yt-dlp for downloadable
authorized MP4 media, same 300 MB limit, with larger files delivered as documents.
They do not search adult sites; unsupported hosts, obvious adult intent, age-restricted
results and live streams are filtered when recognizable. Download only content for which
you have permission.

The current public Neoxr API Collection documents GET /api/yts?q=<query>&apikey=<key>
and marks it as a premium route. See https://api.neoxr.eu/api . Your account may not
have access or sufficient quota. API errors are reported separately rather than silently
falling back, so the two commands can be compared fairly. Keyless search may be affected
by YouTube changes or network limits. The new independent tests passed seven mocked
checks; no real API requests using your credentials, no live downloads and no actual
WhatsApp uploads were performed. Run npm run test:video-search to repeat the tests.

The .xv and .ph features remain unchanged.

## Live reliability patch (latest build)

Aqua now uses the verified GLM 4.7 route; its former DeepSeek route failed upstream.
Kyzz and Aqua have increased AI response budgets. Keyless .vsearch uses direct
public HTML via native fetch, bounded to 5 MiB and 25 seconds, and stays independent
of Neoxr. Neoxr search returned results, then reached a quota limit.

Fish Audio responded with HTTP 402 on the single permitted live synthesis test.
Use .astravoice local|Hello or .fishsay local|Hello for free local English synthesis
(no provider request). FFmpeg must have the flite filter and libmp3lame encoder.
The same synthetic local voice is used automatically after billing/quota/missing-key
errors for default Fish speech, unless FISHAUDIO_LOCAL_FALLBACK=0. A specifically
selected Fish voice ID is never substituted. This is different from Fish Audio.
