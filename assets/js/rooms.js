/* Slide 9: BAP Levent, modular monolith (four rooms, one building). */
window.CUSTOM.rooms = (tl, sc, addLoop) => {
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
  const mono = 'JetBrains Mono,monospace';
  const SAB = CAST.saboteur, sk = 72 / SAB.h;
  sc.querySelector('.art').innerHTML = `<svg viewBox="0 -28 ${W} ${H + 28}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="beam9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd876" stop-opacity=".4"/><stop offset="1" stop-color="#ffd876" stop-opacity="0"/></linearGradient></defs>
    <rect x="0" y="60" width="${W}" height="${H}" fill="var(--night)"/>
    <path d="M0 60H250Q200 200 236 340Q200 460 250 620H0Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M70 60Q40 300 70 620M140 60Q110 300 140 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <path d="M${W} 60H${W - 250}Q${W - 200} 200 ${W - 236} 340Q${W - 200} 460 ${W - 250} 620H${W}Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M${W - 70} 60Q${W - 40} 300 ${W - 70} 620M${W - 140} 60Q${W - 110} 300 ${W - 140} 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <rect x="0" y="60" width="${W}" height="${FEET - 60}" fill="#05030a" opacity=".35"/>
    <rect x="360" y="86" width="880" height="360" rx="10" fill="var(--screen)" stroke="var(--gold)" stroke-width="10"/>
    <g transform="translate(800 70)"><rect x="-26" y="-14" width="52" height="24" rx="6" fill="var(--ink)" stroke="var(--gold)" stroke-width="3"/><circle cx="0" cy="12" r="9" fill="var(--lamp)"/></g>
    <g class="beam" opacity=".45"><path d="M800 84L420 ${FEET}H1180Z" fill="url(#beam9)"/></g>






    <text class="ttl" x="800" y="160" text-anchor="middle" font-size="48" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">Four rooms, one building</text>
    <text class="sub2" x="800" y="202" text-anchor="middle" font-size="26" fill="var(--curtain-dk)" font-family="${mono}" opacity="0">a modular monolith</text>
    <g class="roof" opacity="0"><path d="M445 250L800 224L1155 250Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/></g>
    <g class="fnd" opacity="0"><rect x="440" y="334" width="720" height="20" rx="4" fill="#6b5a8e" stroke="var(--ink)" stroke-width="4"/><text x="800" y="349" text-anchor="middle" font-size="14" fill="var(--cream)" font-family="${mono}">one app, one deploy</text></g>
    <g transform="translate(530 292)"><g class="rm rm0" opacity="0"><rect x="-75" y="-42" width="150" height="84" rx="6" fill="#f4efe4" stroke="var(--ink)" stroke-width="5"/>
      <text y="-14" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">identity</text></g></g>
    <g transform="translate(710 292)"><g class="rm rm1" opacity="0"><rect x="-75" y="-42" width="150" height="84" rx="6" fill="#f4efe4" stroke="var(--ink)" stroke-width="5"/>
      <text y="-14" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">projects</text></g></g>
    <g transform="translate(890 292)"><g class="rm rm2" opacity="0"><rect x="-75" y="-42" width="150" height="84" rx="6" fill="#f4efe4" stroke="var(--ink)" stroke-width="5"/>
      <text y="-14" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">deploys</text></g></g>
    <g transform="translate(1070 292)"><g class="rm rm3" opacity="0"><rect x="-75" y="-42" width="150" height="84" rx="6" fill="#f4efe4" stroke="var(--ink)" stroke-width="5"/>
      <text y="-14" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">hosting</text></g></g>
    <rect class="h h0" x="609" y="282" width="22" height="28" rx="3" fill="#ffd876" stroke="var(--ink)" stroke-width="3" opacity="0"/>
    <rect class="h h1" x="789" y="282" width="22" height="28" rx="3" fill="#ffd876" stroke="var(--ink)" stroke-width="3" opacity="0"/>
    <rect class="h h2" x="969" y="282" width="22" height="28" rx="3" fill="#ffd876" stroke="var(--ink)" stroke-width="3" opacity="0"/>
    <rect class="wl wl0" x="633" y="250" width="6" height="84" fill="var(--rec)" opacity="0"/>
    <rect class="wl wl1" x="993" y="250" width="6" height="84" fill="var(--rec)" opacity="0"/>
    <g transform="translate(530 304)"><g class="lt" opacity="0"><rect x="-13" y="-9" width="26" height="18" rx="2" fill="#fff" stroke="var(--ink)" stroke-width="3"/><path d="M-13 -9L0 2L13 -9" stroke="var(--ink)" stroke-width="2.5" fill="none"/></g></g>
    <g transform="translate(470 352)"><g class="sabw" opacity="0"><g class="sab"><g transform="translate(${-SAB.w * sk / 2} ${-72}) scale(${sk})">${SAB.svg}</g>
      <g class="crow" opacity="0"><g transform="scale(.6)"><path d="M24 -44L80 -62Q92 -66 94 -54" stroke="var(--ink)" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 -44L80 -62Q92 -66 94 -54" stroke="#b9c0c8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g></g></g></g>
    <g class="chip chipA" opacity="0"><rect x="540" y="398" width="520" height="40" rx="20" fill="var(--ink)"/><text class="ctx" x="800" y="426" text-anchor="middle" font-size="24" fill="var(--lamp)" font-family="${mono}">no root, no Docker socket</text></g>
    <rect x="0" y="${FEET}" width="${W}" height="30" fill="#0c0814"/>
    ${seatX.map((x, i) => seat(x, i)).join('')}
    <g transform="translate(${HK} ${FEET})"><ellipse rx="80" ry="10" fill="#000" opacity=".4" cy="6"/><g class="hkw"><g class="hkg"></g></g></g>
    <g class="bubble" opacity="0" transform="translate(34 250)"><path d="M0 0H250Q266 0 266 16V64Q266 80 250 80H236L218 112L196 80H16Q0 80 0 64V16Q0 0 16 0Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      <text class="btxt" x="133" y="55" text-anchor="middle" font-size="30" fill="var(--curtain)" font-family="Space Grotesk,Inter,sans-serif">One building!</text></g>
    ${Rec.svg(9, 17, 'BAP: MODULAR MONOLITH')}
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
  const hk = q('.hkw'), bub = q('.bubble'), btxt = q('.btxt'), ctx = q('.ctx'), chip = q('.chipA');
  const say = (txt, t, until) => {
    tl.set(btxt, { textContent: txt }, t);
    tl.fromTo(bub, { opacity: 0, scale: .6, svgOrigin: '250 330' }, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(2.5)', immediateRender: false }, t);
    tl.to(bub, { opacity: 0, duration: .25 }, until);
  };
  const cap = (txt, t, until) => {
    tl.set(ctx, { textContent: txt }, t);
    tl.fromTo(chip, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .35, ease: 'back.out(2)', immediateRender: false }, t);
    tl.to(chip, { opacity: 0, duration: .25 }, until);
  };
  gsap.set(hk, { opacity: 0 });
  gsap.set(hkr, { attr: { 'data-mood': 'happy' } });
  seatX.forEach((x, i) => tl.to(q('.sx' + i + ' .sp'), { opacity: 1, duration: .3 }, .2 + i * .12));
  tl.fromTo(q('.ttl'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(2)', immediateRender: false }, .3);
  tl.to(q('.sub2'), { opacity: 1, duration: .4 }, 1.0);
  Move.drop(tl, hk, { at: .5, from: 280 });
  say('One building!', 1.4, 3.0);
  tl.fromTo(q('.sx1'), { y: 0 }, { y: -14, duration: .14, yoyo: true, repeat: 3, ease: 'sine.out', immediateRender: false }, 1.6);
  /* gebouw */
  tl.to(q('.fnd'), { opacity: 1, duration: .3 }, 3.4);
  [0, 1, 2, 3].forEach(i => tl.fromTo(q('.rm' + i), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .35, ease: 'back.out(2)', immediateRender: false }, 3.7 + i * .3));
  tl.fromTo(q('.roof'), { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: .4, ease: 'back.out(2)', immediateRender: false }, 4.9);
  [0, 1, 2].forEach(i => tl.to(q('.h' + i), { opacity: 1, duration: .2 }, 5.3 + i * .1));
  cap('one building, four rooms', 5.4, 7.6);
  /* saboteur prikt in de muur */
  const sab = q('.sab'), sabw = q('.sabw'), crow = q('.crow');
  tl.to(sabw, { opacity: 1, duration: .2 }, 7.8);
  const poke = (px, t, wl) => {
    tl.to(sab, { x: px, duration: .7, ease: 'power2.inOut' }, t);
    tl.set(crow, { opacity: 1 }, t + .7);
    tl.fromTo(sab, { rotation: 0 }, { rotation: 7, transformOrigin: '50% 100%', duration: .12, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, t + .8);
    tl.fromTo(q('.wl' + wl), { opacity: 0 }, { opacity: 1, duration: .1, yoyo: true, repeat: 3, immediateRender: false }, t + .9);
    tl.set(crow, { opacity: 0 }, t + 1.5);
  };
  poke(110, 8.0, 0);
  cap('no peeking through the wall', 8.6, 11.0);
  poke(490, 9.6, 1);
  tl.to(sabw, { opacity: 0, duration: .3 }, 11.4);
  /* briefje via de loketten */
  const lt = q('.lt');
  tl.to(lt, { opacity: 1, duration: .2 }, 11.6);
  [[0, 12.0], [1, 13.0], [2, 14.0]].forEach(([i, t]) => {
    tl.to(lt, { x: 180 * (i + 1), duration: .9, ease: 'power1.inOut' }, t);
    tl.set(q('.h' + i), { attr: { fill: '#ffffff' } }, t + .4);
    tl.set(q('.h' + i), { attr: { fill: '#ffd876' } }, t + .8);
  });
  cap('rooms talk through a hatch', 11.8, 14.6);
  cap('an outline: the plan on paper', 15.0, 17.4);
  say('Clean rooms!', 17.2, 19.6);
  seatX.forEach((x, i) => tl.fromTo(q('.sx' + i), { y: 0 }, { y: -12, duration: .14, yoyo: true, repeat: 3, ease: 'sine.out', immediateRender: false }, 17.4 + i * .15));
  Move.hop(tl, hk, { at: 17.3, height: 38, times: 2 });
  Rec.blink(addLoop, sc);
  Rec.play(tl, sc, .2, 21);
};
