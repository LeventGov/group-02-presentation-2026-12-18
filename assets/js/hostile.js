/* Slide 4: A hostile build. De saboteur probeert vijf trucs op de set, elke truc loopt tegen een limiet:
   1 uitbreken (no root, no Docker socket), 2 kopieren (max 256 processes), 3 CPU (max 1 CPU),
   4 ontploffen (memory 1 GiB, output 1 GiB), 5 nooit stoppen (removed after 300 s). */
window.CUSTOM.hostile = (tl, sc, addLoop) => {
  const W = 1600, H = 660, FEET = 636, HK = 250;
  const names = ['Jonas', 'Levent', 'Season', 'Victoria'];
  const seatX = [820, 1000, 1180, 1360];
  sc.classList.add('film-hide');
  const who = ['jonas', 'levent', 'season', 'victoria'], bh = [124, 116, 116, 116];
  const bust = i => { const c = CAST[who[i]], k = bh[i] / c.h; return `<g class="sp" opacity="0"><g transform="translate(${-c.w * k / 2} ${-62 - bh[i] + 14}) scale(${k})">${c.svg}</g></g>`; };
  const seat = (x, i) => `<g transform="translate(${x} ${FEET})"><g class="seat sx${i}" data-on="on">
    ${bust(i)}
    <rect x="-46" y="-70" width="92" height="62" rx="14" fill="#5b3f8f" stroke="var(--ink)" stroke-width="5"/>
    <rect x="-30" y="-58" width="60" height="10" rx="5" fill="#7b5cb8" opacity=".7"/>
    <rect x="-56" y="-52" width="14" height="44" rx="6" fill="#43306c" stroke="var(--ink)" stroke-width="4"/>
    <rect x="42" y="-52" width="14" height="44" rx="6" fill="#43306c" stroke="var(--ink)" stroke-width="4"/>
    <g transform="translate(0 40)"><rect class="s-plate" x="-66" y="-22" width="132" height="34" rx="8"/>
      <text class="s-name" x="0" y="2" text-anchor="middle" font-size="22" font-family="JetBrains Mono,monospace">${names[i]}</text></g></g></g>`;
  const SAB = CAST.saboteur, sk = 112 / SAB.h;
  const dots = Array.from({ length: 24 }, (_, i) => `<circle class="dot" cx="${902 + (i % 8) * 16}" cy="${262 + Math.floor(i / 8) * 16}" r="5" fill="var(--ink)" opacity="0"/>`).join('');
  const mono = 'JetBrains Mono,monospace';

  sc.querySelector('.art').innerHTML = `<svg viewBox="0 -28 ${W} ${H + 28}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="beam4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd876" stop-opacity=".4"/><stop offset="1" stop-color="#ffd876" stop-opacity="0"/></linearGradient></defs>
    <rect x="0" y="60" width="${W}" height="${H}" fill="var(--night)"/>
    <path d="M0 60H250Q200 200 236 340Q200 460 250 620H0Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M70 60Q40 300 70 620M140 60Q110 300 140 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <path d="M${W} 60H${W - 250}Q${W - 200} 200 ${W - 236} 340Q${W - 200} 460 ${W - 250} 620H${W}Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M${W - 70} 60Q${W - 40} 300 ${W - 70} 620M${W - 140} 60Q${W - 110} 300 ${W - 140} 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <rect x="0" y="60" width="${W}" height="${FEET - 60}" fill="#05030a" opacity=".35"/>
    <rect x="360" y="86" width="880" height="360" rx="10" fill="var(--screen)" stroke="var(--gold)" stroke-width="10"/>
    <g transform="translate(800 70)"><rect x="-26" y="-14" width="52" height="24" rx="6" fill="var(--ink)" stroke="var(--gold)" stroke-width="3"/><circle cx="0" cy="12" r="9" fill="var(--lamp)"/></g>
    <g class="beam" opacity=".45"><path d="M800 84L420 ${FEET}H1180Z" fill="url(#beam4)"/></g>
    <text class="ttl" x="800" y="160" text-anchor="middle" font-size="58" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">A hostile build</text>
    <text class="sub2" x="800" y="202" text-anchor="middle" font-size="26" fill="var(--curtain-dk)" font-family="${mono}" opacity="0">five tricks, five limits</text>
    <text class="count" x="1210" y="128" text-anchor="end" font-size="22" fill="var(--curtain)" font-family="${mono}" opacity="0">attack 1/5</text>
    <!-- de set (build) -->
    <g transform="translate(800 294)"><g class="hs"><g transform="scale(1.1)">
      <rect x="-75" y="-60" width="150" height="120" rx="14" fill="#f4efe4" stroke="var(--ink)" stroke-width="6"/>
      <rect x="-69" y="-54" width="138" height="108" rx="10" fill="#2a1f45" stroke="var(--ink)" stroke-width="4"/>
      <text x="0" y="8" text-anchor="middle" class="onair" font-size="24" fill="var(--cream)" font-family="${mono}">ON AIR</text>
      <circle cx="56" cy="-42" r="8" fill="#ff4d4d" stroke="var(--ink)" stroke-width="3"/>
      <text x="0" y="84" text-anchor="middle" font-size="26" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif">build</text></g></g></g>
    <!-- aanval 1: slot -->
    <g class="a a0" opacity="0"><g transform="translate(800 312)"><g class="lock"><g transform="scale(1.15)"><path d="M-16 -8V-22Q-16 -40 0 -40Q16 -40 16 -22V-8" stroke="var(--ink)" stroke-width="7" fill="none"/><rect x="-24" y="-10" width="48" height="38" rx="7" fill="var(--gold)" stroke="var(--ink)" stroke-width="5"/><circle cx="0" cy="8" r="5" fill="var(--ink)"/></g></g></g></g>
    <!-- aanval 2: processen -->
    <g class="a a1" opacity="0">${dots}<rect x="1036" y="250" width="8" height="64" rx="4" fill="var(--rec)"/><text x="1000" y="340" text-anchor="middle" font-size="20" fill="var(--ink)" font-family="${mono}">processes</text></g>
    <!-- aanval 3: CPU-meter -->
    <g class="a a2" opacity="0"><rect x="944" y="236" width="36" height="130" rx="8" fill="#e5dfd0" stroke="var(--ink)" stroke-width="5"/>
      <rect class="fill" x="949" y="361" width="26" height="0" rx="4" fill="var(--curtain)"/>
      <path d="M936 296H990" stroke="var(--ink)" stroke-width="5" stroke-dasharray="6 5"/><text x="1000" y="302" font-size="22" fill="var(--ink)" font-family="${mono}">1 CPU</text></g>
    <!-- aanval 4: ballon -->
    <g class="a a3" opacity="0"><circle cx="980" cy="306" r="56" fill="none" stroke="var(--ink)" stroke-width="5" stroke-dasharray="8 7"/>
      <g class="bal"><circle cx="980" cy="306" r="40" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/></g>
      <text x="980" y="314" text-anchor="middle" font-size="22" fill="var(--cream)" font-family="${mono}">1 GiB</text></g>
    <!-- aanval 5: klok -->
    <g class="a a4" opacity="0"><circle cx="980" cy="306" r="46" fill="#f4efe4" stroke="var(--ink)" stroke-width="6"/>
      <g class="hand"><path d="M980 306V272" stroke="var(--curtain)" stroke-width="6" stroke-linecap="round"/></g><circle cx="980" cy="306" r="5" fill="var(--ink)"/>
      <text x="980" y="378" text-anchor="middle" font-size="24" fill="var(--ink)" font-family="${mono}">300 s</text></g>
    <!-- de saboteur -->
    <g transform="translate(600 388)"><g class="sabw" opacity="0"><g class="sab"><g transform="translate(${-SAB.w * sk / 2} ${-112}) scale(${sk})">${SAB.svg}</g>
      <g class="crow" opacity="0"><path d="M24 -44L80 -62Q92 -66 94 -54" stroke="var(--ink)" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 -44L80 -62Q92 -66 94 -54" stroke="#b9c0c8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g></g></g></g>
    <g class="chip chipA" opacity="0"><rect x="540" y="398" width="520" height="40" rx="20" fill="var(--ink)"/><text class="ctx" x="800" y="426" text-anchor="middle" font-size="24" fill="var(--lamp)" font-family="${mono}">no root, no Docker socket</text></g>
    <rect x="0" y="${FEET}" width="${W}" height="30" fill="#0c0814"/>
    ${seatX.map((x, i) => seat(x, i)).join('')}
    <g transform="translate(${HK} ${FEET})"><ellipse rx="80" ry="10" fill="#000" opacity=".4" cy="6"/><g class="hkw"><g class="hkg"></g></g></g>
    <g class="bubble" opacity="0" transform="translate(34 250)"><path d="M0 0H250Q266 0 266 16V64Q266 80 250 80H236L218 112L196 80H16Q0 80 0 64V16Q0 0 16 0Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      <text class="btxt" x="133" y="55" text-anchor="middle" font-size="30" fill="var(--curtain)" font-family="Space Grotesk,Inter,sans-serif">Take 4...</text></g>
    ${Rec.svg(4, 17, 'A HOSTILE BUILD')}
  </svg>`;

  const q = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];
  const hkHolder = q('.hkg');
  hkHolder.innerHTML = HAKKOCHI_SVG.replace('<svg ', `<svg x="-170" y="-262" width="340" height="315" overflow="visible" `);
  const hkr = hkHolder.querySelector('.hkr'), top = hkr.querySelector('.r-top');
  top.querySelector('path[d="M120 62V40"]').insertAdjacentHTML('beforebegin', `<g transform="rotate(-7 120 64)"><ellipse cx="120" cy="62" rx="64" ry="15" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M62 62Q66 34 120 32Q174 34 178 62Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>
    <path d="M86 48Q120 40 154 48" stroke="var(--curtain-dk)" stroke-width="4" fill="none" stroke-linecap="round"/></g>`);
  top.querySelector('path[d="M120 62V40"]').style.display = 'none';
  top.querySelectorAll('.r-glow,.r-led,.r-sparks,.r-alert').forEach(e => e.style.display = 'none');
  hkr.querySelector('.r-swing-r').insertAdjacentHTML('beforeend', `<g class="mega" transform="translate(226 126) rotate(-28)"><path d="M0 -10L56 -34V34L0 10Z" fill="var(--lamp)" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-18" y="-12" width="22" height="24" rx="5" fill="var(--ink)"/><path d="M62 -22Q76 0 62 22" stroke="var(--gold)" stroke-width="5" fill="none" stroke-linecap="round"/></g>`);
  const hk = q('.hkw'), bub = q('.bubble'), btxt = q('.btxt'), ctx = q('.ctx'), cnt = q('.count');
  const say = (txt, t, until) => {
    tl.set(btxt, { textContent: txt }, t);
    tl.fromTo(bub, { opacity: 0, scale: .6, svgOrigin: '250 330' }, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(2.5)', immediateRender: false }, t);
    tl.to(bub, { opacity: 0, duration: .25 }, until);
  };
  const sab = q('.sab'), sabw = q('.sabw'), hs = q('.hs');

  gsap.set(hk, { opacity: 0 });
  gsap.set(hkr, { attr: { 'data-mood': 'happy' } });
  gsap.set(q('.fill'), { attr: { y: 361, height: 0 } });
  gsap.set(all('.dot'), { opacity: 0 });

  /* intro */
  seatX.forEach((x, i) => tl.to(q('.sx' + i + ' .sp'), { opacity: 1, duration: .3 }, .2 + i * .12));
  tl.fromTo(q('.ttl'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(2)', immediateRender: false }, .3);
  tl.to(q('.sub2'), { opacity: 1, duration: .4 }, 1.0);
  Move.drop(tl, hk, { at: .5, from: 280 });
  say('Take 4...', 1.4, 2.6);
  tl.to(sabw, { opacity: 1, duration: .1 }, 2.0);
  tl.fromTo(sab, { x: -160 }, { x: 0, duration: 1.2, ease: 'power2.out', immediateRender: false }, 2.0);
  tl.to(q('.count'), { opacity: 1, duration: .3 }, 3.0);

  const T = [3.6, 6.9, 10.2, 13.5, 16.8], D = 3.3;
  const caps = ['no root, no Docker socket', 'max 256 processes', 'max 1 CPU', 'memory 1 GiB, output 1 GiB', 'removed after 300 s'];
  const show = (i, t) => {
    tl.set(cnt, { textContent: `attack ${i + 1}/5` }, t);
    tl.set(ctx, { textContent: caps[i] }, t);
    tl.fromTo(q('.chipA'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35, ease: 'back.out(2)', immediateRender: false }, t + 1.7);
    tl.to(q('.chipA'), { opacity: 0, duration: .25 }, t + D - .1);
    tl.fromTo(q('.a' + i), { opacity: 0 }, { opacity: 1, duration: .25, immediateRender: false }, t);
    if (i < 4) tl.to(q('.a' + i), { opacity: 0, duration: .25 }, t + D - .1);
  };
  T.forEach((t, i) => show(i, t));

  /* 1 uitbreken: koevoet, slot houdt */
  tl.to(q('.crow'), { opacity: 1, duration: .1 }, T[0]);
  tl.fromTo(sab, { x: 0 }, { x: 70, duration: .35, ease: 'power2.in', immediateRender: false }, T[0] + .2);
  tl.to(q('.onair'), { opacity: 0, duration: .25 }, T[0]);
  tl.to(q('.onair'), { opacity: 1, duration: .25 }, T[0] + D - .3);
  tl.to(sab, { x: 0, duration: .5, ease: 'power2.out' }, T[0] + 1.6);
  tl.to(q('.crow'), { opacity: 0, duration: .1 }, T[0] + 2.2);
  /* 2 kopieen: 1, 2, 4, 8, 16, 24 stippen, dan stopt de muur */
  [[1, 0], [2, 1], [4, 2], [8, 3], [16, 4], [24, 5]].forEach(([n, k]) => {
    all('.dot').slice(0, n).forEach((d, j) => tl.to(d, { opacity: 1, duration: .12 }, T[1] + .2 + k * .28 + j * .005));
  });
  tl.fromTo(sab, { rotation: 0 }, { rotation: -4, transformOrigin: '50% 100%', duration: .2, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, T[1] + 1.8);
  /* 3 CPU: meter schiet omhoog en stopt tegen de streep */
  tl.fromTo(q('.fill'), { attr: { y: 361, height: 0 } }, { attr: { y: 296, height: 65 }, duration: 1.1, ease: 'power2.in', immediateRender: false }, T[2] + .3);
  tl.fromTo(q('.a2'), { x: 0 }, { x: 4, duration: .05, yoyo: true, repeat: 5, immediateRender: false }, T[2] + 1.4);
  /* 4 ontploffen: ballon zwelt op tot de ring */
  tl.fromTo(q('.bal'), { scale: .2, svgOrigin: '980 306' }, { scale: 1.2, duration: 1.2, ease: 'power2.in', immediateRender: false }, T[3] + .3);
  tl.fromTo(q('.a3'), { x: 0 }, { x: 4, duration: .05, yoyo: true, repeat: 5, immediateRender: false }, T[3] + 1.6);
  /* 5 nooit stoppen: klok loopt af, saboteur wordt uit de set gehaald */
  tl.fromTo(q('.hand'), { rotation: 0, svgOrigin: '980 306' }, { rotation: 360, duration: 1.6, ease: 'none', immediateRender: false }, T[4] + .2);
  tl.to(sab, { x: -260, y: -30, rotation: -20, duration: .8, ease: 'power2.in', transformOrigin: '50% 100%' }, T[4] + 2.0);
  tl.to(sabw, { opacity: 0, duration: .25 }, T[4] + 2.6);
  tl.to(q('.a4'), { opacity: 0, duration: .3 }, T[4] + 3.0);
  /* afsluiting */
  tl.set(hkr, { attr: { 'data-mood': 'wow' } }, 20.0);
  tl.set(hkr, { attr: { 'data-mood': 'happy' } }, 20.6);
  say('That\'s a cut!', 20.6, 22.8);
  seatX.forEach((x, i) => tl.fromTo(q('.sx' + i), { y: 0 }, { y: -12, duration: .14, yoyo: true, repeat: 3, ease: 'sine.out', immediateRender: false }, 20.8 + i * .15));
  Move.hop(tl, hk, { at: 20.7, height: 38, times: 2 });
  Rec.blink(addLoop, sc);
  Rec.play(tl, sc, .2, 24);
};
