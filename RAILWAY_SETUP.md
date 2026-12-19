# ASTRA V9 on Railway

1. Use the extracted project root as your build context. Check package.json and Dockerfile are at the top level. The included railway.json selects the Dockerfile, starts node start.js and uses /health with a 300 second timeout.
2. Attach a persistent volume at /app/data and set DATA_DIR=/app/data. Keep one replica per account. Restore your stopped installation's backed-up volume before the first production connection.
3. Set OWNER_NUMBER, OWNER_MENU_PASSWORD, HM_SECRET and PREFIX privately. Preserve existing encryption settings. Set PUBLIC_URL and PAIR_SITE_URL for your protected domain if needed. Let Railway provide PORT.
4. Watch the build for native sharp, Canvas, FFmpeg and yt-dlp availability. A healthy HTTP process does not confirm that WhatsApp is connected. Check pairing separately.
5. Restrict access to /admin. Test .version, .ping, .menu and .help sticker with your own account after deployment. Verify a restart preserves the session and theme. Keep private backups outside the container.

This is a configuration guide for the included deployment files. No Railway account was connected or deployed during the offline audit.

## Final build

Paste the separate ASTRA-Railway.env file into the Variables raw editor after filling OWNER_NUMBER. Preserve existing HM_SECRET, API_KEYS and admin credentials when upgrading. The file supplies defaults for a fresh deployment. Comments list optional settings. The included .env.example contains no private values. Use the value of OWNER_MENU_PASSWORD to sign in to the owner dashboard.

The default menu uses assets/astra-menu.jpg. Set BOT_DESC and BOT_BIO to change its text. Saved owner branding and custom themes take priority. Use .menu ai or .menu tools if the client cannot show the selector. WhatsApp controls fonts, divider color and the selection sheet.

The shared downloader and yt-dlp accept up to 1,024 MiB. Large audio and video files over 16 MiB are delivered as documents. Allow additional temporary space for merging, encoding and upload. External providers, specialist converters, clips and WhatsApp may impose smaller limits. The default yt-dlp duration limit is 180 minutes.
