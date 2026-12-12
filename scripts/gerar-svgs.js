// Gera assets/header.svg (chuva Matrix + nome com glitch) e assets/terminal.svg (sessão digitando em loop).
// Rodar: node gerar-svgs.js
const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, '..', 'assets');
fs.mkdirSync(out, { recursive: true });

let seed = 46;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONT = "'JetBrains Mono','Fira Code',Consolas,'Courier New',monospace";

// ---------- header ----------
const W = 1200, H = 320;
const chars = 'アイウエオカキクケコサシスセソタチツテト0123456789ABCDEF<>/{}$#';
let cols = '';
for (let x = 10; x < W; x += 24) {
  const n = 14 + Math.floor(rnd() * 10);
  let t = '';
  for (let i = 0; i < n; i++) {
    const op = (0.15 + 0.85 * (i / n)).toFixed(2);
    const fill = i === n - 1 ? '#d9ffe9' : '#00ff9c';
    t += `<tspan x="${x}" dy="20" fill="${fill}" fill-opacity="${op}">${esc(chars[Math.floor(rnd() * chars.length)])}</tspan>`;
  }
  const dur = (3 + rnd() * 5).toFixed(2), delay = (-rnd() * 8).toFixed(2);
  cols += `<text class="rain" style="animation-duration:${dur}s;animation-delay:${delay}s">${t}</text>`;
}

const header = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<style>
  text{font-family:${FONT}}
  .rain{font-size:16px;animation:fall linear infinite}
  @keyframes fall{from{transform:translateY(-480px)}to{transform:translateY(${H + 40}px)}}
  .name{font-size:76px;font-weight:800;letter-spacing:6px}
  .r{fill:#ff2a6d;animation:gr 2.6s steps(1) infinite}
  .c{fill:#00f7ff;animation:gc 2.6s steps(1) infinite}
  @keyframes gr{0%,86%,100%{transform:translate(0,0)}88%{transform:translate(-7px,2px)}91%{transform:translate(5px,-3px)}94%{transform:translate(-3px,0)}}
  @keyframes gc{0%,86%,100%{transform:translate(0,0)}88%{transform:translate(7px,-2px)}91%{transform:translate(-5px,3px)}94%{transform:translate(3px,1px)}}
  .main{fill:#eafff5;animation:flick 2.6s steps(1) infinite}
  @keyframes flick{0%,87%,100%{opacity:1}89%{opacity:.4}92%{opacity:.85}}
  .sub{font-size:20px;fill:#00ff9c}
  .cur{animation:blink 1s steps(1) infinite}
  @keyframes blink{50%{opacity:0}}
  .bar{animation:scan 4s linear infinite}
  @keyframes scan{from{transform:translateY(-40px)}to{transform:translateY(${H}px)}}
  .tag{font-size:13px;fill:#5f7f70;letter-spacing:2px}
</style>
<defs>
  <radialGradient id="v" cx="50%" cy="50%" r="60%">
    <stop offset="0" stop-color="#05070d" stop-opacity=".92"/>
    <stop offset=".55" stop-color="#05070d" stop-opacity=".6"/>
    <stop offset="1" stop-color="#05070d" stop-opacity=".2"/>
  </radialGradient>
  <pattern id="sl" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000" fill-opacity=".35"/></pattern>
  <linearGradient id="sb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00ff9c" stop-opacity="0"/><stop offset="1" stop-color="#00ff9c" stop-opacity=".18"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="#05070d"/>
<g>${cols}</g>
<rect width="${W}" height="${H}" fill="url(#v)"/>
<text class="tag" x="40" y="40">[ SYS://PROFILE.INIT ]</text>
<text class="tag" x="${W - 40}" y="40" text-anchor="end">SECURE_CHANNEL: ENCRYPTED</text>
<g text-anchor="middle">
  <text class="name r" x="${W / 2}" y="168">PEDRO DALTOÉ</text>
  <text class="name c" x="${W / 2}" y="168">PEDRO DALTOÉ</text>
  <text class="name main" x="${W / 2}" y="168">PEDRO DALTOÉ</text>
  <text class="sub" x="${W / 2}" y="218">&gt; creative_software_architect --mode=secure<tspan class="cur">█</tspan></text>
</g>
<text class="tag" x="40" y="${H - 28}">MOBILE // WEB // SECURITY // FINTECH</text>
<text class="tag" x="${W - 40}" y="${H - 28}" text-anchor="end">STATUS: ONLINE ●</text>
<rect class="bar" width="${W}" height="40" fill="url(#sb)"/>
<rect width="${W}" height="${H}" fill="url(#sl)"/>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="#00ff9c" stroke-opacity=".35" rx="10"/>
</svg>`;
fs.writeFileSync(path.join(out, 'header.svg'), header);

// ---------- terminal ----------
// [tipo, texto, cor]  tipo: c = comando digitado, o = saída
const L = [
  ['c', 'whoami'],
  ['o', 'pedro_daltoe  // creative software architect', '#eafff5'],
  ['c', 'cat /etc/stack'],
  ['o', '[mobile] react-native · expo', '#9ad1ff'],
  ['o', '[web]    react · next.js · typescript', '#9ad1ff'],
  ['o', '[cloud]  aws · docker · github-actions', '#9ad1ff'],
  ['o', '[sec]    cisco cyberops · owasp', '#9ad1ff'],
  ['c', 'nmap -sV pedro.dev'],
  ['o', 'PORT      STATE  SERVICE', '#5f7f70'],
  ['o', '443/tcp   open   secure-systems', '#eafff5'],
  ['o', '3000/tcp  open   web-apps', '#eafff5'],
  ['o', '8081/tcp  open   mobile-apps', '#eafff5'],
  ['c', 'sudo access --level=root'],
  ['o', '[✓] ACCESS GRANTED', '#00ff9c'],
];
const TW = 620, LH = 22, top = 62, TOTAL = 12;
let t = 0.4, css = '', body = '';
L.forEach(([k, txt, color], i) => {
  const y = top + i * LH;
  const typeDur = k === 'c' ? Math.max(0.4, txt.length * 0.06) : 0.05;
  const a = (t / TOTAL) * 100, b = ((t + typeDur) / TOTAL) * 100;
  const w = (k === 'c' ? 2 + txt.length : txt.length) * 8.7 + 30;
  css += `@keyframes t${i}{0%,${a.toFixed(2)}%{width:0}${b.toFixed(2)}%,96%{width:${w.toFixed(0)}px}100%{width:0}}\n`;
  css += `#k${i}{animation:t${i} ${TOTAL}s steps(${k === 'c' ? txt.length : 1}) infinite}\n`;
  body += `<clipPath id="p${i}"><rect id="k${i}" x="20" y="${y - 16}" width="0" height="${LH}"/></clipPath>`;
  body += k === 'c'
    ? `<text x="24" y="${y}" clip-path="url(#p${i})"><tspan fill="#00ff9c">$ </tspan><tspan fill="#eafff5">${esc(txt)}</tspan></text>`
    : `<text x="24" y="${y}" fill="${color}" clip-path="url(#p${i})">${esc(txt)}</text>`;
  t += typeDur + (k === 'c' ? 0.35 : 0.12);
});
const cy = top + L.length * LH;
const cA = (t / TOTAL) * 100;
css += `@keyframes cv{0%,${cA.toFixed(2)}%{opacity:0}${(cA + 0.1).toFixed(2)}%,96%{opacity:1}100%{opacity:0}}`;
const TH = cy + 30;

const terminal = `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}" viewBox="0 0 ${TW} ${TH}">
<style>
  text{font-family:${FONT};font-size:14px;white-space:pre}
  ${css}
  .last{animation:cv ${TOTAL}s linear infinite}
  .cur{animation:blink 1s steps(1) infinite}
  @keyframes blink{50%{opacity:0}}
</style>
<defs><pattern id="sl" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="1" fill="#000" fill-opacity=".25"/></pattern></defs>
<rect width="${TW}" height="${TH}" rx="10" fill="#070b10" stroke="#00ff9c" stroke-opacity=".35"/>
<rect width="${TW}" height="32" rx="10" fill="#0d141c"/><rect y="22" width="${TW}" height="10" fill="#0d141c"/>
<circle cx="20" cy="16" r="6" fill="#ff5f57"/><circle cx="40" cy="16" r="6" fill="#febc2e"/><circle cx="60" cy="16" r="6" fill="#28c840"/>
<text x="${TW / 2}" y="21" text-anchor="middle" fill="#5f7f70" font-size="12">pedro@daltoe: ~ — zsh</text>
${body}
<g class="last"><text x="24" y="${cy}"><tspan fill="#00ff9c">$ </tspan><tspan class="cur" fill="#00ff9c">█</tspan></text></g>
<rect width="${TW}" height="${TH}" rx="10" fill="url(#sl)"/>
</svg>`;
fs.writeFileSync(path.join(out, 'terminal.svg'), terminal);
console.log('ok', TOTAL, 's de ciclo; terminal termina em', t.toFixed(1), 's');
