# Abdul MD 8.0 on Pterodactyl

Use a Debian-based Node.js egg with Node 24. Extract the ZIP into /home/container. The file /home/container/package.json should exist. Keep the data directory outside any path your egg clears during installation.

1. Stop the old process and snapshot its private data, settings, sessions and encryption keys.
2. Install with npm ci --include=optional in an empty project directory. Allow enough disk space for the API hub, FFmpeg and native image libraries. Run npm test before attaching live data. Avoid reinstalling dependencies on every restart.
3. Use node start.js or set the egg's main file to index.js. The latter forwards to start.js. The loader reads .env and accepts SERVER_PORT as the panel allocation when PORT is unset.
4. Set DATA_DIR=/home/container/data, OWNER_NUMBER and a strong OWNER_MENU_PASSWORD through private variables. Reuse the previous HM_SECRET when restoring. Set PREFIX as desired. Restore the backed-up data under the same relative paths.
5. Confirm FFmpeg and FFprobe are present. For downloaders requiring yt-dlp supply a compatible binary via YTDLP_PATH. Restrict panel and admin access. Run one instance per session. Verify /health and the paired status before opening the bot to users.

The egg and a live account were not exercised in this audit.
