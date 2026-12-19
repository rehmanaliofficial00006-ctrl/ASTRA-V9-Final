/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
import { sendHtmlCard, buildGameBaseCss, safeJson } from "../../src/lib/features/rich-engine.js";

const pluginConfig = {
  name: "caturrich",
  alias: ["caturbot"],
  category: "rich",
  description: "Catur Multiplayer (2 Pemain Pass & Play + Auto-Rotate Papan + Timer) & VS Bot AI (3 Level)",
  usage: ".caturrich [@lawan / nama_lawan]",
  example: ".caturrich @user",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 5,
  energi: 1,
  isEnabled: true,
};

function buildChessRichHtml({ p1 = "PEMAIN 1", p2 = "PEMAIN 2", startMode = "2p" } = {}) {
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"/>
<title>Catur Multiplayer — Abdul MD</title>
<style>
${buildGameBaseCss("board")}
.mode-bar{display:flex;gap:5px;margin-bottom:8px;flex-wrap:wrap;}
.mbtn{flex:1;min-width:68px;border:2px solid #0b0b0f;border-radius:7px;padding:6px 6px;font-size:10.5px;font-weight:900;background:var(--card);color:var(--soft);cursor:pointer;box-shadow:2px 2px 0 #0b0b0f;text-align:center;text-transform:uppercase;}
.mbtn.on{background:var(--acc);color:#0b0b0f;}
.p-strip{display:flex;align-items:center;justify-content:space-between;gap:6px;background:var(--card);border:2.5px solid #0b0b0f;border-radius:8px;padding:6px 9px;box-shadow:3px 3px 0 #0b0b0f;margin-bottom:6px;transition:transform .12s,border-color .12s;}
.p-strip.turn{border-color:#facc15;background:var(--card2);box-shadow:3px 3px 0 #facc15;}
.p-info{display:flex;align-items:center;gap:7px;min-width:0;flex:1;}
.p-badge{width:26px;height:26px;border-radius:6px;border:2px solid #0b0b0f;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:900;flex:none;}
.p-badge.w{background:#fef3c7;color:#0b0b0f;}
.p-badge.b{background:#1e293b;color:#f8fafc;}
.p-name{font-size:11.5px;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.p-cap{font-size:11px;color:#fbbf24;min-height:14px;letter-spacing:-1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.p-clock{font-family:ui-monospace,monospace;font-size:13px;font-weight:900;padding:4px 8px;border-radius:6px;background:#0b0b0f;color:#facc15;border:1.5px solid #483324;flex:none;}
.board-outer{position:relative;width:100%;max-width:420px;margin:0 auto;padding:6px;background:#271a12;border:3px solid #0b0b0f;border-radius:10px;box-shadow:5px 5px 0 #0b0b0f;}
.board{display:grid;grid-template-columns:repeat(8,1fr);width:100%;aspect-ratio:1/1;border:2.5px solid #0b0b0f;border-radius:4px;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation;}
.sq{position:relative;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;cursor:pointer;}
.sq.light{background:#f3dfb6;}
.sq.dark{background:#a66d43;}
.sq.sel{background:#facc15!important;}
.sq.last{box-shadow:inset 0 0 0 3px rgba(56,189,248,.85);}
.sq.chk{background:#ef4444!important;}
.sq .coord-f{position:absolute;right:2px;bottom:1px;font-size:8px;font-weight:900;opacity:.65;pointer-events:none;line-height:1;}
.sq .coord-r{position:absolute;left:2px;top:2px;font-size:8px;font-weight:900;opacity:.65;pointer-events:none;line-height:1;}
.sq.light .coord-f,.sq.light .coord-r{color:#78350f;}
.sq.dark .coord-f,.sq.dark .coord-r{color:#fef3c7;}
.pc{font-size:clamp(22px,6.8vw,34px);line-height:1;pointer-events:none;transition:transform .12s;}
.pc.w{color:#ffffff;text-shadow:0 2px 0 #0b0b0f,-1.5px -1.5px 0 #0b0b0f,1.5px -1.5px 0 #0b0b0f,-1.5px 1.5px 0 #0b0b0f,1.5px 1.5px 0 #0b0b0f;}
.pc.b{color:#18181b;text-shadow:0 1.5px 0 #f8fafc,-1px -1px 0 #f8fafc,1px -1px 0 #f8fafc,-1px 1px 0 #f8fafc,1px 1px 0 #f8fafc;}
.pc. rot{transform:rotate(180deg);}
.dot{width:30%;height:30%;border-radius:50%;background:rgba(15,23,42,.45);pointer-events:none;}
.ring{position:absolute;inset:3px;border-radius:50%;border:3.5px solid rgba(239,68,68,.88);pointer-events:none;}
.status-bar{margin-top:7px;background:var(--card);border:2.5px solid #0b0b0f;border-radius:8px;padding:7px 9px;box-shadow:3px 3px 0 #0b0b0f;display:flex;align-items:center;justify-content:space-between;gap:8px;}
.stxt{font-size:11.5px;font-weight:900;color:#fff;flex:1;}
.hist{margin-top:6px;background:#160f0a;border:2px solid #0b0b0f;border-radius:7px;padding:5px 8px;font-family:ui-monospace,monospace;font-size:10.5px;color:#fde68a;white-space:nowrap;overflow-x:auto;scrollbar-width:none;}
.hist::-webkit-scrollbar{display:none;}
.ctrl-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:7px;}
.ctrl-grid .btn{padding:8px 4px;font-size:11px;}
.promo-modal{position:absolute;inset:0;background:rgba(11,11,15,.85);display:none;align-items:center;justify-content:center;z-index:10;border-radius:8px;}
.promo-modal.on{display:flex;}
.promo-box{background:var(--card);border:3px solid #0b0b0f;border-radius:10px;padding:12px;box-shadow:5px 5px 0 #0b0b0f;text-align:center;}
.promo-title{font-size:12px;font-weight:900;margin-bottom:8px;color:#facc15;text-transform:uppercase;}
.promo-row{display:flex;gap:8px;}
.pchoice{width:50px;height:50px;border-radius:8px;border:2.5px solid #0b0b0f;background:var(--card2);font-size:30px;cursor:pointer;box-shadow:2px 2px 0 #0b0b0f;display:flex;align-items:center;justify-content:center;}
</style>
</head>
<body>
<div class="stage"><div class="app">
  <div class="top">
    <div class="logo">♟️</div>
    <div class="meta">
      <div class="title">CATUR MULTIPLAYER ARENA</div>
      <div class="sub">2 Pemain (Lokal / Grup) & VS Elysia AI • Rokade • En Passant • Promosi</div>
    </div>
  </div>

  <div class="mode-bar">
    <button class="mbtn" id="m2p" type="button">👥 2 PEMAIN (PVP)</button>
    <button class="mbtn" id="mAi1" type="button">🤖 AI MUDAH</button>
    <button class="mbtn" id="mAi2" type="button">🤖 AI SEDANG</button>
    <button class="mbtn" id="mAi3" type="button">🤖 AI MASTER</button>
  </div>

  <div class="p-strip" id="topStrip">
    <div class="p-info">
      <div class="p-badge b" id="topBadge">♚</div>
      <div style="min-width:0;flex:1;">
        <div class="p-name" id="topName">PEMAIN 2 (HITAM)</div>
        <div class="p-cap" id="topCap"></div>
      </div>
    </div>
    <div class="p-clock" id="topClock">10:00</div>
  </div>

  <div class="board-outer">
    <div class="board" id="board"></div>
    <div class="promo-modal" id="promoModal">
      <div class="promo-box">
        <div class="promo-title">Pilih Promosi Bidak</div>
        <div class="promo-row" id="promoRow"></div>
      </div>
    </div>
  </div>

  <div class="p-strip" id="botStrip" style="margin-top:6px;margin-bottom:0;">
    <div class="p-info">
      <div class="p-badge w" id="botBadge">♔</div>
      <div style="min-width:0;flex:1;">
        <div class="p-name" id="botName">PEMAIN 1 (PUTIH)</div>
        <div class="p-cap" id="botCap"></div>
      </div>
    </div>
    <div class="p-clock" id="botClock">10:00</div>
  </div>

  <div class="status-bar">
    <div class="stxt" id="stxt">Giliran PUTIH melangkah</div>
  </div>

  <div class="hist" id="hist">Riwayat: -</div>

  <div class="ctrl-grid">
    <button class="btn alt" id="btnUndo" type="button">↩ UNDO</button>
    <button class="btn alt" id="btnFlip" type="button">🔄 BALIK</button>
    <button class="btn alt" id="btnAutoRot" type="button">🧭 AUTO: OFF</button>
    <button class="btn" id="btnNew" type="button">↻ BARU</button>
  </div>
</div></div>

<script>
(function(){
  const CFG = ${safeJson({ p1, p2, startMode })};
  const GLYPH = {
    wK:'♔', wQ:'♕', wR:'♖', wB:'♗', wN:'♘', wP:'♙',
    bK:'♚', bQ:'♛', bR:'♜', bB:'♝', bN:'♞', bP:'♟'
  };
  const VAL = { P:100, N:320, B:330, R:500, Q:900, K:20000 };
  const PST_P = [
    [0,0,0,0,0,0,0,0],
    [50,50,50,50,50,50,50,50],
    [10,10,20,30,30,20,10,10],
    [5,5,10,27,27,10,5,5],
    [0,0,0,22,22,0,0,0],
    [5,-5,-10,0,0,-10,-5,5],
    [5,10,10,-22,-22,10,10,5],
    [0,0,0,0,0,0,0,0]
  ];
  const PST_N = [
    [-50,-40,-30,-30,-30,-30,-40,-50],
    [-40,-20,0,0,0,0,-20,-40],
    [-30,0,10,15,15,10,0,-30],
    [-30,5,15,20,20,15,5,-30],
    [-30,0,15,20,20,15,0,-30],
    [-30,5,10,15,15,10,5,-30],
    [-40,-20,0,5,5,0,-20,-40],
    [-50,-40,-30,-30,-30,-30,-40,-50]
  ];

  let mode = CFG.startMode || '2p'; // '2p' | 'ai1' | 'ai2' | 'ai3'
  let board = [], turn = 'w', selected = null, legalForSel = [];
  let castle = { wK:true, wQ:true, bK:true, bQ:true };
  let ep = null, lastMove = null, gameOver = false;
  let flipped = false, autoRotate = false;
  let history = [], snapshots = [], capW = [], capB = [];
  let timeW = 600, timeB = 600, pendingPromo = null;

  let actx = null;
  function sfx(kind) {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const now = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
      o.connect(g); g.connect(actx.destination);
      if (kind === 'move') {
        o.type = 'triangle'; o.frequency.setValueAtTime(300, now); o.frequency.exponentialRampToValueAtTime(180, now + 0.07);
        g.gain.setValueAtTime(0.08, now); g.gain.linearRampToValueAtTime(0.001, now + 0.08);
        o.start(now); o.stop(now + 0.08);
      } else if (kind === 'cap') {
        o.type = 'square'; o.frequency.setValueAtTime(480, now); o.frequency.exponentialRampToValueAtTime(140, now + 0.11);
        g.gain.setValueAtTime(0.09, now); g.gain.linearRampToValueAtTime(0.001, now + 0.12);
        o.start(now); o.stop(now + 0.12);
      } else if (kind === 'chk') {
        o.type = 'sawtooth'; o.frequency.setValueAtTime(580, now); o.frequency.setValueAtTime(740, now + 0.08);
        g.gain.setValueAtTime(0.09, now); g.gain.linearRampToValueAtTime(0.001, now + 0.22);
        o.start(now); o.stop(now + 0.22);
      }
    } catch (e) {}
  }

  function initBoard() {
    board = [
      ['bR','bN','bB','bQ','bK','bB','bN','bR'],
      ['bP','bP','bP','bP','bP','bP','bP','bP'],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      ['wP','wP','wP','wP','wP','wP','wP','wP'],
      ['wR','wN','wB','wQ','wK','wB','wN','wR']
    ];
    turn = 'w'; selected = null; legalForSel = [];
    castle = { wK:true, wQ:true, bK:true, bQ:true };
    ep = null; lastMove = null; gameOver = false; pendingPromo = null;
    history = []; snapshots = []; capW = []; capB = [];
    timeW = 600; timeB = 600;
    if (autoRotate && mode === '2p') flipped = false;
    updateModeUI();
    render();
  }

  function cloneState() {
    return {
      board: board.map(r => r.slice()),
      turn,
      castle: { ...castle },
      ep: ep ? { ...ep } : null,
      lastMove: lastMove ? { ...lastMove } : null,
      gameOver,
      history: history.slice(),
      capW: capW.slice(),
      capB: capB.slice(),
      timeW, timeB
    };
  }

  function inBounds(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }
  function colorOf(p) { return p ? p[0] : null; }
  function typeOf(p) { return p ? p[1] : null; }

  function findKing(bd, col) {
    const target = col + 'K';
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (bd[r][c] === target) return { r, c };
    return null;
  }

  function isSquareAttacked(bd, r, c, byCol) {
    const pDir = byCol === 'w' ? 1 : -1;
    for (const dc of [-1, 1]) {
      const pr = r + pDir, pc = c + dc;
      if (inBounds(pr, pc) && bd[pr][pc] === byCol + 'P') return true;
    }
    const kJumps = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
    for (const [dr, dc] of kJumps) {
      const nr = r + dr, nc = c + dc;
      if (inBounds(nr, nc) && bd[nr][nc] === byCol + 'N') return true;
    }
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const nr = r + dr, nc = c + dc;
      if (inBounds(nr, nc) && bd[nr][nc] === byCol + 'K') return true;
    }
    const ortho = [[-1,0],[1,0],[0,-1],[0,1]];
    for (const [dr, dc] of ortho) {
      let nr = r + dr, nc = c + dc;
      while (inBounds(nr, nc)) {
        const p = bd[nr][nc];
        if (p) { if (p === byCol + 'R' || p === byCol + 'Q') return true; break; }
        nr += dr; nc += dc;
      }
    }
    const diag = [[-1,-1],[-1,1],[1,-1],[1,1]];
    for (const [dr, dc] of diag) {
      let nr = r + dr, nc = c + dc;
      while (inBounds(nr, nc)) {
        const p = bd[nr][nc];
        if (p) { if (p === byCol + 'B' || p === byCol + 'Q') return true; break; }
        nr += dr; nc += dc;
      }
    }
    return false;
  }

  function inCheck(bd, col) {
    const k = findKing(bd, col);
    if (!k) return true;
    return isSquareAttacked(bd, k.r, k.c, col === 'w' ? 'b' : 'w');
  }

  function pseudoMovesFor(bd, r, c, cst, epSq) {
    const p = bd[r][c]; if (!p) return [];
    const col = p[0], opp = col === 'w' ? 'b' : 'w', tp = p[1], mv = [];
    if (tp === 'P') {
      const dir = col === 'w' ? -1 : 1, startR = col === 'w' ? 6 : 1, promoR = col === 'w' ? 0 : 7;
      if (inBounds(r + dir, c) && !bd[r + dir][c]) {
        mv.push({ sr:r, sc:c, er:r+dir, ec:c, promo: r+dir === promoR });
        if (r === startR && !bd[r + 2*dir][c]) mv.push({ sr:r, sc:c, er:r+2*dir, ec:c, doublePawn:true });
      }
      for (const dc of [-1, 1]) {
        const nr = r + dir, nc = c + dc;
        if (!inBounds(nr, nc)) continue;
        if (bd[nr][nc] && colorOf(bd[nr][nc]) === opp) {
          mv.push({ sr:r, sc:c, er:nr, ec:nc, promo: nr === promoR });
        } else if (epSq && epSq.r === nr && epSq.c === nc) {
          mv.push({ sr:r, sc:c, er:nr, ec:nc, isEp:true });
        }
      }
    } else if (tp === 'N') {
      for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
        const nr = r + dr, nc = c + dc;
        if (inBounds(nr, nc) && colorOf(bd[nr][nc]) !== col) mv.push({ sr:r, sc:c, er:nr, ec:nc });
      }
    } else if (tp === 'B' || tp === 'R' || tp === 'Q') {
      const dirs = [];
      if (tp !== 'B') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
      if (tp !== 'R') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (inBounds(nr, nc)) {
          if (!bd[nr][nc]) mv.push({ sr:r, sc:c, er:nr, ec:nc });
          else { if (colorOf(bd[nr][nc]) === opp) mv.push({ sr:r, sc:c, er:nr, ec:nc }); break; }
          nr += dr; nc += dc;
        }
      }
    } else if (tp === 'K') {
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const nr = r + dr, nc = c + dc;
        if (inBounds(nr, nc) && colorOf(bd[nr][nc]) !== col) mv.push({ sr:r, sc:c, er:nr, ec:nc });
      }
      const row = col === 'w' ? 7 : 0;
      if (r === row && c === 4 && !isSquareAttacked(bd, row, 4, opp)) {
        if (cst[col + 'K'] && !bd[row][5] && !bd[row][6] && bd[row][7] === col + 'R' &&
            !isSquareAttacked(bd, row, 5, opp) && !isSquareAttacked(bd, row, 6, opp)) {
          mv.push({ sr:row, sc:4, er:row, ec:6, castle:'K' });
        }
        if (cst[col + 'Q'] && !bd[row][3] && !bd[row][2] && !bd[row][1] && bd[row][0] === col + 'R' &&
            !isSquareAttacked(bd, row, 3, opp) && !isSquareAttacked(bd, row, 2, opp)) {
          mv.push({ sr:row, sc:4, er:row, ec:2, castle:'Q' });
        }
      }
    }
    return mv;
  }

  function applyMoveOnBoard(bd, m, promoPiece = 'Q') {
    const nb = bd.map(r => r.slice());
    const p = nb[m.sr][m.sc];
    const col = p[0];
    let cap = nb[m.er][m.ec];
    if (m.isEp) {
      const capR = col === 'w' ? m.er + 1 : m.er - 1;
      cap = nb[capR][m.ec];
      nb[capR][m.ec] = null;
    }
    nb[m.er][m.ec] = m.promo ? col + promoPiece : p;
    nb[m.sr][m.sc] = null;
    if (m.castle === 'K') { nb[m.sr][5] = nb[m.sr][7]; nb[m.sr][7] = null; }
    if (m.castle === 'Q') { nb[m.sr][3] = nb[m.sr][0]; nb[m.sr][0] = null; }
    return { nb, cap };
  }

  function legalMovesFor(bd, r, c, cst, epSq) {
    const p = bd[r][c]; if (!p) return [];
    const col = p[0];
    return pseudoMovesFor(bd, r, c, cst, epSq).filter(m => {
      const { nb } = applyMoveOnBoard(bd, m, 'Q');
      return !inCheck(nb, col);
    });
  }

  function allLegalMoves(bd, col, cst, epSq) {
    const list = [];
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      if (colorOf(bd[r][c]) === col) {
        const ms = legalMovesFor(bd, r, c, cst, epSq);
        for (const m of ms) list.push(m);
      }
    }
    return list;
  }

  function sqName(r, c) { return 'abcdefgh'[c] + (8 - r); }

  function commitMove(m, promoChoice = 'Q') {
    snapshots.push(cloneState());
    const piece = board[m.sr][m.sc];
    const col = piece[0], tp = piece[1];
    const { nb, cap } = applyMoveOnBoard(board, m, promoChoice);
    board = nb;

    if (cap) {
      if (col === 'w') capW.push(cap);
      else capB.push(cap);
    }

    if (piece === 'wK') { castle.wK = false; castle.wQ = false; }
    if (piece === 'bK') { castle.bK = false; castle.bQ = false; }
    if (m.sr === 7 && m.sc === 0 || m.er === 7 && m.ec === 0) castle.wQ = false;
    if (m.sr === 7 && m.sc === 7 || m.er === 7 && m.ec === 7) castle.wK = false;
    if (m.sr === 0 && m.sc === 0 || m.er === 0 && m.ec === 0) castle.bQ = false;
    if (m.sr === 0 && m.sc === 7 || m.er === 0 && m.ec === 7) castle.bK = false;

    ep = m.doublePawn ? { r: (m.sr + m.er) / 2, c: m.sc } : null;
    lastMove = { sr: m.sr, sc: m.sc, er: m.er, ec: m.ec };

    let notation = m.castle === 'K' ? 'O-O' : m.castle === 'Q' ? 'O-O-O'
      : (tp === 'P' ? (cap ? 'abcdefgh'[m.sc] + 'x' : '') : tp + (cap ? 'x' : '')) + sqName(m.er, m.ec) + (m.promo ? '=' + promoChoice : '');

    turn = col === 'w' ? 'b' : 'w';
    selected = null; legalForSel = [];

    const oppMoves = allLegalMoves(board, turn, castle, ep);
    const chk = inCheck(board, turn);
    if (chk) notation += oppMoves.length === 0 ? '#' : '+';
    history.push(notation);

    if (oppMoves.length === 0) {
      gameOver = true;
      sfx('chk');
    } else if (chk) {
      sfx('chk');
    } else if (cap) {
      sfx('cap');
    } else {
      sfx('move');
    }

    if (!gameOver && mode === '2p' && autoRotate) {
      flipped = (turn === 'b');
    }

    render();

    if (!gameOver && mode !== '2p' && turn === 'b') {
      setTimeout(playAiTurn, 260);
    }
  }

  function evalBoard(bd) {
    let score = 0;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const p = bd[r][c]; if (!p) continue;
      const col = p[0], tp = p[1];
      let v = VAL[tp] || 0;
      const pr = col === 'w' ? r : 7 - r;
      if (tp === 'P') v += PST_P[pr][c];
      else if (tp === 'N') v += PST_N[pr][c];
      else if (tp === 'B' || tp === 'Q') v += (r >= 2 && r <= 5 && c >= 2 && c <= 5) ? 12 : 0;
      score += col === 'b' ? v : -v;
    }
    return score;
  }

  function minimax(bd, depth, alpha, beta, isMax, cst, epSq) {
    const col = isMax ? 'b' : 'w';
    const moves = allLegalMoves(bd, col, cst, epSq);
    if (depth === 0 || moves.length === 0) {
      if (moves.length === 0) {
        if (inCheck(bd, col)) return isMax ? -99999 : 99999;
        return 0;
      }
      return evalBoard(bd);
    }
    moves.sort((a, b) => (bd[b.er][b.ec] ? 10 : 0) - (bd[a.er][a.ec] ? 10 : 0));
    if (isMax) {
      let maxEv = -Infinity;
      for (const m of moves) {
        const { nb } = applyMoveOnBoard(bd, m, 'Q');
        const ev = minimax(nb, depth - 1, alpha, beta, false, cst, null);
        if (ev > maxEv) maxEv = ev;
        if (ev > alpha) alpha = ev;
        if (beta <= alpha) break;
      }
      return maxEv;
    } else {
      let minEv = Infinity;
      for (const m of moves) {
        const { nb } = applyMoveOnBoard(bd, m, 'Q');
        const ev = minimax(nb, depth - 1, alpha, beta, true, cst, null);
        if (ev < minEv) minEv = ev;
        if (ev < beta) beta = ev;
        if (beta <= alpha) break;
      }
      return minEv;
    }
  }

  function playAiTurn() {
    if (gameOver || turn !== 'b') return;
    const moves = allLegalMoves(board, 'b', castle, ep);
    if (!moves.length) return;
    let chosen = moves[0];
    if (mode === 'ai1') {
      const caps = moves.filter(m => board[m.er][m.ec]);
      chosen = (caps.length && Math.random() < 0.65)
        ? caps[Math.floor(Math.random() * caps.length)]
        : moves[Math.floor(Math.random() * moves.length)];
    } else {
      const depth = mode === 'ai3' ? 3 : 2;
      let bestScore = -Infinity;
      moves.sort((a, b) => (board[b.er][b.ec] ? 12 : 0) - (board[a.er][a.ec] ? 12 : 0));
      for (const m of moves) {
        const { nb } = applyMoveOnBoard(board, m, 'Q');
        const sc = minimax(nb, depth - 1, -Infinity, Infinity, false, castle, null) + (Math.random() * 6 - 3);
        if (sc > bestScore) { bestScore = sc; chosen = m; }
      }
    }
    commitMove(chosen, 'Q');
  }

  function onSquareTap(r, c) {
    if (gameOver || pendingPromo) return;
    if (mode !== '2p' && turn === 'b') return;

    const hitMove = legalForSel.find(m => m.er === r && m.ec === c);
    if (hitMove) {
      if (hitMove.promo) {
        openPromoModal(hitMove);
      } else {
        commitMove(hitMove, 'Q');
      }
      return;
    }

    const p = board[r][c];
    if (p && colorOf(p) === turn) {
      selected = { r, c };
      legalForSel = legalMovesFor(board, r, c, castle, ep);
      render();
    } else {
      selected = null;
      legalForSel = [];
      render();
    }
  }

  function openPromoModal(moveObj) {
    pendingPromo = moveObj;
    const modal = document.getElementById('promoModal');
    const row = document.getElementById('promoRow');
    row.innerHTML = '';
    ['Q','R','B','N'].forEach(tp => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pchoice';
      btn.textContent = GLYPH[turn + tp];
      btn.onclick = () => {
        modal.classList.remove('on');
        const m = pendingPromo;
        pendingPromo = null;
        commitMove(m, tp);
      };
      row.appendChild(btn);
    });
    modal.classList.add('on');
  }

  function fmtClock(s) {
    const m = Math.floor(s / 60), sec = s % 60;
    return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
  }

  function updateModeUI() {
    document.getElementById('m2p').classList.toggle('on', mode === '2p');
    document.getElementById('mAi1').classList.toggle('on', mode === 'ai1');
    document.getElementById('mAi2').classList.toggle('on', mode === 'ai2');
    document.getElementById('mAi3').classList.toggle('on', mode === 'ai3');
    document.getElementById('btnAutoRot').textContent = '🧭 AUTO: ' + (autoRotate ? 'ON' : 'OFF');
  }

  function render() {
    const p1Title = CFG.p1 + ' (PUTIH)';
    const p2Title = mode === '2p'
      ? CFG.p2 + ' (HITAM)'
      : mode === 'ai1' ? 'ABDUL MD AI • MUDAH' : mode === 'ai2' ? 'ABDUL MD AI • SEDANG' : 'ABDUL MD AI • MASTER';

    const topIsBlack = !flipped;
    document.getElementById('topBadge').className = 'p-badge ' + (topIsBlack ? 'b' : 'w');
    document.getElementById('topBadge').textContent = topIsBlack ? '♚' : '♔';
    document.getElementById('topName').textContent = topIsBlack ? p2Title : p1Title;
    document.getElementById('topCap').textContent = (topIsBlack ? capB : capW).map(x => GLYPH[x]).join('');
    document.getElementById('topClock').textContent = fmtClock(topIsBlack ? timeB : timeW);
    document.getElementById('topStrip').classList.toggle('turn', !gameOver && turn === (topIsBlack ? 'b' : 'w'));

    document.getElementById('botBadge').className = 'p-badge ' + (topIsBlack ? 'w' : 'b');
    document.getElementById('botBadge').textContent = topIsBlack ? '♔' : '♚';
    document.getElementById('botName').textContent = topIsBlack ? p1Title : p2Title;
    document.getElementById('botCap').textContent = (topIsBlack ? capW : capB).map(x => GLYPH[x]).join('');
    document.getElementById('botClock').textContent = fmtClock(topIsBlack ? timeW : timeB);
    document.getElementById('botStrip').classList.toggle('turn', !gameOver && turn === (topIsBlack ? 'w' : 'b'));

    const bdEl = document.getElementById('board');
    bdEl.innerHTML = '';
    const wInChk = inCheck(board, 'w'), bInChk = inCheck(board, 'b');
    const wK = findKing(board, 'w'), bK = findKing(board, 'b');

    for (let vr = 0; vr < 8; vr++) {
      for (let vc = 0; vc < 8; vc++) {
        const r = flipped ? 7 - vr : vr;
        const c = flipped ? 7 - vc : vc;
        const sq = document.createElement('div');
        let cls = 'sq ' + ((r + c) % 2 === 0 ? 'light' : 'dark');
        if (selected && selected.r === r && selected.c === c) cls += ' sel';
        if (lastMove && ((lastMove.sr === r && lastMove.sc === c) || (lastMove.er === r && lastMove.ec === c))) cls += ' last';
        if ((wInChk && wK && wK.r === r && wK.c === c) || (bInChk && bK && bK.r === r && bK.c === c)) cls += ' chk';
        sq.className = cls;

        if (vc === 0) {
          const rl = document.createElement('span');
          rl.className = 'coord-r';
          rl.textContent = 8 - r;
          sq.appendChild(rl);
        }
        if (vr === 7) {
          const fl = document.createElement('span');
          fl.className = 'coord-f';
          fl.textContent = 'abcdefgh'[c];
          sq.appendChild(fl);
        }

        const p = board[r][c];
        if (p) {
          const sp = document.createElement('span');
          sp.className = 'pc ' + p[0];
          sp.textContent = GLYPH[p];
          sq.appendChild(sp);
        }

        const lm = legalForSel.find(m => m.er === r && m.ec === c);
        if (lm) {
          const ind = document.createElement('div');
          ind.className = (board[r][c] || lm.isEp) ? 'ring' : 'dot';
          sq.appendChild(ind);
        }

        sq.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          onSquareTap(r, c);
        });
        bdEl.appendChild(sq);
      }
    }

    const stEl = document.getElementById('stxt');
    const legalNow = allLegalMoves(board, turn, castle, ep);
    const chkNow = inCheck(board, turn);
    if (timeW <= 0 || timeB <= 0) {
      stEl.textContent = '⏰ WAKTU HABIS! ' + (timeW <= 0 ? p2Title : p1Title) + ' MENANG!';
    } else if (legalNow.length === 0) {
      if (chkNow) {
        const winner = turn === 'w' ? p2Title : p1Title;
        stEl.textContent = '🏆 SKAKMAT! ' + winner + ' MENANG!';
      } else {
        stEl.textContent = '🤝 STALEMATE (SERI)!';
      }
    } else {
      const who = turn === 'w' ? p1Title : p2Title;
      stEl.textContent = (chkNow ? '⚠️ SKAK! ' : '🎯 ') + 'Giliran ' + who;
    }

    const hEl = document.getElementById('hist');
    if (!history.length) {
      hEl.textContent = 'Riwayat: Belum ada langkah';
    } else {
      const pairs = [];
      for (let i = 0; i < history.length; i += 2) {
        pairs.push((i/2 + 1) + '. ' + history[i] + (history[i+1] ? ' ' + history[i+1] : ''));
      }
      hEl.textContent = pairs.slice(-8).join('  ');
    }
  }

  setInterval(() => {
    if (gameOver || !history.length) return;
    if (turn === 'w') {
      timeW = Math.max(0, timeW - 1);
      if (timeW === 0) gameOver = true;
    } else {
      timeB = Math.max(0, timeB - 1);
      if (timeB === 0) gameOver = true;
    }
    const topIsBlack = !flipped;
    document.getElementById('topClock').textContent = fmtClock(topIsBlack ? timeB : timeW);
    document.getElementById('botClock').textContent = fmtClock(topIsBlack ? timeW : timeB);
    if (gameOver) render();
  }, 1000);

  document.getElementById('m2p').onclick = () => { mode = '2p'; initBoard(); };
  document.getElementById('mAi1').onclick = () => { mode = 'ai1'; flipped = false; initBoard(); };
  document.getElementById('mAi2').onclick = () => { mode = 'ai2'; flipped = false; initBoard(); };
  document.getElementById('mAi3').onclick = () => { mode = 'ai3'; flipped = false; initBoard(); };

  document.getElementById('btnUndo').onclick = () => {
    if (!snapshots.length) return;
    let st = snapshots.pop();
    if (mode !== '2p' && st.turn === 'b' && snapshots.length) st = snapshots.pop();
    board = st.board; turn = st.turn; castle = st.castle; ep = st.ep;
    lastMove = st.lastMove; gameOver = st.gameOver; history = st.history;
    capW = st.capW; capB = st.capB; timeW = st.timeW; timeB = st.timeB;
    selected = null; legalForSel = [];
    render();
  };

  document.getElementById('btnFlip').onclick = () => { flipped = !flipped; render(); };
  document.getElementById('btnAutoRot').onclick = () => {
    autoRotate = !autoRotate;
    if (autoRotate && mode === '2p') flipped = (turn === 'b');
    updateModeUI();
    render();
  };
  document.getElementById('btnNew').onclick = () => initBoard();

  initBoard();
})();
</script>
</body>
</html>`;
}

async function handler(m, { sock }) {
  const p1 = (m.pushName || String(m.sender || "").split("@")[0] || "PEMAIN 1").slice(0, 18);
  const mentioned = Array.isArray(m.mentionedJid) && m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted?.sender;
  const customArg = String(m.text || "").replace(/@\d+/g, "").trim();
  const p2 = mentioned
    ? ("@" + String(mentioned).split("@")[0]).slice(0, 18)
    : customArg
      ? customArg.slice(0, 18).toUpperCase()
      : "PEMAIN 2";

  const html = buildChessRichHtml({ p1: p1.toUpperCase(), p2, startMode: "2p" });
  await sendHtmlCard(sock, m, html, "Catur Multiplayer", "♟️", { quoted: m });
}

export { pluginConfig as config, handler };
