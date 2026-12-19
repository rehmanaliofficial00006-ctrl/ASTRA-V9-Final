/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
import axios from "axios";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import fsSync from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const ffmpegStatic = await import("ffmpeg-static").then(m => m.default).catch(() => null);
import ffmpegInstaller from "@ffmpeg-installer/ffmpeg";
import sharp from "sharp";
import config from "../../config.js";
import { getThumb } from "../../src/lib/core/media.js";

const execFileAsync = promisify(execFile);
const FFMPEG_BIN =
  (ffmpegStatic && fsSync.existsSync(ffmpegStatic) ? ffmpegStatic : null) ||
  ffmpegInstaller?.path ||
  "ffmpeg";

const MAX_AUDIO_MB = 16;
const MAX_RICH_B64 = 860_000;
const BOT_JID = "867051314767696@bot";
const CAPABILITIES = [34, 58, 29, 1, 67, 60, 55, 8];

const pluginConfig = {
  name: ["richaudio", "audiorich", "podcastmsg"],
  alias: ["richaudio", "audiorich", "podcastmsg"],
  category: "tools",
  description: "Mengirimkan audio dalam kartu pemutar podcast interaktif (Rich Audio Player)",
  usage: ".audiorich <judul> | [artis] (reply audio atau sertakan URL MP3)",
  example: ".audiorich Malam Sunyi | Podcast Kita",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 8,
  energi: 1,
  isEnabled: true,
};

const escHtml = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

async function probeDuration(filePath) {
  let sec = 0;
  try {
    await execFileAsync(FFMPEG_BIN, ["-i", filePath], { timeout: 15000 }).catch((e) => {
      const stderr = String(e?.stderr || "");
      const m = stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
      if (m) sec = Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
    });
  } catch {}
  return Number.isFinite(sec) && sec > 0 ? sec : 0;
}

async function compressAudioForRich(inputBuf) {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "elysia-richaudio-"));
  const inPath = path.join(tmpDir, "input.bin");
  const outPath = path.join(tmpDir, "audio.webm");
  try {
    await fs.writeFile(inPath, inputBuf);
    const totalSec = await probeDuration(inPath);
    const maxDur = Math.min(240, totalSec > 0 ? Math.ceil(totalSec) : 180);

    // Kompres bertingkat agar base64 selalu muat di dalam Rich HTML WhatsApp (<= 860KB)
    const bitrates = ["32k", "24k", "18k", "14k"];
    for (const br of bitrates) {
      await execFileAsync(
        FFMPEG_BIN,
        [
          "-y",
          "-i", inPath,
          "-t", String(maxDur),
          "-vn",
          "-ac", "1",
          "-ar", "48000",
          "-c:a", "libopus",
          "-b:a", br,
          "-vbr", "on",
          "-application", "audio",
          "-frame_duration", "40",
          "-compression_level", "10",
          outPath,
        ],
        { timeout: 120_000, maxBuffer: 32 * 1024 * 1024 }
      );
      const outBuf = await fs.readFile(outPath);
      const b64 = outBuf.toString("base64");
      if (b64.length <= MAX_RICH_B64) {
        return {
          dataUri: `data:audio/webm;codecs=opus;base64,${b64}`,
          totalSec: Math.round(totalSec || maxDur),
          bitrate: br,
        };
      }
    }
    return null;
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

async function getCoverDataUri() {
  try {
    const raw = getThumb("menu") || getThumb("small");
    if (!raw || !raw.length) return { dataUri: "", accent: "255,102,204" };
    const resized = await sharp(raw)
      .resize(260, 260, { fit: "cover" })
      .jpeg({ quality: 72 })
      .toBuffer();
    let accent = "255,102,204";
    try {
      const { data } = await sharp(raw)
        .resize(8, 8, { fit: "cover" })
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      let r = 0, g = 0, b = 0, cnt = 0;
      for (let i = 0; i < data.length; i += 3) {
        const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        if (lum > 45 && lum < 235) {
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
          cnt++;
        }
      }
      if (cnt > 0) {
        accent = `${Math.min(255, Math.round(r / cnt) + 25)},${Math.min(255, Math.round(g / cnt) + 20)},${Math.min(255, Math.round(b / cnt) + 25)}`;
      }
    } catch {}
    return { dataUri: `data:image/jpeg;base64,${resized.toString("base64")}`, accent };
  } catch {
    return { dataUri: "", accent: "255,102,204" };
  }
}

function buildAudioPlayerHtml({ title, artist, coverUri, audioDataUri, totalSec, accent, brand }) {
  const safeTitle = escHtml(title);
  const safeArtist = escHtml(artist);
  const safeBrand = escHtml(brand.toUpperCase());
  const coverHtml = coverUri
    ? `<img class="cov" src="${coverUri}" alt="cover"/>`
    : `<div class="cov ph"><svg viewBox="0 0 24 24"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg></div>`;

  return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>
*{box-sizing:border-box;margin:0;padding:0;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none}
:root{--rgb:${accent};--ac:rgb(${accent})}
body{background:transparent;display:flex;justify-content:center;color:#fff;padding:2px}
.card{width:100%;max-width:390px;border-radius:24px;padding:16px 18px 14px;background:radial-gradient(125% 60% at 50% -10%,rgba(var(--rgb),.45),rgba(var(--rgb),0) 70%),linear-gradient(180deg,#15141c,#0c0b10);border:1px solid rgba(var(--rgb),.42);box-shadow:0 16px 36px rgba(0,0,0,.65)}
.hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.badge{display:flex;align-items:center;gap:7px;font-size:10.5px;font-weight:800;letter-spacing:1.4px;color:#d6dce2}
.dot{width:8px;height:8px;border-radius:50%;background:var(--ac);box-shadow:0 0 10px var(--ac)}
.eq{display:flex;align-items:flex-end;gap:2px;height:14px}
.eq i{display:block;width:3px;height:5px;border-radius:2px;background:var(--ac);transition:height .2s}
.on .eq i{animation:eq .75s ease-in-out infinite alternate}
.on .eq i:nth-child(2){animation-duration:.55s;animation-delay:.1s}
.on .eq i:nth-child(3){animation-duration:.85s;animation-delay:.2s}
.on .eq i:nth-child(4){animation-duration:.65s;animation-delay:.15s}
@keyframes eq{from{height:4px}to{height:14px}}
.main{display:flex;align-items:center;gap:14px}
.cw{position:relative;width:82px;height:82px;flex:none;border-radius:18px;overflow:hidden;box-shadow:0 10px 24px rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.12)}
.cov{width:100%;height:100%;object-fit:cover;display:block;background:#1e1c26}
.cov.ph{display:flex;align-items:center;justify-content:center}.cov.ph svg{width:38px;height:38px;fill:var(--ac)}
.meta{flex:1;min-width:0}
.title{font-size:17px;font-weight:800;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff}
.artist{font-size:13px;font-weight:600;color:#a5b0ba;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tag{display:inline-block;margin-top:7px;padding:3px 9px;border-radius:10px;font-size:10px;font-weight:800;letter-spacing:.7px;background:rgba(var(--rgb),.18);color:var(--ac);border:1px solid rgba(var(--rgb),.35)}
.bar{margin-top:15px}
.bar input[type=range]{width:100%;-webkit-appearance:none;appearance:none;height:5px;border-radius:3px;outline:none;background:linear-gradient(90deg,var(--ac) var(--p,0%),rgba(255,255,255,.18) var(--p,0%))}
.bar input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 8px rgba(var(--rgb),.7)}
.tm{display:flex;justify-content:space-between;font-size:11.5px;font-weight:700;color:#9aa5b0;margin-top:5px;font-variant-numeric:tabular-nums}
.ctl{display:flex;align-items:center;justify-content:space-between;margin-top:10px;padding:0 4px}
.btn{border:0;background:rgba(255,255,255,.07);color:#e4eaef;height:36px;min-width:36px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:800;padding:0 11px;cursor:pointer}
.btn:active{transform:scale(.92)}
.btn.act{background:rgba(var(--rgb),.24);color:var(--ac)}
.play{width:54px;height:54px;border-radius:50%;border:0;background:var(--ac);color:#0b0b0f;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 22px rgba(var(--rgb),.45);cursor:pointer}
.play:active{transform:scale(.92)}
.play svg{width:24px;height:24px;fill:#0b0b0f}
.ft{margin-top:11px;display:flex;justify-content:space-between;align-items:center;font-size:9.5px;letter-spacing:1.8px;font-weight:800;color:#6c7680;border-top:1px solid rgba(255,255,255,.07);padding-top:8px}
</style></head><body>
<div class="card" id="card">
  <div class="hdr">
    <div class="badge"><span class="dot"></span><span>RICH AUDIO PODCAST</span></div>
    <div class="eq"><i></i><i></i><i></i><i></i></div>
  </div>
  <div class="main">
    <div class="cw">${coverHtml}</div>
    <div class="meta">
      <div class="title">${safeTitle}</div>
      <div class="artist">${safeArtist}</div>
      <span class="tag" id="st">SIAP DIPUTAR</span>
    </div>
  </div>
  <div class="bar">
    <input id="seek" type="range" min="0" max="1000" value="0"/>
    <div class="tm"><span id="cur">0:00</span><span id="dur">0:00</span></div>
  </div>
  <div class="ctl">
    <button class="btn" id="spd">1x</button>
    <button class="btn" id="rew">-10s</button>
    <button class="play" id="play" aria-label="Play">
      <svg id="ico" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
    </button>
    <button class="btn" id="fwd">+10s</button>
    <button class="btn" id="rep">LOOP</button>
  </div>
  <div class="ft"><span>${safeBrand}</span><span>HD OPUS AUDIO</span></div>
  <audio id="au" preload="auto" src="${audioDataUri}"></audio>
</div>
<script>
const au=document.getElementById('au'),card=document.getElementById('card'),playBtn=document.getElementById('play'),ico=document.getElementById('ico'),seek=document.getElementById('seek'),cur=document.getElementById('cur'),dur=document.getElementById('dur'),st=document.getElementById('st'),spd=document.getElementById('spd'),rep=document.getElementById('rep');
const fmt=s=>{s=Math.max(0,Math.floor(s||0));const m=Math.floor(s/60),r=s%60;return m+':'+(r<10?'0':'')+r;};
let est=${Number(totalSec) || 0},speeds=[1,1.25,1.5,0.75],si=0,dragging=false;
dur.textContent=fmt(est);
const setIcon=on=>{ico.innerHTML=on?'<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>':'<path d="M8 5v14l11-7z"/>';card.classList.toggle('on',on);st.textContent=on?'SEDANG DIPUTAR':'DIJEDA';};
au.addEventListener('loadedmetadata',()=>{if(isFinite(au.duration)&&au.duration>0){est=au.duration;dur.textContent=fmt(est);}});
au.addEventListener('timeupdate',()=>{if(dragging)return;const d=(isFinite(au.duration)&&au.duration>0)?au.duration:(est||1);const p=Math.min(100,(au.currentTime/d)*100);seek.value=Math.round(p*10);seek.style.setProperty('--p',p+'%');cur.textContent=fmt(au.currentTime);});
au.addEventListener('play',()=>setIcon(true));
au.addEventListener('pause',()=>setIcon(false));
au.addEventListener('ended',()=>{if(!au.loop){setIcon(false);st.textContent='SELESAI';}});
playBtn.onclick=()=>{if(au.paused)au.play().catch(()=>{st.textContent='TAP ULANG';});else au.pause();};
document.getElementById('rew').onclick=()=>{au.currentTime=Math.max(0,au.currentTime-10);};
document.getElementById('fwd').onclick=()=>{const d=(isFinite(au.duration)&&au.duration>0)?au.duration:est;au.currentTime=Math.min(d,au.currentTime+10);};
spd.onclick=()=>{si=(si+1)%speeds.length;au.playbackRate=speeds[si];spd.textContent=speeds[si]+'x';spd.classList.toggle('act',speeds[si]!==1);};
rep.onclick=()=>{au.loop=!au.loop;rep.classList.toggle('act',au.loop);};
seek.oninput=()=>{dragging=true;const p=seek.value/10;seek.style.setProperty('--p',p+'%');const d=(isFinite(au.duration)&&au.duration>0)?au.duration:est;cur.textContent=fmt((p/100)*d);};
seek.onchange=()=>{const d=(isFinite(au.duration)&&au.duration>0)?au.duration:est;au.currentTime=(seek.value/1000)*d;dragging=false;};
</script></body></html>`;
}

async function handler(m, extra = {}) {
  const client = extra.sock || extra.conn || m.conn || global.conn || global.sock;
  const chat = m.chat || m.key?.remoteJid;
  const usedPrefix = m.prefix || extra.prefix || extra.usedPrefix || ".";
  const command = m.command || extra.command || "audiorich";
  const text = String(m.text ?? extra.text ?? "").trim();
  const args = extra.args || (text ? text.split(/\s+/) : []);

  const say = (t) => (m.reply ? m.reply(t) : client.sendMessage(chat, { text: t }, { quoted: m }));
  const react = async (emoji) => {
    if (m.react) return m.react(emoji).catch(() => {});
    try {
      await client.sendMessage(chat, { react: { text: emoji, key: m.key } });
    } catch {}
  };

  const q = m.quoted ? m.quoted : m;
  const mime = q.mimetype || q.msg?.mimetype || "";

  let audioBuf = null;
  let title = text;

  try {
    if (/audio|video/.test(mime)) {
      if (typeof q.download === "function") audioBuf = await q.download();
      else if (typeof client.downloadMediaMessage === "function") audioBuf = await client.downloadMediaMessage(q);
    } else if (/^https?:\/\//i.test(args[0] || "")) {
      const url = args[0];
      title = args.slice(1).join(" ").trim();
      const res = await axios.get(url, {
        responseType: "arraybuffer",
        timeout: 30000,
        maxContentLength: MAX_AUDIO_MB * 1024 * 1024,
      });
      audioBuf = Buffer.from(res.data);
    }
  } catch (e) {
    return say(`❌ Gagal mengambil file audio: ${e.message}`);
  }

  if (!audioBuf || !audioBuf.length) {
    return say(
      `*RICH AUDIO PODCAST*\n\n` +
        `Balas pesan audio atau sertakan tautan MP3 untuk membuat tampilan pemutar podcast interaktif.\n\n` +
        `*Contoh Penggunaan:*\n` +
        `• *${usedPrefix}${command} Judul Episode | Nama Artis* (reply audio)\n` +
        `• *${usedPrefix}${command} https://contoh.com/audio.mp3 Judul Episode*`
    );
  }

  if (audioBuf.length > MAX_AUDIO_MB * 1024 * 1024) {
    return say(`⚠️ Ukuran audio melebihi batas maksimal ${MAX_AUDIO_MB} MB.`);
  }

  const brand = config.bot?.name || "Abdul MD";
  let artist = brand;
  if (title.includes("|")) {
    const [t, a] = title.split("|").map((s) => s.trim());
    title = t;
    if (a) artist = a;
  }
  if (!title) title = "Audio Podcast";

  await react("🎧");

  try {
    const [compressed, cover] = await Promise.all([
      compressAudioForRich(audioBuf),
      getCoverDataUri(),
    ]);

    if (!compressed?.dataUri) {
      throw new Error("Audio terlalu panjang untuk kartu interaktif, mengirim audio biasa.");
    }

    const html = buildAudioPlayerHtml({
      title,
      artist,
      coverUri: cover.dataUri,
      audioDataUri: compressed.dataUri,
      totalSec: compressed.totalSec,
      accent: cover.accent,
      brand,
    });

    const messageId = crypto.randomUUID();
    const unifiedData = JSON.stringify({
      response_id: messageId,
      sections: [
        {
          view_model: {
            __typename: "GenAISingleLayoutViewModel",
            primitive: {
              __typename: "GenAIaeacdsnwHtmlPrimitive",
              trusted_sources: [],
              payload: html.trim(),
            },
          },
        },
      ],
    });

    const payload = {
      messageContextInfo: {
        deviceListMetadata: {},
        deviceListMetadataVersion: 2,
        botMetadata: {
          capabilityMetadata: { capabilities: CAPABILITIES },
        },
      },
      botForwardedMessage: {
        message: {
          richResponseMessage: {
            messageType: 1,
            submessages: [{ messageType: 2, messageText: `🎧 ${title} — ${artist}` }],
            unifiedResponse: {
              data: Buffer.from(unifiedData, "utf8").toString("base64"),
            },
            contextInfo: {
              forwardingScore: 1,
              isForwarded: true,
              forwardedAiBotMessageInfo: { botJid: BOT_JID },
              forwardOrigin: 4,
            },
          },
        },
      },
    };

    await client.relayMessage(chat, payload, { messageId });
    await react("✅");
  } catch (e) {
    try {
      await client.sendMessage(
        chat,
        {
          audio: audioBuf,
          mimetype: "audio/mpeg",
          contextInfo: {
            externalAdReply: {
              title,
              body: artist,
              mediaType: 2,
              thumbnail: getThumb("menu") || undefined,
            },
          },
        },
        { quoted: m }
      );
      await react("✅");
    } catch {
      await react("❌");
      await say(`❌ Gagal mengirim rich audio: ${e.message}`);
    }
  }
}

export { pluginConfig as config, handler };
