# ASTRA website themes

Open `ASTRA-Website.html` to see the website immediately. Select **Themes** on any page or use the ten illustrated swatches and left and right arrow keys on both the preview and the bot’s pairing page. The status page, admin sign-in and API sign-in use the same selection.

## Localhost

On Windows, extract the ZIP and double-click `Preview-Website.cmd`. The launcher opens the local site with Node.js or falls back to the offline HTML file if Node.js is unavailable.

On any supported platform, use Node.js 24 in the extracted project folder and run the following command.

```sh
npm run website
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). If the port is busy, use the address printed in the terminal. Set `WEBSITE_PORT` to choose a different port. Stop the preview with Ctrl+C. The preview needs no npm packages, owner password, bot configuration or WhatsApp session.

The preview uses the project's actual website templates with sample servers and status, read-only phone and referral inputs and disabled sign-in. The pairing button explains preview mode. No WhatsApp connection, password submission or API action is performed. The preview listens on loopback and does not serve project files. The HTML snapshot can be opened without a server.

## Applying a theme on the bot website

Use the normal bot deployment instructions in `INSTALLATION_GUIDE.md`. The normal startup command is still `npm start`. The production website uses the configured bot name, live server capacity, pairing requests and existing authorization checks. Each visitor can open **Themes** from the pairing page, status page, admin panel, API console or cookie management screen. The verification redirect uses the selected colors.

To change the initial design for visitors, set `WEBSITE_THEME` in the bot's environment to one of the names below and restart the bot. The fallback is `Orbit`. A visitor's saved selection takes precedence. Website preferences are local to the browser and origin. The localhost preview, standalone file and deployed bot have separate settings. The WhatsApp menu and card preferences are independent.

| Theme | Website design |
| --- | --- |
| Orbit | Midnight, violet accents and a ringed planet |
| Lagoon | Pale mint, rounded controls and a palm-lined bay |
| Afterglow | Neon city skyline and retro typography |
| Sumi | Ink mountain landscape, red sun and serif headlines |
| Aurora | Deep forest green and the northern lights |
| Dune | Warm terracotta and layered desert hills |
| Blueprint | Blue technical grid, wireframe hills and monospaced type |
| Sakura | Pink blossoms, curved panels and italic accents |
| Eclipse | Charcoal, gold and a solar eclipse |
| Daybreak | Yellow grid, bold outlines and graphic hills |

## Verification

- `npm run test:website` checked all ten themes at 320, 390, 768, 1024, 1366 and 1440 pixels in headless Chromium. It covered the standalone file, localhost preview, navigation, saved preferences, keyboard switching, server selection and QR mode.
- Local HTTP tests exercised the actual `/`, `/status`, `/admin`, `/admin/api` and `/admin/yt-cookies` pages. They checked all ten theme swatches on the bot’s pairing page, the verification redirect markup, the owner password prompt and HTTP 401 on the protected overview endpoint.
- `npm test` and `npm run test:browser` passed on Node.js 24.24.0. The source audit found no syntax errors or unresolved imports across 7,202 JavaScript and 494 JSON files.
- The menu tests checked 4,909 visible commands in 13 categories on all five entry points and mapped all 8,882 registered names. See `ASTRA-Menu-Audit.md` for the menu implementation and its original change list.

No real WhatsApp session, live pairing, external service or Railway deployment was tested. The Windows launcher was prepared on Linux. Browser tests used Chromium on Linux.

## Website changes

| Files | Purpose |
| --- | --- |
| `.env.example`, `package.json` | Default theme, preview and test commands |
| `lib/railway-server.js`, `lib/portal-ui.js`, `lib/portal.css` | Connected pairing portal, existing owner tools and verification styling |
| `lib/webadmin-ui.js` | Status and admin interfaces |
| `apihub/server.js`, `apihub/public/index.html`, `apihub/public/yt-cookies.html` | API console and cookie management |
| `apihub/website/index.js`, `themes.json`, `site.css`, `picker.js`, `landscape.js`, `display.woff` | Shared themes, browser settings, illustrations and a subset of the project's Inter Bold font |
| `scripts/website.cjs`, `Preview-Website.cmd`, `ASTRA-Website.html` | Localhost server, Windows launcher and portable preview |
| `test/website.cjs`, `SOURCE_AUDIT.json`, `WEBSITE.md` | Tests, refreshed source inventory and this guide |

To rebuild the portable HTML after editing templates, run this command from the project root.

```sh
node -e "require('node:fs').writeFileSync('ASTRA-Website.html',require('./scripts/website.cjs').standalone())"
```
