# ASTRA V9 • Release guide

The final catalog has 8,577 registered names across 4,031 command plugins, with 4,883 visible entries in 13 categories. See COMMAND_AUDIT.tsv for mappings. The separate Railway file contains private credentials. Keep it out of source control.

## Start and verify

Use Node 24 with the repository lockfiles. Run npm ci, npm test and npm run test:website. Use the configured owner number and a unique OWNER_MENU_PASSWORD in Railway variables. Keep the existing volume mounted at /app/data and run one bot process against it. Export a backup and keep a copy of the volume before upgrading. See RAILWAY_SETUP.md for initial setup. Start with npm start. Check /health, then /admin, then pair a test account. Use HTTPS for installation of the portal as a web app.

## WhatsApp checks

| Send | Expected result |
| --- | --- |
| .menu | Menu card, a "Select Category" list and a diamond list of categories |
| .menu 3 or .menu ai | That category, commands listed with ◇ bullets, with back and next links |
| .quickmenu | Short list with frequently used commands in private chats |
| .allmenu or .menu text | Every command, category by category, with ◇ bullets. The text option skips the image |
| .dashboard | Private profile, plan, usage and preferences. The HTML overview remains at .statushtml |
| .myusage | Personal usage in private chat |
| .findcmd Lahore ka mausam | Weather help. Local phrase rules cover nine common intents. Other searches use the existing name and suggestion lookup |
| .serverstatus | Uptime, process memory and session capacity |
| .customize | Theme and language shortcuts |
| .feedback followed by a message | Existing owner report workflow |
| .updates | Release highlights |
| .cmdhealth play | Owner status for one route |
| .autofix play enable | Owner clears an automatic block after correcting the cause. Manual restrictions remain in force |

## Operations

- Overview refreshes every 15 seconds while visible. Recovery counters reset on restart. Command usage and health use the existing store. A completed handler can return guidance or a provider error, so completion alone cannot prove the requested action succeeded.
- Commands supports health filters, descriptions and examples when metadata exists. Ten thrown failures within an hour trigger the existing automatic block. Possible error replies are flagged separately and do not count toward this threshold.
- The shared HTTP client retries selected transient GET and HEAD failures once by default, at most twice by configuration. It skips writes, stream outputs, requests with a body, 429 and responses with Retry-After. It never repeats a whole WhatsApp action. Independent provider clients have their own behavior.
- Users lists the nearest expiries first. Timed premium can be activated, extended or revoked. A connected bot attempts a private reminder in the last 24 hours, recording successful sends by expiry. Delivery is best effort. This is owner-managed access, with no new billing integration.
- The existing six-hour local backup schedule keeps up to ten selected database snapshots. It excludes sessions and some stores. Keep a separate volume backup. The existing security controls, branding and language dictionaries remain in use. Legacy plugins may still respond in their original language.
- Drag a theme swatch onto the pairing card or tap it. The production portal adds app icons, a manifest and an offline reconnect screen. ASTRA-Website.html uses simulated pairing and sample data.

## Verification and limits

Node 24.24.0 passed the project suite, the V9 tests and browser checks. Each route was checked for registration, parsing, dispatch lookup and help. Tests also ran selected handlers, all 110 routes in the updated core registry, mocked premium changes, error handling, owner gates, and local admin login. Browser checks covered ten themes at six widths from 320 to 1440 pixels. The source audit reports zero syntax errors and zero unresolved static imports.

The short menu test requires fewer than 800 text units in the test account. The full catalog used 57,399 in the default fixture. The admin command list avoids sorting all usage records and stops after 100 matches. Failure timestamps are bounded per route. Production RAM and response time were not benchmarked.

Before rollout, verify a real WhatsApp pairing, a provider-backed command with configured keys, media upload and reminder delivery using a test account. No live account, external provider, payment or Railway deployment was exercised. The finder is rule-based. The background uses CSS perspective on the existing artwork. The theme picker applies presets only.
