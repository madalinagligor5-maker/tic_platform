'use strict';
/* ====================================================================
   Ilustrațiile jocului „Misiunea de Crăciun” (SVG, desenate în cod):
   hartă cu relief, case diferite pe stații, brazi, om de zăpadă, iaz înghețat,
   sania cu Rudolf, cer cu aurore și lună, crengi de brad, cadou.
   Fără stiluri inline: animațiile sunt în joc.css, poziționarea mascotei în joc.js.
   ==================================================================== */
const ART = (() => {
  function shade(h, p) {
    const n = parseInt(h.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = p < 0 ? 0 : 255, q = Math.abs(p) / 100;
    r = Math.round((t - r) * q + r); g = Math.round((t - g) * q + g); b = Math.round((t - b) * q + b);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  // pereți / acoperiș pentru fiecare stație
  const PAL = [
    { w: '#d4414b', r: '#2e7d52' },   // 1 atelierul elfilor
    { w: '#9366d0', r: '#40286f' },   // 2 biblioteca
    { w: '#37b5b8', r: '#1f6d86' },   // 3 laboratorul
    { w: '#f0a640', r: '#93401f' },   // 4 camera ghicitorilor
    { w: '#47a769', r: '#7b3d1f' },   // 5 depozitul
    { w: '#d9485c', r: '#5e1a28' }    // 6 bradul magic
  ];

  /* ---------- definiții globale (gradiente, filtre) ---------- */
  function defs() {
    let d = `
    <linearGradient id="gCer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d6f0"/><stop offset=".6" stop-color="#e9eef6"/><stop offset="1" stop-color="#fff4dd"/></linearGradient>
    <linearGradient id="gTeren" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfdff"/><stop offset=".5" stop-color="#f4f8fc"/><stop offset="1" stop-color="#e4eef7"/></linearGradient>
    <linearGradient id="gDeal1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6e5f4"/><stop offset="1" stop-color="#eef4fa"/></linearGradient>
    <linearGradient id="gDeal2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3edf7"/></linearGradient>
    <linearGradient id="gZapada" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfdff0"/></linearGradient>
    <linearGradient id="gLemn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9b5f35"/><stop offset=".5" stop-color="#7a4424"/><stop offset="1" stop-color="#5a3018"/></linearGradient>
    <linearGradient id="gGheata" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f7ff"/><stop offset=".5" stop-color="#a9d9f0"/><stop offset="1" stop-color="#7fbfe0"/></linearGradient>
    <linearGradient id="gBrad1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3fae6a"/><stop offset=".55" stop-color="#2a8650"/><stop offset="1" stop-color="#17583a"/></linearGradient>
    <linearGradient id="gSticla" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8f6f6" stop-opacity=".95"/><stop offset="1" stop-color="#6fc8d0" stop-opacity=".75"/></linearGradient>
    <linearGradient id="gAur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#f0c030"/><stop offset="1" stop-color="#b8860b"/></linearGradient>
    <linearGradient id="gRosu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a66"/><stop offset="1" stop-color="#b01826"/></linearGradient>
    <linearGradient id="gAurora1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5ef0b8" stop-opacity="0"/><stop offset=".5" stop-color="#5ef0b8" stop-opacity=".85"/><stop offset="1" stop-color="#7a9cff" stop-opacity="0"/></linearGradient>
    <linearGradient id="gAurora2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c58bff" stop-opacity="0"/><stop offset=".5" stop-color="#7affd6" stop-opacity=".7"/><stop offset="1" stop-color="#5ec8ff" stop-opacity="0"/></linearGradient>
    <linearGradient id="gNoapte" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1f4d"/><stop offset=".55" stop-color="#3a3a8f"/><stop offset="1" stop-color="#b3639c"/></linearGradient>
    <radialGradient id="gFereastra" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffd45e"/><stop offset="1" stop-color="#f29a1d"/></radialGradient>
    <radialGradient id="gHalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe08a" stop-opacity=".95"/><stop offset=".6" stop-color="#ffc94a" stop-opacity=".35"/><stop offset="1" stop-color="#ffc94a" stop-opacity="0"/></radialGradient>
    <radialGradient id="gLuna" cx=".38" cy=".35" r=".8"><stop offset="0" stop-color="#fffef0"/><stop offset="1" stop-color="#f4e6a8"/></radialGradient>
    <radialGradient id="gBila" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".25" stop-color="#ff8f9a"/><stop offset="1" stop-color="#a5101f"/></radialGradient>
    <radialGradient id="gBilaAur" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ffe58a"/><stop offset="1" stop-color="#b8860b"/></radialGradient>
    <radialGradient id="gMinge" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d6e4f2"/></radialGradient>
    <radialGradient id="gSpot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <filter id="fMoale" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="fMoale6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="fUmbra" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#2a3a55" flood-opacity=".32"/></filter>
    <pattern id="dungi" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="14" fill="#d42a38"/><rect x="7" width="7" height="14" fill="#fff"/></pattern>`;
    PAL.forEach((p, i) => {
      const k = i + 1;
      d += `<linearGradient id="gw${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(p.w, 22)}"/><stop offset=".6" stop-color="${p.w}"/><stop offset="1" stop-color="${shade(p.w, -28)}"/></linearGradient>
      <linearGradient id="gr${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${shade(p.r, 28)}"/><stop offset=".55" stop-color="${p.r}"/><stop offset="1" stop-color="${shade(p.r, -38)}"/></linearGradient>`;
    });
    return d;
  }

  /* ---------- elemente de decor ---------- */
  function sclipire(x, y, s, d) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><path class="sclip" data-d="${d}" d="M0-7 L2-2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2-2Z" fill="#ffd34d" stroke="#fff" stroke-width=".8"/></g>`;
  }
  function bradBogat(x, y, s) {
    // brad în straturi, cu zăpadă pe crengi, globuri și un trunchi
    const tier = (w, h, yy) => `<path d="M0 ${yy - h} L${w} ${yy} Q0 ${yy + 7} ${-w} ${yy}Z" fill="url(#gBrad1)" stroke="#124a2f" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M${-w * .62} ${yy - h * .38} Q${-w * .3} ${yy - h * .05} 0 ${yy - h * .26} Q${w * .3} ${yy - h * .05} ${w * .62} ${yy - h * .38} L${w * .78} ${yy - h * .12} Q${w * .3} ${yy + 3} 0 ${yy - h * .05} Q${-w * .3} ${yy + 3} ${-w * .78} ${yy - h * .12}Z" fill="#fff" opacity=".92"/>`;
    return `<g class="brad-m" transform="translate(${x} ${y}) scale(${s})" aria-hidden="true">
      <ellipse cx="0" cy="34" rx="34" ry="7" fill="#cddff0" opacity=".8"/>
      <rect x="-5" y="22" width="10" height="14" rx="2" fill="url(#gLemn)"/>
      ${tier(36, 34, 30)}${tier(29, 30, 6)}${tier(22, 28, -16)}
      <circle cx="-14" cy="22" r="3" fill="url(#gBila)"/><circle cx="10" cy="14" r="3" fill="url(#gBilaAur)"/><circle cx="-6" cy="-4" r="2.6" fill="url(#gBila)"/><circle cx="8" cy="-18" r="2.4" fill="url(#gBilaAur)"/>
      <path d="M0-48 L3-40 L11-40 L5-35 L7-27 L0-32 L-7-27 L-5-35 L-11-40 L-3-40Z" fill="url(#gAur)" stroke="#b8860b" stroke-width="1"/></g>`;
  }
  function omZapada(x, y) {
    return `<g class="om" transform="translate(${x} ${y})" aria-hidden="true">
      <ellipse cx="0" cy="40" rx="30" ry="6" fill="#cddff0" opacity=".9"/>
      <circle cx="0" cy="26" r="20" fill="url(#gMinge)" stroke="#b9cfe4" stroke-width="1.4"/>
      <circle cx="0" cy="2" r="14.5" fill="url(#gMinge)" stroke="#b9cfe4" stroke-width="1.4"/>
      <g class="cap"><circle cx="0" cy="-20" r="11" fill="url(#gMinge)" stroke="#b9cfe4" stroke-width="1.4"/>
      <path d="M-11-27 Q0-44 11-27Z" fill="#3a2a2a"/><rect x="-14" y="-29" width="28" height="4" rx="2" fill="#2a1d1d"/><rect x="-11" y="-30" width="22" height="3" fill="#c0222f"/>
      <circle cx="-4" cy="-22" r="1.6" fill="#222"/><circle cx="4" cy="-22" r="1.6" fill="#222"/><path d="M0-19 L11-16 L0-14Z" fill="#f08a2a"/>
      <path d="M-5-11 Q0-8 5-11" fill="none" stroke="#333" stroke-width="1.3" stroke-linecap="round"/></g>
      <path d="M-11-8 Q0-3 11-8 L13 0 Q0 5 -13 0Z" fill="url(#gRosu)"/><path d="M8 0 L12 12 L6 12Z" fill="#b01826"/>
      <circle cx="0" cy="8" r="2" fill="#222"/><circle cx="0" cy="17" r="2" fill="#222"/><circle cx="0" cy="26" r="2" fill="#222"/>
      <path class="brat" d="M-13 2 L-34-10 M-30-8 L-34-16 M-30-8 L-38-6" fill="none" stroke="#6b4423" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M13 2 L32 8 M29 6 L33 14" fill="none" stroke="#6b4423" stroke-width="2.6" stroke-linecap="round"/></g>`;
  }
  function iaz(x, y) {
    return `<g aria-hidden="true" transform="translate(${x} ${y})">
      <ellipse cx="0" cy="4" rx="58" ry="26" fill="#cddff0"/>
      <ellipse cx="0" cy="0" rx="52" ry="22" fill="url(#gGheata)" stroke="#fff" stroke-width="4"/>
      <path d="M-34-4 Q-10-14 12-8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/><path d="M-20 6 Q0 12 24 4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
      <g transform="translate(26 -6)"><path class="sclip" data-d="0.4" d="M0-6 L1.6-1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6-1.6Z" fill="#fff"/></g>
      <path d="M-52 8 q-6-16 -3-26 M-47 10 q-4-12 3-20" fill="none" stroke="#7d6a45" stroke-width="2" stroke-linecap="round"/><ellipse cx="-55" cy="-19" rx="2.6" ry="6" fill="#8a5a2b" transform="rotate(-12 -55 -19)"/></g>`;
  }
  function felinar(x, y) {
    return `<g aria-hidden="true" transform="translate(${x} ${y})"><circle class="lum-f" cx="0" cy="-30" r="24" fill="url(#gHalo)"/><rect x="-2" y="-24" width="4" height="46" rx="2" fill="#3a2a22"/>
      <path d="M-7-34 L7-34 L5-22 L-5-22Z" fill="#2a2018"/><path d="M-5-33 L5-33 L4-24 L-4-24Z" fill="url(#gFereastra)"/><path d="M-8-34 L0-42 L8-34Z" fill="#2a2018"/><path d="M-9-34 Q0-31 9-34 L8-37 Q0-40 -8-37Z" fill="#fff"/></g>`;
  }
  function pinCuprinsDepartat(x, y, s) {
    return `<path d="M${x} ${y - 22 * s} L${x + 12 * s} ${y} H${x - 12 * s}Z" fill="#a9c2d9"/><path d="M${x} ${y - 14 * s} L${x + 15 * s} ${y + 8 * s} H${x - 15 * s}Z" fill="#9db8d0"/>`;
  }

  /* ---------- scena de fundal ---------- */
  function scena() {
    let s = '';
    // cer + aurore la orizont
    s += `<rect x="-30" y="-30" width="460" height="230" fill="url(#gCer)"/>`;
    s += `<g class="aur" aria-hidden="true"><path class="aurora a1" d="M-20 70 C60 10 140 90 220 40 S360 20 430 60 L430 110 C350 80 260 120 180 90 S40 130 -20 100Z" fill="url(#gAurora1)" filter="url(#fMoale6)" opacity=".55"/>
      <path class="aurora a2" d="M-20 100 C70 60 150 120 240 80 S370 70 430 100 L430 130 C340 110 250 150 160 120 S40 150 -20 130Z" fill="url(#gAurora2)" filter="url(#fMoale6)" opacity=".45"/></g>`;
    // brazi îndepărtați
    let far = '';
    for (let i = 0; i < 22; i++) far += pinCuprinsDepartat(-10 + i * 20 + (i % 3) * 3, 152 + (i % 2) * 5, .7 + (i % 4) * .12);
    s += `<g aria-hidden="true">${far}</g>`;
    // dealuri
    s += `<path d="M-30 160 Q40 118 120 146 T250 138 T430 150 L430 230 L-30 230Z" fill="url(#gDeal1)"/>`;
    s += `<path d="M-30 190 Q60 150 150 178 T300 168 T430 184 L430 260 L-30 260Z" fill="url(#gDeal2)"/>`;
    s += `<path d="M-30 190 Q60 150 150 178 T300 168 T430 184" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>`;
    // terenul
    s += `<rect x="-30" y="200" width="460" height="830" fill="url(#gTeren)"/>`;
    // valuri de zăpadă (relief)
    const drifturi = [[40,300,120,16],[350,380,110,14],[60,610,130,14],[340,760,120,16],[70,880,120,14],[300,970,160,18],[120,980,140,16],[330,215,100,12],[40,470,100,12]];
    s += `<g aria-hidden="true">${drifturi.map(([x,y,rx,ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#dfeaf5" opacity=".75"/><ellipse cx="${x}" cy="${y - ry * .35}" rx="${rx * .85}" ry="${ry * .55}" fill="#fff" opacity=".9"/>`).join('')}</g>`;
    // luminițe plutitoare (bokeh)
    s += `<g aria-hidden="true">${[[70,250,9],[340,300,7],[30,720,8],[370,560,10],[210,860,7],[160,420,6],[260,130,8],[35,950,9]].map(([x,y,r],i) => `<circle class="bokeh b${i % 3}" cx="${x}" cy="${y}" r="${r}" fill="url(#gHalo)"/>`).join('')}</g>`;
    // copaci, om de zăpadă, iaz, felinare
    s += bradBogat(40, 90, .8) + bradBogat(150, 104, .6) + bradBogat(370, 150, .85);
    s += bradBogat(372, 230, .85) + bradBogat(40, 330, .95) + bradBogat(86, 392, .7);
    s += bradBogat(350, 470, 1) + bradBogat(385, 526, .72) + bradBogat(38, 560, 1) + bradBogat(84, 612, .72);
    s += bradBogat(372, 640, .9) + bradBogat(40, 745, .9) + bradBogat(352, 910, .95) + bradBogat(380, 950, .7);
    s += iaz(332, 725);
    s += omZapada(52, 838);
    s += felinar(185, 905) + felinar(215, 275) + felinar(188, 620);
    // scânteieri
    const pts = [[30,60],[360,40],[200,150],[40,300],[370,380],[210,420],[30,560],[380,700],[220,760],[40,860],[360,940],[160,980],[250,260],[60,150],[350,200],[180,610],[350,620],[200,900],[120,330],[300,430]];
    s += `<g aria-hidden="true">${pts.map(([x, y], k) => sclipire(x, y, .8 + (k % 3) * .3, (k * .37 % 2.6).toFixed(2))).join('')}</g>`;
    return s;
  }

  /* ---------- părți comune ale caselor ---------- */
  function becuri(puncte) {
    return puncte.map(([x, y], i) => `<circle class="bec c${i % 4}" cx="${x}" cy="${y}" r="2.8"/>`).join('');
  }
  function lantaCap(p, q, n) { // n puncte între p și q (inclusiv)
    const r = [];
    for (let i = 0; i <= n; i++) r.push([p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n]);
    return r;
  }
  function franghieMarginala(p, q) { return `<path d="M${p[0]} ${p[1]} L${q[0]} ${q[1]}" stroke="#3a2a22" stroke-width="1.1" opacity=".55" fill="none"/>`; }
  function tigle(k, hw, top, base) { // rânduri de țigle clipate pe triunghiul acoperișului
    let r = '';
    for (let y = top + 8; y < base; y += 9) {
      let d = `M${-hw} ${y}`;
      for (let x = -hw; x < hw; x += 10) d += ` q5 7 10 0`;
      r += `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="1.3"/>`;
    }
    return `<g clip-path="url(#cp${k})">${r}</g>`;
  }
  function zapadaAcoperis(hw, top, base, cx) { // căciulă de zăpadă + țurțuri
    const sl = hw * .62, sh = (base - top) * .55;
    const x0 = cx - sl, x1 = cx + sl, yb = top + sh;
    let ice = '';
    for (let i = 0; i < 6; i++) {
      const t = (i + .5) / 6, x = x0 + (x1 - x0) * t, y = yb - 1 + Math.abs(Math.sin(i * 1.7)) * 3;
      ice += `<path d="M${x - 2.4} ${y} L${x + 2.4} ${y} L${x} ${y + 7 + (i % 3) * 3}Z" fill="#eaf6ff" stroke="#a9cbe6" stroke-width=".7"/>`;
    }
    return `<path d="M${x0} ${yb} L${cx} ${top - 2} L${x1} ${yb} Q${x1 - 9} ${yb + 7} ${x1 - 17} ${yb + 1} Q${x1 - 25} ${yb + 8} ${x1 - 34} ${yb + 1} Q${cx + 4} ${yb + 7} ${cx - 8} ${yb + 1} Q${x0 + 25} ${yb + 8} ${x0 + 17} ${yb + 1} Q${x0 + 9} ${yb + 7} ${x0} ${yb}Z" fill="url(#gZapada)" stroke="#b6cfe6" stroke-width="1.2" stroke-linejoin="round"/>${ice}`;
  }
  function horn(x, top, h) { // horn cu cărămizi + zăpadă + fum
    return `<g><rect x="${x}" y="${top}" width="16" height="${h}" fill="#a65a3a" stroke="#4a2a12" stroke-width="2"/>
      <path d="M${x} ${top + 8} H${x + 16} M${x} ${top + 16} H${x + 16} M${x + 8} ${top} V${top + 8} M${x + 4} ${top + 8} V${top + 16}" stroke="#4a2a12" stroke-opacity=".4" stroke-width="1"/>
      <path d="M${x - 2} ${top} Q${x + 4} ${top - 8} ${x + 8} ${top - 5} Q${x + 14} ${top - 9} ${x + 18} ${top}Z" fill="url(#gZapada)" stroke="#b6cfe6" stroke-width="1"/>
      <g class="fum"><circle class="f0" cx="${x + 8}" cy="${top - 10}" r="5"/><circle class="f1" cx="${x + 8}" cy="${top - 10}" r="5"/><circle class="f2" cx="${x + 8}" cy="${top - 10}" r="5"/></g></g>`;
  }
  function usa(x, y, w, h, arc) {
    const r = w / 2;
    return `<g><path d="M${x} ${y + h} V${y + r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h}Z" fill="url(#gLemn)" stroke="#3a2210" stroke-width="2.4"/>
      <path d="M${x + w / 2} ${y} V${y + h} M${x + w * .25} ${y + r * .5} V${y + h} M${x + w * .75} ${y + r * .5} V${y + h}" stroke="#2a1608" stroke-opacity=".45" stroke-width="1.2"/>
      <circle cx="${x + w - 5}" cy="${y + h * .6}" r="2.4" fill="url(#gAur)" stroke="#8a5d00" stroke-width=".8"/>
      <path d="M${x - 3} ${y + h + 1} h${w + 6} v3 h-${w + 6}Z" fill="#fff" stroke="#b6cfe6" stroke-width=".8"/></g>`;
  }
  function cununa(cx, cy) {
    let n = '';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; n += `<ellipse cx="${(cx + Math.cos(a) * 7.2).toFixed(1)}" cy="${(cy + Math.sin(a) * 7.2).toFixed(1)}" rx="3.2" ry="1.8" fill="${i % 2 ? '#2a8650' : '#1d6e40'}" transform="rotate(${i * 30 + 90} ${(cx + Math.cos(a) * 7.2).toFixed(1)} ${(cy + Math.sin(a) * 7.2).toFixed(1)})"/>`; }
    return `<g>${n}<circle cx="${cx - 4}" cy="${cy + 3}" r="1.7" fill="#d42a38"/><circle cx="${cx + 5}" cy="${cy + 4}" r="1.7" fill="#d42a38"/>
      <path d="M${cx} ${cy + 8} l-6 5 l4 0 l-1 4 l4-5 l4 5 l-1-4 l4 0Z" fill="url(#gRosu)" stroke="#7a0f19" stroke-width=".7"/><circle cx="${cx}" cy="${cy + 8}" r="2.4" fill="#e02838" stroke="#7a0f19" stroke-width=".7"/></g>`;
  }
  function fereastra(x, y, w, h, opt = {}) {
    const col = opt.obloane || '#2a6a4a';
    return `<g>
      <rect x="${x - 6}" y="${y}" width="6" height="${h}" rx="1" fill="${col}" stroke="#1a2a20" stroke-width="1.2"/><rect x="${x + w}" y="${y}" width="6" height="${h}" rx="1" fill="${col}" stroke="#1a2a20" stroke-width="1.2"/>
      <rect x="${x - 1.5}" y="${y - 1.5}" width="${w + 3}" height="${h + 3}" rx="2" fill="#fff" stroke="#4a2a12" stroke-width="2"/>
      <rect class="fer" x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/>
      <path d="M${x} ${y} L${x + w * .5} ${y + h * .38} L${x + w} ${y} V${y + 3} L${x + w * .5} ${y + h * .45} L${x} ${y + 3}Z" fill="#c0222f" opacity=".92" class="perdea"/>
      <path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke="#4a2a12" stroke-width="1.6"/>
      <rect x="${x - 4}" y="${y + h + 1}" width="${w + 8}" height="6" rx="1.5" fill="#7a4a28" stroke="#3a2210" stroke-width="1"/>
      <path d="M${x - 2} ${y + h + 1} q3-5 6-1 q3-5 6-1 q3-5 6-1 q3-5 6 0" fill="#2a8650" stroke="#124a2f" stroke-width=".7"/>
      <circle cx="${x + 3}" cy="${y + h}" r="1.6" fill="#d42a38"/><circle cx="${x + w * .55}" cy="${y + h - 1}" r="1.6" fill="#f0c030"/>
      <path d="M${x - 5} ${y - 2} Q${x + w / 2} ${y - 9} ${x + w + 5} ${y - 2} L${x + w + 5} ${y - .5} Q${x + w / 2} ${y - 6} ${x - 5} ${y - .5}Z" fill="url(#gZapada)" stroke="#b6cfe6" stroke-width=".8"/></g>`;
  }
  function perete(x, y, w, h, k, dungi) {
    let l = '';
    for (let yy = y + 10; yy < y + h; yy += 10) l += `M${x} ${yy} H${x + w} `;
    return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#gw${k})" stroke="#4a2a12" stroke-width="2.6"/>
      <path d="${l}" stroke="#000" stroke-opacity=".12" stroke-width="1"/>
      <rect x="${x}" y="${y + h - 9}" width="${w}" height="9" rx="2" fill="#6a6f7a" opacity=".55"/>${dungi || ''}</g>`;
  }
  function insigna(k) {
    return `<g class="ins"><circle cx="-52" cy="-40" r="17" fill="url(#gBilaAur)" stroke="#7a5200" stroke-width="3" filter="url(#fUmbra)"/>
      <circle cx="-52" cy="-40" r="12.5" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4"/>
      <text x="-52" y="-39" text-anchor="middle" dominant-baseline="central" font-size="19" font-weight="900" fill="#5a2a00" font-family="Georgia,serif">${k}</text></g>`;
  }
  function accesorii(k, tip) {
    // adaosuri specifice fiecărei stații
    if (tip === 1) return `<g><g class="rot"><path d="M0-4 l4 0 l1.5-6 l5 2 l-1.5 5.5 l5 3 l3.5-4.5 l3.5 3.5 l-4 4.5 l3.5 5 l5-1.5 l1.5 5 l-5.5 1.5 l.5 5.5 l5 1 l-1 5 l-5.5-.5 l-2 5.5 l4.5 3 l-3 4 l-5-2.5 l-4 4 l2.5 5 l-5 2.5 l-3-4.5 l-5.5 1 l-.5 5.5 l-5 0 l-.5-5.5 l-5.5-1 l-3 4.5 l-5-2.5 l2.5-5 l-4-4 l-5 2.5 l-3-4 l4.5-3 l-2-5.5 l-5.5.5 l-1-5 l5-1 l.5-5.5 l-5.5-1.5 l1.5-5 l5 1.5 l3.5-5 l-4-4.5 l3.5-3.5 l3.5 4.5 l5-3 l-1.5-5.5 l5-2 l1.5 6Z" transform="translate(30 -40) scale(.28)" fill="url(#gAur)" stroke="#7a5200" stroke-width="3"/></g>
      <g transform="translate(-30 22)"><path d="M0-14 q8 8 8 18 q0 8-8 8 q-8 0-8-8 q0-10 8-18Z" fill="#8a5a2b" stroke="#4a2a12" stroke-width="1.6"/><path d="M-5-12 q5-4 10 0" fill="none" stroke="#f0c030" stroke-width="3" stroke-linecap="round"/><text x="0" y="6" text-anchor="middle" font-size="9">🎁</text></g></g>`;
    if (tip === 2) return `<g class="bufnita"><ellipse cx="-30" cy="-60" rx="8" ry="9" fill="#a78560" stroke="#4a3220" stroke-width="1.6"/><path d="M-37-67 L-35-72 L-31-68 M-23-67 L-25-72 L-29-68" fill="#a78560" stroke="#4a3220" stroke-width="1.4"/>
      <circle cx="-33" cy="-62" r="3.2" fill="#fff"/><circle cx="-27" cy="-62" r="3.2" fill="#fff"/><circle class="ochi" cx="-33" cy="-62" r="1.6" fill="#222"/><circle class="ochi" cx="-27" cy="-62" r="1.6" fill="#222"/><path d="M-31-59 L-29-59 L-30-56Z" fill="#f0a020"/></g>`;
    if (tip === 3) return `<g><circle class="rot-lent" cx="-46" cy="-12" r="0" fill="none"/><g transform="translate(34 -48)"><g class="rot-lent"><path d="M0-9 V9 M-8-4.5 L8 4.5 M-8 4.5 L8-4.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M0-9 L-2-12 M0-9 L2-12 M0 9 L-2 12 M0 9 L2 12" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle r="2" fill="#fff"/></g></g>
      <g transform="translate(-34 20)"><path d="M-5-10 H5 V-2 L10 8 Q10 12 5 12 H-5 Q-10 12 -10 8 L-5-2Z" fill="#c8f2f4" stroke="#1f6d86" stroke-width="1.6"/><path d="M-8 5 H8 L10 8 Q10 12 5 12 H-5 Q-10 12 -10 8Z" fill="#37b5b8"/><circle class="bula b0" cx="-2" cy="2" r="1.8" fill="#fff"/><circle class="bula b1" cx="3" cy="4" r="1.4" fill="#fff"/></g></g>`;
    if (tip === 4) return `<g><path d="M-30-68 L-27-60 L-19-60 L-25-55 L-23-47 L-30-52 L-37-47 L-35-55 L-41-60 L-33-60Z" transform="translate(30 -4)" fill="url(#gAur)" stroke="#8a5d00" stroke-width="1.2" class="stea-c"/>
      <g transform="translate(-27 16)"><circle r="9" fill="url(#gHalo)" class="lum-f"/><circle r="6.2" fill="#d9c6ff" stroke="#6a3fb0" stroke-width="1.4"/><circle cx="-2" cy="-2" r="2" fill="#fff" opacity=".8"/><path d="M-6 8 Q0 11 6 8 L7 11 H-7Z" fill="#6a3fb0"/></g>
      <text x="44" y="-3" text-anchor="middle" font-size="17" font-weight="900" fill="#fff" stroke="#6a3fb0" stroke-width=".8" font-family="Georgia,serif">?</text></g>`;
    if (tip === 5) return `<g><g transform="translate(-38 26)"><rect x="-9" y="-9" width="18" height="18" rx="2" fill="#d42a38" stroke="#7a0f19" stroke-width="1.4"/><path d="M0-9 V9 M-9 0 H9" stroke="#f0c030" stroke-width="3"/></g>
      <g transform="translate(-26 31)"><rect x="-7" y="-7" width="14" height="14" rx="2" fill="#7a4cb3" stroke="#3d2566" stroke-width="1.4"/><path d="M0-7 V7 M-7 0 H7" stroke="#ffe58a" stroke-width="2.4"/></g>
      <g transform="translate(-40 11)"><rect x="-7" y="-7" width="14" height="14" rx="2" fill="#17a2a2" stroke="#0f5f5f" stroke-width="1.4"/><path d="M0-7 V7 M-7 0 H7" stroke="#fff" stroke-width="2.4"/></g></g>`;
    return `<g><circle cx="-6" cy="-58" r="0"/><g class="stea-c"><path d="M0-82 L4-72 L14-72 L6-66 L9-56 L0-62 L-9-56 L-6-66 L-14-72 L-4-72Z" fill="url(#gAur)" stroke="#8a5d00" stroke-width="1.2"/></g></g>`;
  }

  /* ---------- casele (siluete diferite) ---------- */
  function casa(k) {
    const p = PAL[k - 1];
    let g = `<clipPath id="cp${k}">`;
    if (k === 2) g += `<path d="M-52-4 L-12-58 L28-4Z"/>`;
    else if (k === 5) g += `<path d="M-64-4 L-52-38 L0-56 L52-38 L64-4Z"/>`;
    else g += `<path d="M-62-4 L0-60 L62-4Z"/>`;
    g += `</clipPath>`;
    // umbra de la sol + zăpada
    g += `<ellipse cx="0" cy="49" rx="72" ry="10" fill="#c3d6ea" opacity=".85"/><ellipse cx="-2" cy="46" rx="64" ry="8" fill="#fff"/>`;
    g += `<ellipse class="lum" cx="14" cy="22" rx="64" ry="46" fill="url(#gHalo)"/>`;
    g += `<g class="corp">`;
    if (k === 2) { // bibliotecă: corp + turn
      g += perete(-50, -6, 78, 52, k);
      g += `<path d="M-52-4 L-12-58 L28-4Z" fill="url(#gr${k})" stroke="#2a1a48" stroke-width="2.6" stroke-linejoin="round"/>` + tigle(k, 52, -58, -4);
      g += zapadaAcoperis(40, -58, -4, -12);
      g += perete(20, -44, 34, 90, k).replace('rx="3"', 'rx="2"');
      g += `<path d="M16-42 L37-96 L58-42Z" fill="url(#gr${k})" stroke="#2a1a48" stroke-width="2.6" stroke-linejoin="round"/>`;
      g += `<path d="M24-62 L37-96 L50-62 Q44-55 38-62 Q32-55 24-62Z" fill="url(#gZapada)" stroke="#b6cfe6" stroke-width="1"/>`;
      g += fereastra(27, -28, 20, 18, { obloane: '#5d3a96' });
      g += fereastra(-38, 8, 18, 18, { obloane: '#5d3a96' });
      g += usa(-14, 8, 24, 38);
      g += cununa(-2, 18);
      g += becuri([...lantaCap([-52, -4], [-12, -58], 5), ...lantaCap([-12, -58], [28, -4], 5)]);
      g += `<path d="M-52-4 L-12-58 L28-4" fill="none" stroke="#3a2a22" stroke-width="1" opacity=".5"/>`;
      g += `<circle cx="37" cy="-86" r="2.4" fill="url(#gAur)"/>`;
    } else if (k === 3) { // laborator: cupolă de sticlă
      g += perete(-52, 2, 104, 44, k);
      g += `<path d="M-52 4 A52 52 0 0 1 52 4Z" fill="url(#gSticla)" stroke="#1f6d86" stroke-width="2.6"/>`;
      g += `<path d="M-40-6 Q-30-34 -4-44 M-10-50 Q14-44 34-18" stroke="#fff" stroke-width="2" fill="none" opacity=".9" stroke-linecap="round"/><path d="M0-48 V4 M-30-30 V4 M30-30 V4" stroke="#1f6d86" stroke-width="1.2" opacity=".55"/>`;
      g += `<path d="M-30-26 Q0-62 30-26 Q22-18 14-27 Q6-17 0-27 Q-6-17 -14-27 Q-22-18 -30-26Z" fill="url(#gZapada)" stroke="#b6cfe6" stroke-width="1"/>`;
      g += `<g class="fum"><circle class="f0" cx="0" cy="-52" r="5"/><circle class="f1" cx="0" cy="-52" r="5"/><circle class="f2" cx="0" cy="-52" r="5"/></g>`;
      g += fereastra(24, 10, 20, 18, { obloane: '#1f6d86' });
      g += usa(-26, 8, 24, 38);
      g += cununa(-14, 18);
      g += becuri(lantaCap([-50, 2], [-34, -26], 3).concat(lantaCap([34, -26], [50, 2], 3)));
    } else if (k === 5) { // depozit / hambar
      g += perete(-56, -6, 112, 52, k);
      g += `<path d="M-64-4 L-52-38 L0-56 L52-38 L64-4Z" fill="url(#gr${k})" stroke="#3a1c0c" stroke-width="2.6" stroke-linejoin="round"/>` + tigle(k, 64, -56, -4);
      g += zapadaAcoperis(60, -56, -4, 0);
      g += `<g><rect x="-26" y="10" width="52" height="36" rx="2" fill="url(#gLemn)" stroke="#3a2210" stroke-width="2.4"/><path d="M-26 10 L26 46 M26 10 L-26 46 M0 10 V46" stroke="#2a1608" stroke-opacity=".5" stroke-width="2"/><rect x="-23" y="13" width="46" height="30" fill="url(#gFereastra)" opacity=".0" class="cald"/></g>`;
      g += fereastra(-50, -20, 16, 14, { obloane: '#7b3d1f' });
      g += `<g class="loft"><rect x="-8" y="-30" width="16" height="14" rx="2" fill="#fff" stroke="#4a2a12" stroke-width="2"/><rect class="fer" x="-6" y="-28" width="12" height="10"/></g>`;
      g += cununa(0, 22);
      g += becuri([...lantaCap([-64, -4], [-52, -38], 2), ...lantaCap([-52, -38], [0, -56], 4), ...lantaCap([0, -56], [52, -38], 4), ...lantaCap([52, -38], [64, -4], 2)]);
      g += horn(30, -52, 28);
    } else { // 1, 4, 6: casă cu două ape, cu variații
      g += perete(-46, -6, 92, 52, k);
      g += `<path d="M-62-4 L0-60 L62-4Z" fill="url(#gr${k})" stroke="#2a1608" stroke-width="2.6" stroke-linejoin="round"/>` + tigle(k, 62, -60, -4);
      g += zapadaAcoperis(60, -60, -4, 0);
      g += horn(28, -54, 32);
      g += usa(-30, 12, 22, 34);
      g += cununa(-19, 22);
      g += fereastra(8, 6, 26, 22, { obloane: k === 4 ? '#7a3d1d' : '#2a6a4a' });
      g += becuri([...lantaCap([-62, -4], [0, -60], 7), ...lantaCap([0, -60], [62, -4], 7)]);
      g += `<g class="felinar-usa"><circle cx="-38" cy="22" r="10" fill="url(#gHalo)" class="lum-f"/><rect x="-40" y="15" width="4" height="9" rx="1" fill="url(#gFereastra)" stroke="#2a2018" stroke-width="1"/></g>`;
    }
    g += `</g>`;
    g += `<g class="acc">${accesorii(k, k)}</g>`;
    return g;
  }

  /* ---------- casă completă cu insignă, etichetă, indiciu ---------- */
  function casutaK(k, x, y, nume) {
    return `<g class="cs bl" data-k="${k}" transform="translate(${x} ${y}) scale(.86)" role="button" tabindex="0" aria-label="Stația ${k}: ${nume}">
      ${casa(k)}
      ${insigna(k)}
      <g class="ok"><circle cx="54" cy="-40" r="15" fill="#1f9a55" stroke="#0f4f2d" stroke-width="3" filter="url(#fUmbra)"/><path d="M47-40 l5.5 6.5 l10-12" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></g>
      <text class="lacat" x="34" y="-14" text-anchor="middle" font-size="26">🔒</text>
      <g class="eticheta" filter="url(#fUmbra)"><path d="M-84 58 h168 q4 0 4 4 v20 q0 4-4 4 h-168 q-4 0-4-4 v-20 q0-4 4-4Z" fill="#fdf0c8" stroke="#8a5a2b" stroke-width="2.4"/>
        <path d="M-84 58 q-12 2-10 14 q-2 10 12 14" fill="#e8c98a" stroke="#8a5a2b" stroke-width="2.4"/><path d="M84 58 q12 2 10 14 q2 10-12 14" fill="#e8c98a" stroke="#8a5a2b" stroke-width="2.4"/>
        <text x="0" y="73" text-anchor="middle" dominant-baseline="central" font-size="13.5" font-weight="800" fill="#4a2a12" font-family="Trebuchet MS,Segoe UI,sans-serif">${nume}</text></g>
      <g class="indiciu"><rect x="-54" y="-112" width="108" height="30" rx="15" fill="url(#gRosu)" stroke="#fff" stroke-width="3" filter="url(#fUmbra)"/><path d="M-9-83 L0-72 L9-83Z" fill="#b01826" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><path d="M-6-83 H6" stroke="#b01826" stroke-width="4"/>
        <text x="0" y="-96.5" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="900" fill="#fff" font-family="Trebuchet MS,Segoe UI,sans-serif">Apasă aici!</text></g>
    </g>`;
  }

  /* ---------- START (bastonul de acadea) și FINAL (bradul) ---------- */
  function start(x, y) {
    return `<g transform="translate(${x} ${y})" aria-label="Start">
      <ellipse cx="0" cy="48" rx="56" ry="10" fill="#c3d6ea" opacity=".85"/><ellipse cx="0" cy="46" rx="48" ry="7" fill="#fff"/>
      <path d="M0 42 V-44 Q0-82 28-82 Q58-82 58-50" fill="none" stroke="#7a0f19" stroke-width="22" stroke-linecap="round"/>
      <path d="M0 42 V-44 Q0-82 28-82 Q58-82 58-50" fill="none" stroke="url(#dungi)" stroke-width="17" stroke-linecap="round"/>
      <path d="M-5 30 V-44 Q-5-78 28-78" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>
      <path d="M44-48 q-12 10 -4 22 q10 4 16-4 q10-12-12-18Z" fill="url(#gBrad1)" stroke="#124a2f" stroke-width="1.4"/><circle cx="52" cy="-44" r="4" fill="url(#gBila)"/>
      <g transform="translate(-34 36)"><ellipse cx="0" cy="12" rx="8" ry="3" fill="#8aa6c2" opacity=".5"/>
        <path d="M-6 0 L0-24 L6 0Z" fill="#2f8f4e" stroke="#124a2f" stroke-width="1.4"/><circle cx="0" cy="-30" r="7" fill="#ffd9b3" stroke="#a9735a" stroke-width="1.2"/><path d="M-8-32 Q0-44 8-32Z" fill="#c0222f"/><circle cx="0" cy="-43" r="2.4" fill="#fff"/><rect x="-2.5" y="-4" width="5" height="12" fill="#c0222f"/>
        <path class="mana" d="M6-16 L16-26" stroke="#ffd9b3" stroke-width="3" stroke-linecap="round"/></g>
      <g filter="url(#fUmbra)"><rect x="-64" y="58" width="128" height="30" rx="7" fill="#fdf0c8" stroke="#8a5a2b" stroke-width="2.4"/><text x="0" y="73.5" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="900" fill="#c0222f" font-family="Trebuchet MS,Segoe UI,sans-serif" letter-spacing="2">START</text></g></g>`;
  }
  function final(x, y) {
    return `<g class="fin" id="fin" transform="translate(${x} ${y})">
      <ellipse cx="0" cy="50" rx="66" ry="11" fill="#c3d6ea" opacity=".85"/><ellipse cx="0" cy="47" rx="56" ry="8" fill="#fff"/>
      <circle class="lum" cx="0" cy="-16" r="74" fill="url(#gHalo)"/>
      <rect x="-8" y="34" width="16" height="16" rx="2" fill="url(#gLemn)"/>
      <path d="M0-50 L32-10 Q0-4 -32-10Z" fill="url(#gBrad1)" stroke="#124a2f" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0-26 L44 18 Q0 25 -44 18Z" fill="url(#gBrad1)" stroke="#124a2f" stroke-width="2" stroke-linejoin="round"/>
      <path d="M0-2 L56 42 Q0 50 -56 42Z" fill="url(#gBrad1)" stroke="#124a2f" stroke-width="2" stroke-linejoin="round"/>
      <path d="M-24-12 Q-10-2 0-12 Q10-2 24-12 L28-8 Q10 4 0-6 Q-10 4 -28-8Z" fill="#fff" opacity=".9"/><path d="M-38 16 Q-20 28 0 16 Q20 28 38 16 L42 22 Q20 34 0 22 Q-20 34 -42 22Z" fill="#fff" opacity=".9"/>
      <path d="M-26-6 Q0 8 26-6 M-38 20 Q0 40 38 20 M-14-30 Q0-22 14-30" stroke="#f0c030" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle class="bec c0" cx="-14" cy="-4" r="4.4"/><circle class="bec c1" cx="12" cy="-12" r="4.4"/><circle class="bec c2" cx="-26" cy="22" r="4.4"/><circle class="bec c3" cx="22" cy="20" r="4.4"/><circle class="bec c1" cx="0" cy="30" r="4.4"/><circle class="bec c2" cx="-4" cy="-26" r="4"/>
      <g class="stea"><path d="M0-84 L7-66 L26-66 L11-54 L17-36 L0-47 L-17-36 L-11-54 L-26-66 L-7-66Z" fill="url(#gAur)" stroke="#b8860b" stroke-width="2.4" stroke-linejoin="round"/><path d="M0-76 L3-67 H11 L5-62 L7-54 L0-59Z" fill="#fff" opacity=".55"/></g>
      <g filter="url(#fUmbra)"><rect x="-64" y="58" width="128" height="30" rx="7" fill="#fdf0c8" stroke="#8a5a2b" stroke-width="2.4"/><text x="0" y="73.5" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="900" fill="#1f7a46" font-family="Trebuchet MS,Segoe UI,sans-serif" letter-spacing="2">FINAL</text></g></g>`;
  }

  /* ---------- sania cu Rudolf (mascota) ---------- */
  function sanie() {
    return `<g class="sanie-sv">
      <ellipse cx="0" cy="22" rx="34" ry="4" fill="#6a85a6" opacity=".25"/>
      <g class="bob">
        <path d="M-36 18 Q-44 18 -44 10 M-36 18 H26 Q34 18 34 10" fill="none" stroke="url(#gAur)" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M-30 18 V8 M8 18 V8 M-14 18 V8" stroke="#b8860b" stroke-width="2.4"/>
        <path d="M-34 -2 Q-38 12 -26 12 H24 Q34 12 32-6 L26-4 Q18 4 6 4 H-20 Q-30 4 -28-4Z" fill="url(#gRosu)" stroke="#7a0f19" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M-30 6 H28" stroke="#f0c030" stroke-width="2"/>
        <path d="M-30-6 q4-10 12-8 q-2 8-4 14 q-8 2-8-6Z" fill="#7a4cb3" stroke="#3d2566" stroke-width="1.2"/><path d="M-16-10 q8-10 14-4 q-2 10-6 12 q-8 0-8-8Z" fill="#17a2a2" stroke="#0f5f5f" stroke-width="1.2"/>
        <g transform="translate(6 -4)"><path d="M-6 6 Q-6-8 0-8 Q8-8 8 6Z" fill="#d42a38" stroke="#7a0f19" stroke-width="1.2"/><circle cx="1" cy="-12" r="5.4" fill="#ffd9b3" stroke="#a9735a" stroke-width="1"/><path d="M-5-14 Q1-24 8-14Z" fill="#d42a38"/><circle cx="1" cy="-23" r="2.4" fill="#fff"/><path d="M-3-10 Q1-3 6-10Z" fill="#fff"/><circle cx="-1" cy="-13" r=".9" fill="#222"/><circle cx="4" cy="-13" r=".9" fill="#222"/></g>
        <path d="M34-2 Q44-4 52-4" fill="none" stroke="#7a4a28" stroke-width="1.6"/>
        <g transform="translate(70 -2)"><path d="M-14 6 Q-14-6 -2-6 H12 Q18-6 20 0 Q22 6 14 8 H-4Z" fill="#a8703c" stroke="#5a3018" stroke-width="1.6"/><path d="M-14 4 q-6-4 -6-10 q4-2 8 4Z" fill="#a8703c" stroke="#5a3018" stroke-width="1.4"/>
          <path class="pas p0" d="M-6 6 L-8 20 M2 6 L3 20 M10 6 L11 20 M16 6 L19 18" stroke="#5a3018" stroke-width="3" stroke-linecap="round"/>
          <path d="M16-6 L24-14 L28-8 L30-12" fill="none" stroke="#5a3018" stroke-width="1.8" stroke-linecap="round"/><path d="M16-6 L14-16 L18-20 L21-15 L24-22" fill="none" stroke="#5a3018" stroke-width="1.8" stroke-linecap="round"/>
          <ellipse cx="20" cy="-4" rx="7" ry="6" fill="#a8703c" stroke="#5a3018" stroke-width="1.5"/><circle cx="22" cy="-6" r="1.1" fill="#222"/>
          <circle class="nas" cx="27" cy="-2" r="3.4" fill="#ff3b4a" stroke="#a5101f" stroke-width=".8"/><circle cx="27" cy="-2" r="8" fill="url(#gHalo)" class="lum-f"/></g>
      </g></g>`;
  }

  /* ---------- cerul de pe ecranul de start ---------- */
  function hero() {
    let st = '';
    for (let i = 0; i < 34; i++) { const x = (i * 97) % 400, y = (i * 53) % 118; st += `<circle class="stl" data-d="${(i * .21 % 3).toFixed(2)}" cx="${x}" cy="${y + 6}" r="${(.7 + (i % 3) * .5).toFixed(1)}" fill="#fff"/>`; }
    let sat = '';
    const caseS = [[24, 168, 22, 16], [70, 172, 26, 18], [118, 166, 20, 14], [262, 170, 24, 16], [316, 164, 28, 20], [364, 170, 22, 14]];
    caseS.forEach(([x, y, w, h], i) => { sat += `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#26305e"/><path d="M${x - 3} ${y} L${x + w / 2} ${y - 11} L${x + w + 3} ${y}Z" fill="#fff"/><rect class="fer-h f${i % 3}" x="${x + w / 2 - 3}" y="${y + 4}" width="6" height="6" rx="1" fill="#ffd45e"/></g>`; });
    let pin = '';
    [[0, 178, .9], [44, 174, .75], [96, 178, 1], [150, 176, .7], [236, 178, .85], [292, 176, .8], [346, 178, 1], [392, 174, .8]].forEach(([x, y, s]) => { pin += `<path d="M${x} ${y - 30 * s} L${x + 12 * s} ${y} H${x - 12 * s}Z" fill="#1c4d52"/><path d="M${x} ${y - 20 * s} L${x + 14 * s} ${y + 4 * s} H${x - 14 * s}Z" fill="#245f66"/>`; });
    return `<svg class="hero" viewBox="0 0 400 200" role="img" aria-label="Sania lui Moș Crăciun zboară deasupra unui sat înzăpezit">
      <defs><path id="arc" d="M-60 96 C60 20 150 20 230 56 S350 90 470 30"/></defs>
      <rect width="400" height="200" fill="url(#gNoapte)"/>
      ${st}
      <path class="aurora a1" d="M-20 60 C60 10 140 80 220 36 S360 16 430 50 L430 90 C350 64 260 100 180 74 S40 108 -20 84Z" fill="url(#gAurora1)" filter="url(#fMoale6)" opacity=".7"/>
      <path class="aurora a2" d="M-20 90 C70 50 150 100 240 66 S370 60 430 86 L430 112 C340 94 250 126 160 102 S40 130 -20 112Z" fill="url(#gAurora2)" filter="url(#fMoale6)" opacity=".55"/>
      <circle cx="326" cy="52" r="44" fill="url(#gHalo)" opacity=".55"/><circle cx="326" cy="52" r="24" fill="url(#gLuna)"/><circle cx="318" cy="46" r="4" fill="#e8d98a" opacity=".6"/><circle cx="334" cy="60" r="3" fill="#e8d98a" opacity=".6"/><circle cx="332" cy="42" r="2.2" fill="#e8d98a" opacity=".5"/>
      <path d="M-10 180 Q70 142 150 168 T300 160 T410 170 V210 H-10Z" fill="#e6effa"/>
      <path d="M-10 190 Q90 160 190 182 T410 178 V210 H-10Z" fill="#fff"/>
      ${pin}${sat}
      <g aria-hidden="true">
        <g class="sanie-zbor"><g transform="scale(.78)">${sanie()}</g>
          <animateMotion dur="15s" repeatCount="indefinite" rotate="auto"><mpath href="#arc"/></animateMotion></g>
      </g>
    </svg>`;
  }

  /* ---------- ghirlandă de beculețe (banner) ---------- */
  function ghirlanda() {
    let b = '', d = 'M0 6';
    const n = 12;
    for (let i = 0; i <= n; i++) {
      const x = i * 400 / n, y = 8 + Math.sin(i * Math.PI) * 0 + (i % 2 ? 12 : 2);
      b += `<g transform="translate(${x} ${y + 6})"><circle class="bec c${i % 4}" cx="0" cy="0" r="4.2"/><path d="M-1.8-4 h3.6 v-3 h-3.6Z" fill="#6a5a3a"/></g>`;
    }
    d = 'M0 8 Q16.6 28 33.3 14 T66.6 14 T100 14 T133.3 14 T166.6 14 T200 14 T233.3 14 T266.6 14 T300 14 T333.3 14 T366.6 14 T400 8';
    return `<svg class="ghirlanda" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6 Q100 34 200 12 T400 6" fill="none" stroke="#2b5a38" stroke-width="2.4"/>${b}</svg>`;
  }

  /* ---------- crenguță de brad (colțurile) ---------- */
  function crenga() {
    let n = '';
    const cols = ['#2f8f4e', '#1f7a46', '#3aa15f', '#17603a'];
    for (let i = 0; i < 13; i++) {
      const t = i / 12, x = 6 + t * 128, y = 8 + Math.pow(t, 1.35) * 118;
      for (let s = -1; s <= 1; s += 2) {
        for (let j = 0; j < 5; j++) {
          const ang = (-0.5 + j * .28) * s * 1.1 + (s > 0 ? 0.9 : 2.2) + 0.5, len = 26 - j * 2.4 - t * 6;
          n += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(Math.cos(ang) * len).toFixed(1)} ${(Math.sin(ang) * len).toFixed(1)}" stroke="${cols[(i + j) % 4]}" stroke-width="3.4" stroke-linecap="round" fill="none"/>`;
        }
      }
    }
    return `<symbol id="crenga" viewBox="0 0 150 150">
      <path d="M2 6 Q70 30 142 128" fill="none" stroke="#6b3f1c" stroke-width="5" stroke-linecap="round"/>${n}
      <path d="M20 12 q8-5 16 0 M52 22 q9-5 18 1 M86 52 q8-5 17 1 M110 84 q7-5 15 0" stroke="#fff" stroke-width="3.4" stroke-linecap="round" fill="none" opacity=".92"/>
      <g transform="translate(66 52) rotate(20)"><ellipse rx="6" ry="9" fill="#8a5a2b" stroke="#4a2a12" stroke-width="1.2"/><path d="M-5-4 q5 3 10 0 M-5 0 q5 3 10 0 M-4 4 q4 3 8 0" stroke="#4a2a12" stroke-width="1" fill="none" opacity=".7"/></g>
      <circle cx="44" cy="40" r="7" fill="url(#gBila)" stroke="#7a0f19" stroke-width="1"/><path d="M42 33 h4 v-3 h-4Z" fill="#b8860b"/>
      <circle cx="98" cy="86" r="7" fill="url(#gBilaAur)" stroke="#8a5d00" stroke-width="1"/><path d="M96 79 h4 v-3 h-4Z" fill="#b8860b"/>
      <circle cx="28" cy="58" r="3.6" fill="#d42a38"/><circle cx="33" cy="62" r="3.6" fill="#d42a38"/><circle cx="118" cy="110" r="3.6" fill="#d42a38"/><circle cx="123" cy="114" r="3.6" fill="#d42a38"/>
    </symbol>`;
  }

  /* ---------- cadoul ---------- */
  function cadou() {
    return `<svg class="cadou-svg sare" id="cadou" viewBox="0 0 200 200" role="img" aria-label="Cadou închis">
      <defs><linearGradient id="gCutie" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a66"/><stop offset="1" stop-color="#a5101f"/></linearGradient></defs>
      <g class="raze"><g class="raze-rot"><circle cx="100" cy="96" r="80" fill="url(#gHalo)"/>
        ${[0, 36, 72, 108, 144].map((a) => `<path d="M100 96 L${100 + Math.cos(a * Math.PI / 180) * 96} ${96 + Math.sin(a * Math.PI / 180) * 96} L${100 + Math.cos((a + 12) * Math.PI / 180) * 96} ${96 + Math.sin((a + 12) * Math.PI / 180) * 96}Z" fill="#ffe58a" opacity=".5"/>`).join('')}</g></g>
      <ellipse cx="100" cy="186" rx="66" ry="9" fill="#2a3a55" opacity=".18"/>
      <rect x="30" y="100" width="140" height="82" rx="8" fill="url(#gCutie)" stroke="#7a0f19" stroke-width="3.5"/>
      <path d="M30 118 H170" stroke="#fff" stroke-opacity=".18" stroke-width="3"/>
      <rect x="88" y="100" width="24" height="82" fill="url(#gAur)" stroke="#8a5d00" stroke-width="2.6"/>
      <g class="capac"><rect x="22" y="72" width="156" height="34" rx="9" fill="url(#gCutie)" stroke="#7a0f19" stroke-width="3.5"/><rect x="88" y="72" width="24" height="34" fill="url(#gAur)" stroke="#8a5d00" stroke-width="2.6"/>
        <path d="M100 72 C56 20 20 58 66 72Z" fill="url(#gAur)" stroke="#8a5d00" stroke-width="2.6"/><path d="M100 72 C144 20 180 58 134 72Z" fill="url(#gAur)" stroke="#8a5d00" stroke-width="2.6"/>
        <path d="M82 66 C60 44 44 56 68 68" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>
        <circle cx="100" cy="70" r="9" fill="url(#gBilaAur)" stroke="#8a5d00" stroke-width="2.6"/></g>
      <g transform="translate(40 88)"><path class="sclip" data-d="0.2" d="M0-8 L2.4-2.4 L8 0 L2.4 2.4 L0 8 L-2.4 2.4 L-8 0 L-2.4-2.4Z" fill="#fff"/></g><g transform="translate(166 62)"><path class="sclip" data-d="1.1" d="M0-8 L2.4-2.4 L8 0 L2.4 2.4 L0 8 L-2.4 2.4 L-8 0 L-2.4-2.4Z" fill="#fff"/></g>
    </svg>`;
  }

  /* ---------- Variantă cu imagini ilustrate (img/*.webp) ---------- */
  const IMG = '/joc/craciun/img/';
  const imagine = (nume, x, y, w, h = w) => `<image href="${IMG}${nume}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
  function fundalImg() {
    return `<image href="${IMG}fundal.webp" x="0" y="0" width="400" height="1000" preserveAspectRatio="xMidYMid slice"/>
      ${sclipire(60, 110, .9, 0.2)}${sclipire(340, 70, .8, 1.1)}${sclipire(210, 260, 1, 0.6)}${sclipire(70, 420, .8, 1.6)}${sclipire(350, 480, .9, 0.3)}${sclipire(200, 640, 1, 1.3)}${sclipire(60, 800, .8, 0.9)}${sclipire(345, 900, .9, 1.8)}`;
  }
  function casutaImg(k, x, y, nume) {
    return `<g class="cs bl" data-k="${k}" transform="translate(${x} ${y}) scale(.86)" role="button" tabindex="0" aria-label="Stația ${k}: ${nume}">
      <circle class="lum" cx="0" cy="-14" r="104" fill="url(#gHalo)"/>
      <g class="corp">${imagine('casa-' + k, -100, -118, 200)}</g>
      ${sclipire(-70, -70, .7, 0.1 * k)}${sclipire(72, -40, .6, 0.5 + 0.1 * k)}
      <g class="ins"><circle cx="-78" cy="-70" r="18" fill="url(#gBilaAur)" stroke="#7a5200" stroke-width="3" filter="url(#fUmbra)"/>
        <circle cx="-78" cy="-70" r="13" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4"/>
        <text x="-78" y="-69" text-anchor="middle" dominant-baseline="central" font-size="20" font-weight="900" fill="#5a2a00" font-family="Georgia,serif">${k}</text></g>
      <g class="ok"><circle cx="76" cy="-70" r="16" fill="#1f9a55" stroke="#0f4f2d" stroke-width="3" filter="url(#fUmbra)"/><path d="M68-70 l6 7 l11-13" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></g>
      <text class="lacat" x="0" y="-20" text-anchor="middle" font-size="34">🔒</text>
      <g class="eticheta" filter="url(#fUmbra)"><path d="M-84 66 h168 q4 0 4 4 v20 q0 4-4 4 h-168 q-4 0-4-4 v-20 q0-4 4-4Z" fill="#fdf0c8" stroke="#8a5a2b" stroke-width="2.4"/>
        <path d="M-84 66 q-12 2-10 14 q-2 10 12 14" fill="#e8c98a" stroke="#8a5a2b" stroke-width="2.4"/><path d="M84 66 q12 2 10 14 q2 10-12 14" fill="#e8c98a" stroke="#8a5a2b" stroke-width="2.4"/>
        <text x="0" y="81" text-anchor="middle" dominant-baseline="central" font-size="13.5" font-weight="800" fill="#4a2a12" font-family="Trebuchet MS,Segoe UI,sans-serif">${nume}</text></g>
      <g class="indiciu"><rect x="-54" y="-136" width="108" height="30" rx="15" fill="url(#gRosu)" stroke="#fff" stroke-width="3" filter="url(#fUmbra)"/><path d="M-9-107 L0-96 L9-107Z" fill="#b01826" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>
        <text x="0" y="-120.5" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="900" fill="#fff" font-family="Trebuchet MS,Segoe UI,sans-serif">Apasă aici!</text></g>
    </g>`;
  }
  function startImg(x, y) {
    return `<g transform="translate(${x} ${y})" aria-label="Start">${imagine('start', -85, -120, 170)}
      <g filter="url(#fUmbra)"><rect x="-64" y="46" width="128" height="30" rx="7" fill="#fdf0c8" stroke="#8a5a2b" stroke-width="2.4"/><text x="0" y="61.5" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="900" fill="#c0222f" font-family="Trebuchet MS,Segoe UI,sans-serif">START</text></g></g>`;
  }
  function finalImg(x, y) {
    return `<g class="fin" id="fin" transform="translate(${x} ${y})">
      <circle class="lum" cx="0" cy="-20" r="110" fill="url(#gHalo)"/>
      ${imagine('final', -100, -126, 200)}
      <text x="0" y="-22" text-anchor="middle" dominant-baseline="central" font-size="30" font-weight="900" fill="#ffe27a" stroke="#7a0f19" stroke-width="1.2" paint-order="stroke" font-family="Georgia,serif" letter-spacing="2">FINAL</text>
      ${sclipire(-60, -110, .9, 0.2)}${sclipire(70, -100, .8, 0.9)}</g>`;
  }

  return { defs, scena, casutaK, start, final, fundalImg, casutaImg, startImg, finalImg, sanie, hero, ghirlanda, crenga, cadou, shade, PAL };
})();
if (typeof window !== 'undefined') window.ART = ART;
