/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
import { sendHtmlCard } from "../../src/lib/features/rich-engine.js";
import { buildGameBoyShellHtml } from "../../src/lib/features/gameboy-shell.js";

const pluginConfig = {
  name: "gamerich",
  alias: ["gamepad", "mariorich", "gameboy", "gbrich"],
  category: "rich",
  description: "Konsol Handheld GameBoy Retro Berwarna (Super Mario World 1-1 + Multi-Stage & Color Palette)",
  usage: ".mariorich",
  example: ".mariorich",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 1,
  isEnabled: true,
};

const GAME_SCRIPT = `
(function(){
  const cv = document.getElementById("lcd");
  const cx = cv.getContext("2d");
  const W = 240, H = 216, GY = 184;
  const PALETTES = [
    {
      name: "COLOR VIBRANT",
      skyTop: "#7bd5ff", skyBot: "#d8f8ff",
      hudBg: "#e8f8d8", hudInk: "#1c331b", hudBorder: "#3b5e37",
      mtnStroke: "#2b4c28", mtnFill: "#a5e384",
      cloudFill: "#ffffff", cloudShade: "#9ad18b", cloudStroke: "#1d381b",
      pipeLight: "#76e85f", pipeMain: "#38b835", pipeDark: "#1b541b",
      groundTop: "#64d448", groundMid: "#d9b468", groundDark: "#7a5328",
      blockFill: "#f59e0b", blockLight: "#fde047", blockStroke: "#451a03",
      coinFill: "#facc15",
      marioHat: "#ef4444", marioSkin: "#fcd34d", marioShirt: "#2563eb",
      enemyBody: "#b45309", enemyFeet: "#1f2937"
    },
    {
      name: "DMG CLASSIC",
      skyTop: "#e6f8cf", skyBot: "#d9f2b8",
      hudBg: "#ecfadc", hudInk: "#21381b", hudBorder: "#567d46",
      mtnStroke: "#2b4222", mtnFill: "#d2f0b4",
      cloudFill: "#f7ffee", cloudShade: "#88c070", cloudStroke: "#21381b",
      pipeLight: "#b4e391", pipeMain: "#7ec458", pipeDark: "#21381b",
      groundTop: "#88c070", groundMid: "#b8e096", groundDark: "#21381b",
      blockFill: "#7ec458", blockLight: "#c5eda6", blockStroke: "#21381b",
      coinFill: "#7ec458",
      marioHat: "#21381b", marioSkin: "#b8e096", marioShirt: "#466e38",
      enemyBody: "#466e38", enemyFeet: "#21381b"
    },
    {
      name: "SUNSET GOLD",
      skyTop: "#fda4af", skyBot: "#fef08a",
      hudBg: "#fff1f2", hudInk: "#4c0519", hudBorder: "#9f1239",
      mtnStroke: "#881337", mtnFill: "#FDA4AF",
      cloudFill: "#fff", cloudShade: "#fecdd3", cloudStroke: "#881337",
      pipeLight: "#4ade80", pipeMain: "#16a34a", pipeDark: "#052e16",
      groundTop: "#fb923c", groundMid: "#facc15", groundDark: "#713f12",
      blockFill: "#f97316", blockLight: "#fde047", blockStroke: "#431407",
      coinFill: "#eab308",
      marioHat: "#e11d48", marioSkin: "#fde68a", marioShirt: "#1d4ed8",
      enemyBody: "#9a3412", enemyFeet: "#1c1917"
    }
  ];
  let palIdx = 0, actx = null;
  function sfx(type) {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      const now = actx.currentTime, osc = actx.createOscillator(), gain = actx.createGain();
      osc.connect(gain); gain.connect(actx.destination);
      if (type === "jump") {
        osc.type = "square"; osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(560, now + 0.14);
        gain.gain.setValueAtTime(0.08, now); gain.gain.linearRampToValueAtTime(0.001, now + 0.15);
        osc.start(now); osc.stop(now + 0.15);
      } else if (type === "coin") {
        osc.type = "square"; osc.frequency.setValueAtTime(987, now);
        osc.frequency.setValueAtTime(1318, now + 0.06);
        gain.gain.setValueAtTime(0.08, now); gain.gain.linearRampToValueAtTime(0.001, now + 0.22);
        osc.start(now); osc.stop(now + 0.22);
      } else if (type === "stomp") {
        osc.type = "triangle"; osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(90, now + 0.12);
        gain.gain.setValueAtTime(0.1, now); gain.gain.linearRampToValueAtTime(0.001, now + 0.12);
        osc.start(now); osc.stop(now + 0.12);
      } else if (type === "die") {
        osc.type = "sawtooth"; osc.frequency.setValueAtTime(420, now);
        osc.frequency.linearRampToValueAtTime(110, now + 0.35);
        gain.gain.setValueAtTime(0.09, now); gain.gain.linearRampToValueAtTime(0.001, now + 0.36);
        osc.start(now); osc.stop(now + 0.36);
      }
    } catch (e) {}
  }
  const keys = { l: false, r: false, u: false, d: false, a: false, b: false };
  let lives = 3, score = 100, coins = 1, world = 1, stage = 1;
  let timeLeft = 400, frame = 0, paused = false, gameOver = false, bannerMsg = "", bannerTimer = 0;
  let m = { x: 86, y: GY - 18, vx: 0, vy: 0, w: 12, h: 18, onGround: true, dir: 1, inv: 0 };
  let camX = 0, blocks = [], pipes = [], enemies = [], coinItems = [], clouds = [], palms = [], mountains = [], pops = [], flagX = 1850;
  function buildWorld(wNum) {
    camX = 0; m.x = 64; m.y = GY - 18; m.vx = 0; m.vy = 0; m.onGround = true; m.dir = 1; timeLeft = 400;
    blocks = []; pipes = []; enemies = []; coinItems = []; clouds = []; palms = []; mountains = []; pops = [];
    for (let x = 20; x < 2100; x += 220) {
      mountains.push({ x, w: 70, h: 42 }, { x: x + 36, w: 130, h: 86 });
      palms.push({ x: x + 80, h: 24 }, { x: x + 106, h: 32 });
    }
    for (let x = 40; x < 2100; x += 150) clouds.push({ x: x + (x % 60), y: 48 + (x % 22) });
    pipes.push({ x: 10, y: GY - 28, w: 24, h: 28 });
    for (let x = 250; x < 1700; x += 240) {
      const ph = 26 + ((x / 240) % 2) * 12;
      pipes.push({ x, y: GY - ph, w: 24, h: ph });
    }
    blocks.push({ x: 60, y: GY - 64, w: 14, h: 14, hit: false, coin: true });
    for (let x = 160; x < 1680; x += 170) {
      blocks.push({ x, y: GY - 58, w: 14, h: 14, hit: false, coin: true });
      blocks.push({ x: x + 14, y: GY - 58, w: 14, h: 14, hit: false, coin: false });
      blocks.push({ x: x + 28, y: GY - 58, w: 14, h: 14, hit: false, coin: true });
      if (x % 340 === 0) blocks.push({ x: x + 14, y: GY - 96, w: 14, h: 14, hit: false, coin: true });
    }
    for (let x = 125; x < 1700; x += 135) {
      coinItems.push({ x, y: GY - 36, taken: false }, { x: x + 16, y: GY - 48, taken: false });
    }
    const enemyStep = Math.max(110, 190 - wNum * 15);
    for (let x = 195; x < 1720; x += enemyStep) {
      enemies.push({ x, y: GY - 14, vx: -0.85 - wNum * 0.1, w: 14, h: 14, alive: true, squash: 0 });
    }
    flagX = 1820;
  }
  function showBanner(txt, frames = 75) { bannerMsg = txt; bannerTimer = frames; }
  function jump() {
    if (gameOver) { lives = 3; score = 100; coins = 1; world = 1; stage = 1; gameOver = false; buildWorld(world); return; }
    if (paused) { paused = false; return; }
    if (m.onGround) { m.vy = -6.7; m.onGround = false; sfx("jump"); }
  }
  function hitMario() {
    if (m.inv > 0) return;
    sfx("die"); lives--;
    if (lives <= 0) { lives = 0; gameOver = true; showBanner("GAME OVER - PRESS START / A", 9999); }
    else { m.inv = 90; m.vy = -5; showBanner("OUCH! LIVES x0" + lives, 60); }
  }
  function update() {
    frame++; if (bannerTimer > 0) bannerTimer--; if (paused || gameOver) return;
    if (frame % 45 === 0 && timeLeft > 0) { timeLeft--; if (timeLeft === 0) hitMario(); }
    if (m.inv > 0) m.inv--;
    const maxSpd = keys.b ? 2.8 : 2.0;
    if (keys.l) { m.vx = -maxSpd; m.dir = -1; }
    else if (keys.r) { m.vx = maxSpd; m.dir = 1; }
    else { m.vx *= 0.78; if (Math.abs(m.vx) < 0.08) m.vx = 0; }
    m.x = Math.max(4, m.x + m.vx);
    for (const p of pipes) {
      if (m.y + m.h > p.y + 2 && m.y < p.y + p.h) {
        if (m.vx > 0 && m.x + m.w > p.x && m.x < p.x) m.x = p.x - m.w;
        if (m.vx < 0 && m.x < p.x + p.w && m.x + m.w > p.x + p.w) m.x = p.x + p.w;
      }
    }
    m.vy += 0.34; m.y += m.vy; m.onGround = false;
    if (m.y + m.h >= GY) { m.y = GY - m.h; m.vy = 0; m.onGround = true; }
    for (const p of pipes) {
      if (m.x + m.w > p.x + 2 && m.x < p.x + p.w - 2) {
        if (m.vy >= 0 && m.y + m.h >= p.y && m.y + m.h - m.vy <= p.y + 6) { m.y = p.y - m.h; m.vy = 0; m.onGround = true; }
      }
    }
    for (const b of blocks) {
      if (m.x + m.w > b.x + 1 && m.x < b.x + b.w - 1) {
        if (m.vy < 0 && m.y <= b.y + b.h && m.y - m.vy >= b.y + b.h - 4) {
          m.y = b.y + b.h; m.vy = 1.2;
          if (!b.hit) { b.hit = true; score += 100; coins++; sfx("coin"); pops.push({ x: b.x + 2, y: b.y - 8, txt: "+100", t: 28 }); }
          else sfx("stomp");
        } else if (m.vy >= 0 && m.y + m.h >= b.y && m.y + m.h - m.vy <= b.y + 6) {
          m.y = b.y - m.h; m.vy = 0; m.onGround = true;
        }
      }
    }
    for (const c of coinItems) {
      if (!c.taken && Math.abs(m.x + 6 - c.x) < 11 && Math.abs(m.y + 9 - c.y) < 12) {
        c.taken = true; coins++; score += 200; sfx("coin"); pops.push({ x: c.x, y: c.y - 6, txt: "+200", t: 25 });
      }
    }
    for (const e of enemies) {
      if (!e.alive) { if (e.squash > 0) e.squash--; continue; }
      if (Math.abs(e.x - m.x) > 260) continue;
      e.x += e.vx;
      for (const p of pipes) { if (e.x + e.w > p.x && e.x < p.x + p.w) { e.vx = -e.vx; e.x += e.vx * 2; } }
      if (e.x < 36) e.vx = Math.abs(e.vx);
      if (m.x + m.w > e.x + 2 && m.x < e.x + e.w - 2 && m.y + m.h > e.y + 2 && m.y < e.y + e.h) {
        if (m.vy > 0 && m.y + m.h - m.vy <= e.y + 8) {
          e.alive = false; e.squash = 25; m.vy = -5.2; score += 250; sfx("stomp"); pops.push({ x: e.x, y: e.y - 6, txt: "250", t: 25 });
        } else hitMario();
      }
    }
    for (let i = pops.length - 1; i >= 0; i--) { pops[i].y -= 0.5; if (--pops[i].t <= 0) pops.splice(i, 1); }
    camX += (Math.max(0, m.x - 84) - camX) * 0.25;
    if (m.x >= flagX) {
      score += 1000; sfx("coin"); stage++; if (stage > 4) { stage = 1; world++; }
      showBanner("STAGE CLEAR! WORLD " + world + "-" + stage, 85); buildWorld(world);
    }
  }
  function drawMountain(P, x, w, h) {
    cx.save(); cx.beginPath(); cx.moveTo(x, GY); cx.lineTo(x + w / 2, GY - h); cx.lineTo(x + w, GY); cx.closePath();
    cx.fillStyle = P.mtnFill; cx.fill(); cx.lineWidth = 1.5; cx.strokeStyle = P.mtnStroke; cx.stroke(); cx.restore();
  }
  function drawPalm(P, x, h) {
    const topY = GY - h; cx.strokeStyle = P.mtnStroke; cx.lineWidth = 2;
    cx.beginPath(); cx.moveTo(x, GY); cx.lineTo(x, topY); cx.stroke();
    for (const dx of [-9, -5, 5, 9]) { cx.beginPath(); cx.arc(x + dx / 2, topY + 2, Math.abs(dx) * 0.7, Math.PI, 0, false); cx.stroke(); }
  }
  function drawCloud(P, x, y) {
    cx.fillStyle = P.cloudFill; cx.strokeStyle = P.cloudStroke; cx.lineWidth = 1.5;
    cx.beginPath(); cx.arc(x, y, 7, 0, Math.PI * 2); cx.arc(x + 9, y - 3, 8, 0, Math.PI * 2);
    cx.arc(x + 19, y - 1, 7, 0, Math.PI * 2); cx.arc(x + 27, y + 1, 6, 0, Math.PI * 2); cx.fill(); cx.stroke();
    cx.fillStyle = P.cloudShade; cx.fillRect(x - 3, y + 3, 32, 3);
  }
  function drawMario(P, sx, sy) {
    if (m.inv > 0 && Math.floor(frame / 3) % 2 === 0) return;
    const step = !m.onGround ? 2 : Math.abs(m.vx) > 0.2 ? Math.floor(frame / 5) % 2 : 0;
    cx.save();
    if (m.dir < 0) { cx.translate(sx + m.w / 2, 0); cx.scale(-1, 1); cx.translate(-(sx + m.w / 2), 0); }
    cx.fillStyle = P.marioHat; cx.fillRect(sx + 2, sy, 8, 3); cx.fillRect(sx + 1, sy + 2, 11, 2);
    cx.fillStyle = P.marioSkin; cx.fillRect(sx + 2, sy + 4, 8, 5);
    cx.fillStyle = "#111"; cx.fillRect(sx + 7, sy + 5, 2, 2); cx.fillRect(sx + 6, sy + 7, 4, 1);
    cx.fillStyle = P.marioHat; cx.fillRect(sx + 1, sy + 9, 10, 5);
    cx.fillStyle = P.marioShirt; cx.fillRect(sx + 3, sy + 9, 6, 6);
    cx.fillStyle = "#facc15"; cx.fillRect(sx + 4, sy + 12, 1, 1); cx.fillRect(sx + 7, sy + 12, 1, 1);
    cx.fillStyle = "#1e1b4b";
    if (step === 1) { cx.fillRect(sx + 1, sy + 15, 4, 3); cx.fillRect(sx + 8, sy + 14, 4, 3); }
    else if (step === 2) { cx.fillRect(sx + 1, sy + 14, 4, 3); cx.fillRect(sx + 7, sy + 13, 4, 4); }
    else { cx.fillRect(sx + 2, sy + 15, 4, 3); cx.fillRect(sx + 7, sy + 15, 4, 3); }
    cx.restore();
  }
  function render() {
    const P = PALETTES[palIdx];
    const sky = cx.createLinearGradient(0, 34, 0, GY); sky.addColorStop(0, P.skyTop); sky.addColorStop(1, P.skyBot);
    cx.fillStyle = sky; cx.fillRect(0, 0, W, H);
    for (const mt of mountains) { const sx = mt.x - camX * 0.55; if (sx > -150 && sx < W + 40) drawMountain(P, sx, mt.w, mt.h); }
    for (const pl of palms) { const sx = pl.x - camX * 0.75; if (sx > -30 && sx < W + 30) drawPalm(P, sx, pl.h); }
    for (const cl of clouds) { const sx = cl.x - camX * 0.35; if (sx > -45 && sx < W + 45) drawCloud(P, sx, cl.y); }
    const fx = flagX - camX;
    if (fx > -20 && fx < W + 20) {
      cx.fillStyle = "#15803d"; cx.fillRect(fx, GY - 95, 3, 95);
      cx.fillStyle = "#facc15"; cx.beginPath(); cx.arc(fx + 1.5, GY - 97, 4, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = "#ef4444"; cx.beginPath(); cx.moveTo(fx + 3, GY - 92); cx.lineTo(fx + 24, GY - 84); cx.lineTo(fx + 3, GY - 76); cx.fill();
    }
    for (const p of pipes) {
      const sx = Math.round(p.x - camX); if (sx < -30 || sx > W + 30) continue;
      cx.fillStyle = P.pipeMain; cx.fillRect(sx + 2, p.y + 8, p.w - 4, p.h - 8);
      cx.fillStyle = P.pipeLight; cx.fillRect(sx + 5, p.y + 8, 5, p.h - 8);
      cx.strokeStyle = P.pipeDark; cx.lineWidth = 1.5; cx.strokeRect(sx + 2, p.y + 8, p.w - 4, p.h - 8);
      cx.fillStyle = P.pipeMain; cx.fillRect(sx, p.y, p.w, 8);
      cx.fillStyle = P.pipeLight; cx.fillRect(sx + 3, p.y + 1, 5, 6); cx.strokeRect(sx, p.y, p.w, 8);
    }
    for (const b of blocks) {
      const sx = Math.round(b.x - camX); if (sx < -20 || sx > W + 20) continue;
      cx.fillStyle = b.hit ? "#9ca3af" : P.blockFill; cx.fillRect(sx, b.y, b.w, b.h);
      cx.strokeStyle = P.blockStroke; cx.lineWidth = 1.4; cx.strokeRect(sx, b.y, b.w, b.h);
      if (!b.hit && b.coin) { cx.fillStyle = P.blockLight; cx.font = "bold 9px monospace"; cx.fillText("?", sx + 4, b.y + 10); }
    }
    for (const c of coinItems) {
      if (c.taken) continue; const sx = Math.round(c.x - camX); if (sx < -15 || sx > W + 15) continue;
      cx.fillStyle = P.coinFill; cx.strokeStyle = P.blockStroke; cx.lineWidth = 1.2;
      cx.beginPath(); cx.ellipse(sx, c.y, 4, 5.5, 0, 0, Math.PI * 2); cx.fill(); cx.stroke();
    }
    for (const e of enemies) {
      if (!e.alive && e.squash <= 0) continue; const sx = Math.round(e.x - camX); if (sx < -20 || sx > W + 20) continue;
      if (!e.alive) { cx.fillStyle = P.enemyBody; cx.fillRect(sx, GY - 5, 14, 5); continue; }
      cx.fillStyle = P.enemyBody; cx.beginPath(); cx.arc(sx + 7, e.y + 6, 6.5, Math.PI, 0, false); cx.fill();
      cx.fillRect(sx + 2, e.y + 6, 10, 5); cx.fillStyle = "#fff"; cx.fillRect(sx + 3, e.y + 4, 2, 3); cx.fillRect(sx + 8, e.y + 4, 2, 3);
      cx.fillStyle = P.enemyFeet; const wf = Math.floor(frame / 7) % 2;
      cx.fillRect(sx + (wf ? 1 : 3), e.y + 11, 4, 3); cx.fillRect(sx + (wf ? 9 : 7), e.y + 11, 4, 3);
    }
    drawMario(P, Math.round(m.x - camX), Math.round(m.y));
    cx.fillStyle = P.hudInk; cx.font = "bold 8px monospace";
    for (const p of pops) cx.fillText(p.txt, Math.round(p.x - camX), Math.round(p.y));
    cx.fillStyle = P.groundTop; cx.fillRect(0, GY, W, 4);
    cx.fillStyle = P.groundMid; cx.fillRect(0, GY + 4, W, 12);
    cx.fillStyle = P.groundDark; cx.fillRect(0, GY + 16, W, 16);
    const gShift = Math.floor(camX) % 12; cx.strokeStyle = P.mtnStroke; cx.lineWidth = 1.2;
    cx.beginPath(); cx.moveTo(0, GY); cx.lineTo(W, GY); cx.moveTo(0, GY + 5); cx.lineTo(W, GY + 5); cx.moveTo(0, GY + 15); cx.lineTo(W, GY + 15);
    for (let x = -gShift; x < W; x += 12) { cx.moveTo(x, GY + 5); cx.lineTo(x - 4, GY + 15); }
    cx.stroke();
    cx.fillStyle = P.hudBg; cx.fillRect(0, 0, W, 34); cx.strokeStyle = P.hudBorder; cx.lineWidth = 1;
    cx.beginPath(); cx.moveTo(0, 30); cx.lineTo(W, 30); cx.moveTo(0, 33); cx.lineTo(W, 33); cx.stroke();
    cx.fillStyle = P.hudInk; cx.font = "bold 11px 'Courier New', monospace";
    cx.fillText("MARIO×" + String(lives).padStart(2, "0"), 4, 12); cx.fillText("WORLD", 118, 12); cx.fillText("TIME", 190, 12);
    cx.fillText(String(score).padStart(5, " "), 18, 25);
    cx.beginPath(); cx.ellipse(84, 21, 3.5, 4.8, 0, 0, Math.PI * 2); cx.strokeStyle = P.hudInk; cx.lineWidth = 1.3; cx.stroke();
    cx.fillText("×" + String(coins).padStart(2, "0"), 90, 25); cx.fillText(world + "-" + stage, 130, 25); cx.fillText(String(timeLeft).padStart(3, "0"), 198, 25);
    if (bannerTimer > 0 || paused) {
      cx.fillStyle = "rgba(15, 23, 42, 0.78)"; cx.fillRect(18, 86, W - 36, 36);
      cx.strokeStyle = "#facc15"; cx.lineWidth = 1.5; cx.strokeRect(18, 86, W - 36, 36);
      cx.fillStyle = "#ffffff"; cx.font = "bold 10px 'Courier New', monospace"; cx.textAlign = "center";
      cx.fillText(paused ? "PAUSED - PRESS START" : bannerMsg, W / 2, 108); cx.textAlign = "left";
    }
  }
  function loop() { update(); render(); requestAnimationFrame(loop); }
  function bindHold(id, keyName, onPress) {
    const el = document.getElementById(id);
    const down = (e) => { e.preventDefault(); keys[keyName] = true; el.classList.add("act"); if (onPress) onPress(); };
    const up = (e) => { e.preventDefault(); keys[keyName] = false; el.classList.remove("act"); };
    el.addEventListener("pointerdown", down); el.addEventListener("pointerup", up);
    el.addEventListener("pointerleave", up); el.addEventListener("pointercancel", up);
  }
  bindHold("btnL", "l"); bindHold("btnR", "r"); bindHold("btnU", "u", jump); bindHold("btnD", "d"); bindHold("btnA", "a", jump); bindHold("btnB", "b");
  document.getElementById("btnSel").addEventListener("pointerdown", (e) => {
    e.preventDefault(); palIdx = (palIdx + 1) % PALETTES.length; sfx("coin"); showBanner("MODE: " + PALETTES[palIdx].name, 55);
  });
  document.getElementById("btnSta").addEventListener("pointerdown", (e) => {
    e.preventDefault(); if (gameOver) jump(); else { paused = !paused; sfx("coin"); }
  });
  cv.addEventListener("pointerdown", (e) => { e.preventDefault(); jump(); });
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a") keys.l = true;
    if (e.key === "ArrowRight" || e.key === "d") keys.r = true;
    if (e.key === "ArrowUp" || e.key === "w" || e.key === " ") { e.preventDefault(); jump(); }
    if (e.key === "Shift" || e.key === "z") keys.b = true;
    if (e.key === "Enter") paused = !paused;
  });
  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a") keys.l = false;
    if (e.key === "ArrowRight" || e.key === "d") keys.r = false;
    if (e.key === "Shift" || e.key === "z") keys.b = false;
  });
  buildWorld(1); showBanner("WORLD 1-1 • START!", 65); loop();
})();
`;

async function handler(m, { sock }) {
  const playerName = m.pushName || String(m.sender || "").split("@")[0] || "PLAYER";
  const html = buildGameBoyShellHtml({ title: "Gamepad", playerName, gameScript: GAME_SCRIPT });
  await sendHtmlCard(sock, m, html, "Gamepad", "🕹️", { quoted: m });
}

export { pluginConfig as config, handler };
