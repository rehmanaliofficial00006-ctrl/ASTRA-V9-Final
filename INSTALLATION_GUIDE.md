# Abdul MD 8.0

Abdul MD and the contributors named in CREDITS.md retain their credits. See CHANGELOG.md for compatibility names.

Use .font list for all 40 styles and .font Pearl | Abdul MD to try a signature. See theme-preview.jpg for the 10 available cards. Set KYZZ_API_KEY in your private environment for Kyzz features.

## Before you upgrade

1. Stop the previous instance and copy the entire data volume, databases, settings, private .env, custom media, keys and sessions to a protected location. Keep your original release for rollback.
2. Extract this archive into a new, empty application directory. The archive starts at package.json. Keep seeded files separate from live data. Never extract it over the old database.
3. Use Node 24 and npm 11. The repair suite ran on Linux. Linux hosts should install FFmpeg, FFprobe and fonts with Arabic and Devanagari coverage. A supported yt-dlp binary is needed for the providers that use it. Optional native modules depend on your platform.
4. In a clean checkout, run the commands below. Tests use temporary databases, mocked sockets and local HTTP fixtures. Run them before attaching production data or setting live provider credentials.

```sh
npm ci --include=optional
npm test
```

5. Copy .env.example to .env or use host variables. Set OWNER_NUMBER with country code, a unique strong OWNER_MENU_PASSWORD, PREFIX and a writable absolute DATA_DIR outside the source directory. Preserve the old HM_SECRET and encryption settings if already used. Never commit the real values. Configure only providers you use. Rotate any keys that were included in a shared older archive.
6. Restore the original data directory layout and sessions into the private persistent location before starting. Merge your custom settings.js changes by hand into the upgraded defaults. Never share a live session across instances. If no prior session exists, pair only through your own private console or secured admin page.
7. Start using `npm start`. Check /health and open /admin behind HTTPS with restricted access. Verify owner and group permissions in a controlled group before making the service public. For VPS operation use a restart supervisor with one worker and a stop timeout that allows writes to finish.

## Runtime checks

The final build uses Node SQLite and the Puppeteer core browser API. Use Node 24. The declared runtime range also accepts Node 22.17 or newer in the 22 series, and Node 26 or newer. Browser commands use CHROME_PATH or PUPPETEER_EXECUTABLE_PATH when configured, with a bundled Linux Chromium fallback. Use a sandbox-capable non-root browser environment and restrict access to private networks. Run `npm run test:browser` to check local image and MP4 output. Native WebRTC packages depend on platform support. The bundled WhatsApp library does not support live MP3 calls. See BUG_FIX_REPORT.md for coverage and limitations.

## Docker

Use the included Dockerfile and a persistent volume. The image build needs network access for system packages, native modules and the pinned yt-dlp binary. Verify the external release is still available before deployment.

```sh
docker build -t abdul-md:8 .
docker run -d --name abdul-md --restart unless-stopped --env-file .env -e PORT=3000 -e DATA_DIR=/app/data -p 127.0.0.1:3000:3000 -v abdul-data:/app/data abdul-md:8
```

## Operating the bot

- Use your configured prefix. `.menu`, `.allmenu`, `.menu all`, `.menu list` and `.listmenu` send every registered name in 13 categories. `.menu text` skips the banner. `.searchcmd image` and `.help play` still work independently.
- The default text budget is 60,000 UTF-16 units. Set `MENU_TEXT_LIMIT` between 512 and 60000 if your deployment requires smaller messages. Delivery is sequential and needs no taps. WhatsApp may collapse long text on a phone.
- The menu uses the configured bot name, description and bio. The header card uses the bot profile photo when available and initials otherwise. An uploaded menu background takes priority over the banner. The legacy tree and classic style settings select row widths of 34 and 29 characters.
- Use .theme Neon Blue for yourself and .settheme Pakistan Edition as owner. Use .themes 2 for the last theme. .setmenustyle text disables rich delivery globally. Attach or reply to an image with .setmenubg, .setwelcomebg or .setgoodbyebg. Pass reset to remove that image.
- Use .lang roman, .lang en, .lang ur or .lang hi. Group admins can set .grouplanguage urdu. Owners set the default with .setlanguage english. Personal choices take priority over groups. The original language file remains readable.
- In private chat try .fav ping, .favorites, .recent and .clearrecent. Clearing recent commands leaves aggregate usage counters intact. Never supply sensitive arguments to a favorites command.
- In a group, admins can use .welcome on, .goodbye on, .setwelcome Khush aamdeed {mention} • {group}, .previewwelcome and .welcomesettings. Use {name}, {number}, {group}, {members}, {date}, {time} or {mention}. Times represent the event in Pakistan time. A missing profile falls back to initials. The owner can change card style with .welcomestyle 4 and .goodbyestyle 10.
- The Studio tab in /admin edits global language, theme, menu style, caption and default card text. Group overrides take precedence. Existing legacy greeting settings stay active until a group opts in to the new card engine.
- MD_COOLDOWN_MS is the per-name cooldown. MD_REQUESTS_PER_MIN limits non-owner requests per minute. MD_MEDIA_MB caps the shared media paths. Individual tools may set smaller caps. .health and .checkcmd show runtime evidence. .backup creates a server-side copy without sending a file over WhatsApp.

## Recovery

The existing rotating backup runs every six hours and keeps up to ten local bundles. The backup covers only the allowlist in lib/backup.js. It omits sessions, .env, custom images and some plugin databases. Keep separate encrypted volume snapshots. A damaged preferences-v8.json is quarantined on load and the last valid .bak is tried. If needed, restore the previous complete volume while stopped. Use the previous application with its matched snapshot to roll back. Do not publish backups or logs.
