# ASTRA V9

See [ASTRA-V9.md](ASTRA-V9.md) for the current release, commands, tests and deployment checks. Earlier release notes follow.

# Abdul MD 8.0 repaired edition

Read BUG_FIX_REPORT.md for command, typography, setup and verification details. Review theme-preview.jpg for all ten card styles.

## Original cleanup notes
- Channel, group and Instagram settings are empty. Add your own in settings.js.
- Pairing code is random.
- Force join/follow is off until the owner turns it on in the admin panel.
- tracemoe verifies TLS certificates. plugins/tools/devkit.js still reads unverified certificates on purpose (certificate inspector).
- safePath now rejects Windows-style traversal on Linux too.
- NOT changed, by request: the hardcoded channel/group lists in lib/ext/src/lib/s.js and haimiya-channels.js, and the connection files that use them.
- Author credit comments were kept.
- Not tested on a real WhatsApp account.
