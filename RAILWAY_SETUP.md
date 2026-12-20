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

WhatsApp ki pairing waise hi rahegi. Bot ki chat mein ASTRA apne bot username se jawab deta hai. Secretary Mode mein aapki selected private chats mein aapke account se reply aata hai. Personal account login, phone code, QR, API ID aur API Hash ki zaroorat nahi hai.

### Private Telegram bot

1. Official [@BotFather](https://t.me/BotFather) ko `/newbot` bhejein. Naam aur bot username choose karein. Milne wala token sirf apni Railway service ke private variable `TELEGRAM_BOT_TOKEN` mein rakhein. Token ko chats, screenshots ya GitHub par share na karein.
2. Auto pairing ke liye `TELEGRAM_CHAT_ID` aur `TELEGRAM_OWNER_ID` **dono khaali** rakhein. Purani value `me` bhi hata dein. Existing strong `OWNER_MENU_PASSWORD` aur `HM_SECRET` barqarar rakhein. Ek replica aur persistent volume ke saath `DATA_DIR=/app/data` use karein. Deploy karein.
3. Apne private HTTPS panel mein **/admin → Pairing → Pair Telegram bot** select karein. Admin password confirm karein aur **Open Telegram bot** dabayein. Telegram mein **Start** dabayein. Private link sirf ek dafa 3 minutes ke andar use karein. Link share na karein. Naya link banane ya admin logout karne se pehla link expire ho jata hai.
4. Confirmation mein Chat ID milegi. Usi private bot chat mein `/ping`, `/menu` aur `/chatid` test karein. Doosre users ko commands ka access nahi milega. **Unlink chat** se access aur pending reminders remove honge. Bot ko band karne ke liye token variable remove karke redeploy karein.

### Secretary Mode • apna Telegram account connect karein

1. Upar wali private bot pairing apne hi Telegram account se poori karein. Agar pehle se paired hain to dobara pairing ki zaroorat nahi. Personal account ke liye group ki manual configuration hata kar private bot chat pair karein. Naya Railway variable, API ID, API Hash ya phone login nahi chahiye.
2. [@BotFather](https://t.me/BotFather) mein isi bot ki settings khol kar **Secretary Mode** on karein. Phir apne Telegram mein **Settings → Chat Automation** se usi bot ka username select karein. Sirf zaroori private chats ko access aur **Reply** permission dein. ASTRA ko delete, profile edit ya payment permissions ki zaroorat nahi.
3. Private bot chat mein `/secretary` ya admin panel mein **Pairing → Refresh** se status check karein. Agar pehle se connected the to pehli eligible command par ASTRA connection verify karega.
4. Aisi selected personal chat mein jahan doosre shakhs ka pichhle 24 ghanton mein message aaya ho, khud `.ping`, `.menu` ya `.calc 2+3` bhejein. **Doosra shakhs aapki command aur aapke naam se aane wala reply dono dekh sakta hai.** Telegram reply window enforce karta hai. Window band ho to private bot chat mein commands use karein.
5. Telegram se access hatane ke liye **Settings → Chat Automation** mein bot disconnect karein. ASTRA panel ka **Unlink chat** local pairing aur pending reminders hatata hai. Telegram ki permissions alag se remove karein.

ASTRA sirf paired owner ke bheje hue naye commands chalata hai. Doosre logon ke messages, forwarded commands, automatic replies aur edits se nayi command nahi chalegi. Telegram bot ko selected chats ke message updates bhejta hai. Connection ki ID private volume par rehti hai. `.save` aur `.remind` ka result aapki private bot chat mein aata hai. AI, search, downloads aur kuch doosre commands external providers ko input bhej sakte hain. Private chat ka text ya media aise commands ko tabhi dein jab aap usay un providers se share karna chahte hon.

[Telegram Chat Automation](https://telegram.org/blog/ai-bot-revolution-11-new-features#chat-automation-in-profiles) · [Secretary Mode aur reply permissions](https://core.telegram.org/bots/features#business-bots)

### Manual Chat ID aur groups

- Private chat ki numeric ID pata ho to `TELEGRAM_CHAT_ID` mein set karke redeploy karein aur bot ko **Start** karein. Admin link optional hai.
- Group ke liye bot ko group mein add karein. `TELEGRAM_CHAT_ID` mein group ki poori negative ID aur `TELEGRAM_OWNER_ID` mein apni positive Telegram user ID set karein. Private bot chat ki `/chatid` aapki user ID hai. Dono set karke redeploy karein. Sirf us group mein aapke commands chalenge. Privacy mode mein `/ping@YourBotUsername` ya `/menu@YourBotUsername` use karein. Group mein dots wale messages bot ko shayad na milein.
- Normal bot commands ke liye ek waqt mein ek selected chat. Secretary Mode ki private chats Telegram mein alag se select hoti hain. Manual settings se automatic pairing override hoti hai. Invalid IDs se commands band rehti hain. Forwarded commands, bot messages aur channel posts ignore hote hain.
- Bot long polling use karta hai. Agar 409 conflict aaye to is token ka doosra poller ya webhook check karein. ASTRA existing webhook delete nahi karta.
- Purane personal Telegram setup se migrate karte waqt purane API variables hata dein. Agar pehle personal account linked tha to Telegram **Settings → Devices** se purana ASTRA session terminate karein. Naya code purana session load nahi karta. Bot ki pairing aur reminders volume par `.astra-private/telegram-bot.json` mein rehte hain.

### Telegram commands

[Telegram ki poori command list](TELEGRAM_COMMANDS.txt) mein 28 categories hain. Har command ka ek main naam hai. Uske doosre naam dekhne ke liye `.help` ke saath command likhein.

| Command | Kaam |
| --- | --- |
| .menu | Naam wala banner, category list aur enabled menu MP3 |
| .menu audio | Sirf audio commands |
| .allmenu | Tamam categories ki ek UTF-8 text file |
| .searchcmd font | Naam aur aliases se command dhoondein |
| .help sticker | Sticker ka tareeqa aur aliases |
| .save | Kisi text message par reply karein. Copy private bot chat mein jayegi. Pehle wahan Start dabayein |
| .remind 15m Call Ali | Normal bot chat mein wahin reminder milega. Secretary Mode mein private bot chat mein milega. Minutes, hours aur days ke liye m, h, d likhein |
| .poll Chai ya coffee? \| Chai \| Coffee | Isi chat mein anonymous poll banayein |
| .textfile, .pdf, .img2pdf, .fileinfo | Text, photo ya file ko reply karein |
| .resize 800, .gray, .sticker | Photo par reply karein |
| .bass, .tomp3, .vframe 0 | Audio ya video par reply karein |
| .cleanlink, .worldclock, .ocr | Tracking parameters hatayein, time zones dekhein, photo se English text parhein |
| .dl, .ytinfo, .yts | Supported public media link download karein ya YouTube par info aur search dekhein |

Telegram Bot API par editing ke liye photo 15 MiB aur audio ya video 20 MiB tak rakhein. Bot se file bhejne ki limit 50 MiB hai. Agar MD_MEDIA_MB kam hai to chhoti limit lagegi. Ye editing ki limits hain. App commands HTML file bhejti hain. Kuch purane plugins ke replies Indonesian ya English mein hain.

WhatsApp pairing, view-once, status, group moderation, owner controls aur premium plugins Telegram mein shamil nahi kiye. AI, web search aur media providers ko alag API keys ya network ki zaroorat ho sakti hai. Private text external services ko na bhejein. Kuch commands ASTRA ke game credits use karti hain. `.buylimit` se in-game balance ke zariye limit le sakte hain.

Slash commands bhi chalte hain. `.play` se audio aur `.video` se video mil sakti hai. Downloads ke liye permitted public media aur working providers chahiye. Base .ai ke liye `KYZZ_API_KEY` ya `AQUA_API_KEY` configure karein. AI prompts, weather searches aur media links related providers ko jaate hain. Panel mein **Branding** se upload kiya hua enabled MP3 Telegram menu ke baad bhi jayega.
