import sharp from"sharp";function escXml(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");}
export async function renderStyledCard({title="ABDUL MD",subtitle="",badge="Abdul MD",bg1="#1a102b",bg2="#0d0818",accent="#f472b6",accent2="#a855f7",textColor="#ffffff",}){const safeTitle=escXml(String(title||"ELYSIA").slice(0,36));const safeSub=escXml(String(subtitle||"").slice(0,60));const safeBadge=escXml(String(badge||"ELYSIA").slice(0,28));const fontSize=safeTitle.length>22?42:safeTitle.length>14?54:68;const svg=`<svg width="1000" height="520" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <linearGradient id="ac" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${accent}"/>
      <stop offset="100%" stop-color="${accent2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="85%" cy="15%" r="55%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1000" height="520" rx="28" fill="url(#bg)"/>
  <rect width="1000" height="520" rx="28" fill="url(#glow)"/>
  <rect x="24" y="24" width="952" height="472" rx="22" fill="none" stroke="url(#ac)" stroke-width="3" stroke-opacity="0.65"/>
  <rect x="64" y="64" width="${Math.max(180,safeBadge.length*12+44)}" height="42" rx="21" fill="url(#ac)" fill-opacity="0.22" stroke="${accent}" stroke-width="1.5"/>
  <text x="86" y="92" font-family="DejaVu Sans, Arial, sans-serif" font-size="18" font-weight="700" fill="${accent}">${safeBadge}</text>
  <text x="500" y="275" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="${fontSize}" font-weight="900" fill="${textColor}">${safeTitle}</text>
  <rect x="340" y="305" width="320" height="5" rx="3" fill="url(#ac)"/>
  ${safeSub?`<text x="500" y="358" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="24" fill="#d8d4e8">${safeSub}</text>`:""}
  <text x="936" y="468" text-anchor="end" font-family="DejaVu Sans, Arial, sans-serif" font-size="16" fill="#9ca3af">Abdul MD v3</text>
</svg>`;return await sharp(Buffer.from(svg)).png().toBuffer();}