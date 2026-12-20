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

## WhatsApp aur Telegram ek saath

Telegram optional hai. WhatsApp ki existing pairing aur session ko waise hi rehne dein. Ek process mein ek personal Telegram account link hoga. Sirf apna trusted server aur private HTTPS admin panel use karein. Is device ko aapke Telegram cloud chats ka access milta hai.

1. [Telegram API development tools](https://my.telegram.org/apps) mein apni app banayein. Railway Variables mein `TELEGRAM_API_ID` (number) aur `TELEGRAM_API_HASH` (32 hex characters) add karein. BotFather token ki zaroorat nahi hai.
2. Apna existing `HM_SECRET` (kam az kam 32 random characters) aur strong `OWNER_MENU_PASSWORD` rakhein. Naye setup ke liye `openssl rand -hex 32` se secret bana sakte hain. Secret badalne se pehle purane encrypted data ki migration plan karein. Credentials, login QR aur session files private rakhein.
3. `DATA_DIR=/app/data` par persistent volume rakhein. Ek replica deploy karein. Local setup par Node 24, `npm ci` aur `npm start` use karein.
4. `/admin` → **Pairing** → **Link Telegram** kholein. Admin password confirm karein. Phone par Telegram → **Settings** → **Devices** → **Link Desktop Device** se QR scan karein. Agar two-step verification on hai to Telegram ka password sirf apne private panel mein dein. Password save nahi hota. QR refresh hota rehta hai aur linking request 3 minutes ke baad band ho jati hai.
5. Telegram Saved Messages mein `.ping` aur `.menu` bhejein. WhatsApp mein bhi `.ping` check karein. Restart ke baad Telegram encrypted session se reconnect hota hai. **Reconnect** se saved session retry kar sakte hain.

### Telegram commands

Apne bheje hue commands hi chalte hain. Jis chat mein command likhein ge, jawab bhi wahin aapke account se jayega. Private kaam ke liye Saved Messages use karein. Forwarded messages aur channel posts ignore hote hain. WhatsApp aur Telegram ke darmiyan messages forward nahi hote.

[Telegram ki poori command list](TELEGRAM_COMMANDS.txt) mein 28 categories hain. Har command ka ek main naam hai. Uske doosre naam dekhne ke liye `.help` ke saath command likhein.

| Command | Kaam |
| --- | --- |
| .menu | Naam wala banner, category list aur enabled menu MP3 |
| .menu audio | Sirf audio commands |
| .allmenu | Tamam categories ki ek UTF-8 text file |
| .searchcmd font | Naam aur aliases se command dhoondein |
| .help sticker | Sticker ka tareeqa aur aliases |
| .save | Kisi text message par reply karein. Copy Saved Messages mein jayegi |
| .remind 15m Call Ali | Telegram ke Saved Messages mein reminder schedule karein. Minutes, hours aur days ke liye m, h, d likhein |
| .poll Chai ya coffee? \| Chai \| Coffee | Isi chat mein anonymous poll banayein |
| .textfile, .pdf, .img2pdf, .fileinfo | Text, photo ya file ko reply karein |
| .resize 800, .gray, .sticker | Photo par reply karein |
| .bass, .tomp3, .vframe 0 | Audio ya video par reply karein |
| .cleanlink, .worldclock, .ocr | Tracking parameters hatayein, time zones dekhein, photo se English text parhein |
| .dl, .ytinfo, .yts | Supported public media link download karein ya YouTube par info aur search dekhein |

Telegram par media editing ke liye photo 15 MiB aur audio ya video 60 MiB tak rakhein. Agar MD_MEDIA_MB kam hai to chhoti limit lagegi. Ye editing ki limits hain. App commands HTML file bhejti hain. Quiz aur game commands ke liye bhi apna Telegram account use karein. Kuch purane plugins ke replies Indonesian ya English mein hain.

WhatsApp pairing, view-once, status, group moderation, owner controls aur premium plugins Telegram mein shamil nahi kiye. AI, web search aur media providers ko alag API keys ya network ki zaroorat ho sakti hai. Private text external services ko na bhejein. Kuch commands ASTRA ke game credits use karti hain. `.buylimit` se in-game balance ke zariye limit le sakte hain.

Slash commands bhi chalte hain. `.play` se audio aur `.video` se video mil sakti hai. Downloads ke liye permitted public media aur working providers chahiye. Base .ai ke liye `KYZZ_API_KEY` ya `AQUA_API_KEY` configure karein. AI prompts, weather searches aur media links related providers ko jaate hain. Panel mein **Branding** se upload kiya hua enabled MP3 Telegram menu ke baad bhi jayega.

**Unlink** Telegram ka session remove karta hai. Agar connection offline ho, Telegram app mein **Settings → Devices** se ASTRA device terminate karein. Encrypted session volume par `.astra-private/telegram.session` mein rehta hai aur regular database backup mein shamil nahi hai.
