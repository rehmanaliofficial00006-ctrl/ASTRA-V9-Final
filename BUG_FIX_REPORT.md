# Abdul MD 8.0 repair notes

## Upgrade

Extract into a clean directory. Keep a separate backup of your data, settings and sessions. Follow INSTALLATION_GUIDE.md and run `npm ci --include=optional` before testing. The default command prefix in these examples is a dot.

A Kyzz key was embedded in the original settings. Rotate that key if it is yours and set `KYZZ_API_KEY` privately if you use Kyzz features. The two LoLHuman commands read `LOLHUMAN_API_KEY`. Keep credentials out of the source archive. There has been no full review of secrets in every imported plugin.

## Commands

| What to try | Expected result |
| --- | --- |
| `.menu all` | Receive the complete menu with all 8,882 registered names. |
| `.menu aliases` | Browse all 8,882 registered names, including the 37 v7 compatibility routes. |
| `.searchcmd font` | Find matching commands, including shortcuts. |
| `.help fontscript` | See the corresponding style and usage. |
| `.font list` | Preview 40 styles by name and number. |
| `.font Pearl \| Abdul MD` | Produce ✧  𝓐𝓫𝓭𝓾𝓵 𝓜𝓓  ✧ |
| `.font 04 \| Abdul MD` | Produce ◇  𝔸𝕓𝕕𝕦𝕝 𝕄𝔻  ◇ |
| `.fontdouble` | Reply to a text message to convert it to double-struck letters. |
| `.unique Ali, ali, Sara` | Keep the first spelling of each item. |
| `.dedupe` | Remove repeated lines from a quoted list, preserving case. |
| `.previewtheme 10` | Preview the Pakistan Edition card. |

The formatter runs locally. It uses Unicode lettering for Latin text, so the exact glyphs depend on the recipient's device. Signatures also work around Urdu and other scripts. Card rendering uses local typefaces including Noto Naskh Arabic and Noto Sans Devanagari when installed. See theme-preview.jpg.

## Repairs

- The supplied plugins made competing claims on 157 distinct triggers. Each trigger now has one registration before v8 compatibility routing. Aliases still reach the selected handler. The updated tests reject duplicate registrations, fully shadowed plugins and lost routes.
- Combined overlapping font, case conversion, list, word count and command count implementations. The active command plugin count went from 4,228 to 4,198. Menu grouping is based on handler identity and explicit action mappings. Commands such as open and close, ban and unban, and daily or weekly actions can be different operations even when they share a file. The grouping is curated and may not capture every distinction in third-party packs. Use the full alias view for less common variants.
- Fixed missing Unicode letters, incorrect underlining, list numbering in place of duplicate removal, whitespace lost in multiline input and formatting that split joined emoji. Added six signature styles and kept named style selection and direct shortcuts.
- Updated card typography, width fitting, greeting tokens, reset handling, menu navigation, private history and per-request translation. Fixed response text for version and uptime. Kept command IDs and prefixes in plain text.
- Fixed broken references in sticker, translation, media, settings and other handlers. Connected verified packed exports to legacy handlers. Added cleanup on failed media conversion. The old SaveFrom helper now accepts JSON data without evaluating downloaded JavaScript. Script-only responses from that provider may be unavailable.
- Restored missing fruit symbols and counters in the bundled game logic. Removed a broken callback in an auxiliary connection handler and corrected multiple error paths.
- Removed the hardcoded Kyzz credential. The supplied account and session data formats remain unchanged.

## Original v8 import and command checks

These results predate the compact menu. See ASTRA-Menu-Audit.md for the new delivery checks.

The previous build had 48 unresolved import names at 62 sites. IMPORT_REPAIRS.tsv records the change for each of the 35 relative paths and 13 package references. The repair uses the current command handlers and removes obsolete listeners for absent packs. It does not restore discontinued store approvals, old giveaway timers or orphan file management callbacks.

The full command audit, including aliases, categories, module paths and declared permission flags, matches the previous build byte for byte. All registered names passed the prefix and argument parser and help lookup. The tests reject duplicate registrations, lost triggers, missing callback exports, syntax errors and unresolved literal imports.

| Check | Result |
| --- | --- |
| Command names | 8,882 preserved, including 5,070 primary names, 3,775 aliases and 37 compatibility routes |
| Registry | 4,198 command plugins and 23 hooks |
| Help and browse | 8,882 names and 2,696 menu pages |
| Loading | 85 merged entries, 2,202 lazy modules and 775 kernel targets |
| Display | 40 text styles and 10 distinct rendered themes |
| Source scan | 7,194 JavaScript files, 492 JSON files, zero syntax errors |
| Import checks | 16,298 literal references, zero unresolved |

## Reproducing the checks

Use Linux with Node 24 and npm 11. Install with `npm ci --include=optional`, then run `npm test`. Use `npm run commands` to regenerate the indexes. Run `npm run test:browser` separately on a host with Chromium and FFmpeg. The browser fixture renders an offline 720 × 1280 JPEG and records a local MP4. The isolated test environment used a sandbox exception for these local fixtures only. Keep browser sandboxing enabled for untrusted web content.

SOURCE_AUDIT.json covers literal imports and re-exports. Computed module names and factories with a locally supplied require function are outside the static scan. The runtime checks load the command packs separately. COMMAND_AUDIT.tsv labels live execution as unverified. Socket fixtures and local tests do not exercise live WhatsApp, external providers, pairing, calls, payments, administrative effects or every possible input.

The installed Baileys package has no makeVoipClient function. WebRTC loads on the tested Linux host, but .callmp3 cannot place a live call with this package. The command checks authorization, validates input and suggests .play for audio when calling is unavailable. No alternative message is sent to a target number.
