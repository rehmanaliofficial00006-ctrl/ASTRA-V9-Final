const pluginConfig = {
    name: 'storyedit',
    alias: ['storyedit2', 'stedit'],
    category: 'tools',
    description: 'Bikin story edit Endless Green - Gunung Kembang',
    usage: '.storyedit <text>',
    example: '.storyedit Gunung Kembang',
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 5,
    energi: 1,
    isEnabled: true
}


async function handler(m, { sock, args, quoted }) {
    const chatId = m.key.remoteJid
    const title = args.join(' ') || 'Gunung Kembang'

    let photos = [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
        'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800',
        'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800'
    ]

    try {
        const msgMedia = quoted?.message?.imageMessage || m.message?.imageMessage
        if (msgMedia) {
            const buffer = await sock.downloadMediaMessage({ message: { imageMessage: msgMedia } })
            const base64 = `data:image/jpeg;base64,${buffer.toString('base64')}`
            photos = [base64, base64, base64, base64]
        }
    } catch (error) {
        console.error('StoryEdit Media Error:', error)
    }

    try {
        await sock.sendMessage(chatId, { text: 'Lagi bikin story edit-nya...' }, { quoted: m })

        const html = `<!DOCTYPE html>
        <html><head><meta charset="UTF-8"><style>
          * { margin:0; padding:0; box-sizing:border-box; font-family: Arial, sans-serif; }
          .story { width: 720px; height: 1280px; position: relative; overflow: hidden; background: url('${photos[1]}') center/cover; color: white; }
          .story::before { content:''; position:absolute; inset:0; background: linear-gradient(to bottom, rgba(0,0,0,0.65), rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.85)); z-index:1; }
          .content { position:relative; z-index:2; padding: 55px 36px 30px; height:100%; display:flex; flex-direction:column; }
          .tags { display:flex; gap:12px; justify-content:center; margin-bottom:24px; }
          .tags span { font-size:20px; letter-spacing:2px; text-transform:uppercase; border:1.5px solid rgba(255,255,255,0.7); padding:10px 20px; border-radius:40px; background: rgba(0,0,0,0.3); }
          .title { text-align:center; line-height:0.9; }
          .title .the { font-family: Georgia, serif; font-style: italic; font-size:56px; }
          .title h1 { font-size:76px; font-weight:900; text-transform:uppercase; line-height:0.95; }
          .title p { font-size:22px; margin-top:12px; opacity:0.9; }
          .search { margin: 32px auto 0; width: 78%; background: #000; border-radius:40px; display:flex; align-items:center; gap:16px; padding: 16px 28px; font-size:24px; font-weight:600; }
          .photos { position:relative; height:560px; margin-top:36px; }
          .photos img { position:absolute; width:210px; height:290px; object-fit:cover; border:4px solid #fff; border-radius:16px; }
          .p1 { left:0; top:70px; transform: rotate(-12deg); }
          .p2 { left:124px; top:0; transform: rotate(-4deg); width:230px !important; height:320px !important; z-index:3; }
          .p3 { left:350px; top:20px; transform: rotate(5deg); z-index:2; }
          .p4 { right:0; top:110px; transform: rotate(14deg); }
          .line { height:2px; background: rgba(255,255,255,0.5); margin: 36px 20px 20px; }
          .music { margin-top:auto; background: rgba(0,0,0,0.55); border-radius:24px; padding:20px 24px; display:flex; align-items:center; gap:20px; }
          .music img { width:64px; height:64px; border-radius:50%; object-fit:cover; }
          .music .info { flex:1; }
          .music .info b { font-size:24px; display:block; }
          .music .info span { font-size:20px; opacity:0.7; }
          .music .play { font-size:36px; }
        </style></head><body>
        <div class="story"><div class="content">
          <div class="tags"><span>Wilderness</span><span>Altitude</span><span>Explore</span></div>
          <div class="title"><div class="the">The</div><h1>Endless<br>Green</h1><p>storytelling by <b>Furixv</b></p></div>
          <div class="search">🔍 &nbsp; ${title.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}</div>
          <div class="photos">
            <img class="p1" src="${photos[0]}">
            <img class="p2" src="${photos[1]}">
            <img class="p3" src="${photos[2]}">
            <img class="p4" src="${photos[3]}">
          </div>
          <div class="line"></div>
          <div class="music">
            <img src="${photos[0]}">
            <div class="info"><b>Message In A Bottle</b><span>Taylor Swift</span></div>
            <div class="play">▶</div>
          </div>
        </div></div></body></html>`

        const { renderStory } = await import('../../../browser.mjs')
        const image = await renderStory(html)

        await sock.sendMessage(chatId, {
            image: image,
            caption: `✅ Story edit selesai!\n📍 ${title}\n\ntags: Wilderness, Altitude, Explore\nby: Furixv`
        }, { quoted: m })
    } catch (error) {
        console.error('StoryEdit Plugin Error:', error)
        await m.reply('❌ *GAGAL*\n\n> ' + error.message)
    }
}

export { pluginConfig as config, handler }