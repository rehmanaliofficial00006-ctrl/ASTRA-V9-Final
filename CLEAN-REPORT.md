# ASTRA V9 | Offline command checks

The final sweep covered 8,889 trigger names including aliases for 4,198 command plugins. Live WhatsApp delivery and provider responses remain unverified.

| Check | Names | Interpretation |
|---|---:|---|
| Handler invoked | 7,630 | All returned a text, media or relay signal on the mock socket. This includes errors, prompts and denials. No uncaught handler exceptions or timeouts in this sweep. |
| Owner gate only | 1,248 | The extracted owner check denied a simulated non-owner. Privileged actions were not exercised for these names. |
| Restricted | 11 | Skipped. See COMMAND-RUN-AUDIT.tsv for individual names. |

The four isolated Node workers used disposable storage, fresh synthetic senders, simulated premium and group permissions, shortened timers and a five-second handler limit. Most triggers received no arguments. Selected commands used sample inputs. This checks initial execution only. It does not validate every parameter, multi-step state, actual message content, payments or external service.

Network calls were blocked. 326 invocations recorded a network block during their test window. Background work can affect this indicator. Three story editor routes also encountered a blocked browser subprocess. Reply hints are keyword-based triage of short excerpts. Review warning and other reply rows before relying on a command. No raw chat output or session data is included.

## Repairs

- Guarded empty opponent selection in two RPG battles and initialized missing profiles for clan and game handlers.
- Fixed game difficulty mappings, rewards, arithmetic input handling, interactive message building and several alias routes.
- Corrected group participant lookup, missing-input handling before font downloads and provider detection including Firefly for pinvid.
- See API-KEY-COMMANDS.txt for core, conditional and legacy settings. This is a code-based inventory. Remote requirements can change.

## Repeatable checks

Follow ASTRA-V9.md for installation. Run `npm test` for the bundled tests and `npm run test:source` for source checks. Both passed locally. The TSV records a separate isolated sweep. The bundle excludes its temporary workers, data and dependencies.
