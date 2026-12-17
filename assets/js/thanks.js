/* Slide 17: thanks (closing slide, curtain falls). */
window.CUSTOM.thanks = (tl, sc, addLoop) => {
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
    <defs><linearGradient id="beam17" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd876" stop-opacity=".4"/><stop offset="1" stop-color="#ffd876" stop-opacity="0"/></linearGradient></defs>
    <rect x="0" y="60" width="${W}" height="${H}" fill="var(--night)"/>
    <path d="M0 60H250Q200 200 236 340Q200 460 250 620H0Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M70 60Q40 300 70 620M140 60Q110 300 140 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <path d="M${W} 60H${W - 250}Q${W - 200} 200 ${W - 236} 340Q${W - 200} 460 ${W - 250} 620H${W}Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M${W - 70} 60Q${W - 40} 300 ${W - 70} 620M${W - 140} 60Q${W - 110} 300 ${W - 140} 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <rect x="0" y="60" width="${W}" height="${FEET - 60}" fill="#05030a" opacity=".35"/>
    <rect x="360" y="86" width="880" height="360" rx="10" fill="var(--screen)" stroke="var(--gold)" stroke-width="10"/>
    <g transform="translate(800 70)"><rect x="-26" y="-14" width="52" height="24" rx="6" fill="var(--ink)" stroke="var(--gold)" stroke-width="3"/><circle cx="0" cy="12" r="9" fill="var(--lamp)"/></g>
    <g class="beam" opacity=".45"><path d="M800 84L420 ${FEET}H1180Z" fill="url(#beam17)"/></g>






    <text class="ttl" x="800" y="170" text-anchor="middle" font-size="68" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">Thank you!</text>
    <text class="sub2" x="800" y="212" text-anchor="middle" font-size="26" fill="var(--curtain-dk)" font-family="${mono}" opacity="0">four topics, one product</text>
    <g transform="translate(540 292)"><g class="rl rl0" opacity="0"><circle r="46" fill="#2a2140" stroke="var(--ink)" stroke-width="5"/><circle r="9" fill="#f4efe4"/>
      <circle cx="0" cy="-26" r="9" fill="#f4efe4"/><circle cx="25" cy="14" r="9" fill="#f4efe4"/><circle cx="-25" cy="14" r="9" fill="#f4efe4"/></g>
      <text y="72" text-anchor="middle" class="lb" opacity="0" font-size="16" fill="var(--ink)" font-family="${mono}">build isolation</text>
      <text y="95" text-anchor="middle" class="lb" opacity="0" font-size="16" fill="var(--curtain-dk)" font-family="${mono}">Jonas</text></g>
    <g transform="translate(713 292)"><g class="rl rl1" opacity="0"><circle r="46" fill="#2a2140" stroke="var(--ink)" stroke-width="5"/><circle r="9" fill="#f4efe4"/>
      <circle cx="0" cy="-26" r="9" fill="#f4efe4"/><circle cx="25" cy="14" r="9" fill="#f4efe4"/><circle cx="-25" cy="14" r="9" fill="#f4efe4"/></g>
      <text y="72" text-anchor="middle" class="lb" opacity="0" font-size="16" fill="var(--ink)" font-family="${mono}">crash recovery</text>
      <text y="95" text-anchor="middle" class="lb" opacity="0" font-size="16" fill="var(--curtain-dk)" font-family="${mono}">Season</text></g>
    <g transform="translate(886 292)"><g class="rl rl2" opacity="0"><circle r="46" fill="#2a2140" stroke="var(--ink)" stroke-width="5"/><circle r="9" fill="#f4efe4"/>
      <circle cx="0" cy="-26" r="9" fill="#f4efe4"/><circle cx="25" cy="14" r="9" fill="#f4efe4"/><circle cx="-25" cy="14" r="9" fill="#f4efe4"/></g>
      <text y="72" text-anchor="middle" class="lb" opacity="0" font-size="16" fill="var(--ink)" font-family="${mono}">modular monolith</text>
      <text y="95" text-anchor="middle" class="lb" opacity="0" font-size="16" fill="var(--curtain-dk)" font-family="${mono}">Levent</text></g>
    <g transform="translate(1059 292)"><g class="rl rl3" opacity="0"><circle r="46" fill="#2a2140" stroke="var(--ink)" stroke-width="5"/><circle r="9" fill="#f4efe4"/>
      <circle cx="0" cy="-26" r="9" fill="#f4efe4"/><circle cx="25" cy="14" r="9" fill="#f4efe4"/><circle cx="-25" cy="14" r="9" fill="#f4efe4"/></g>
      <text y="72" text-anchor="middle" class="lb" opacity="0" font-size="16" fill="var(--ink)" font-family="${mono}">routing</text>
      <text y="95" text-anchor="middle" class="lb" opacity="0" font-size="16" fill="var(--curtain-dk)" font-family="${mono}">Victoria</text></g>
    <g transform="translate(781 100)"><rect class="cf cf0" x="-6" y="-4" width="12" height="8" rx="2" fill="#ffd876" opacity="0"/></g>
    <g transform="translate(604 100)"><rect class="cf cf1" x="-6" y="-4" width="12" height="8" rx="2" fill="#e8445a" opacity="0"/></g>
    <g transform="translate(854 100)"><rect class="cf cf2" x="-6" y="-4" width="12" height="8" rx="2" fill="#3ecf7a" opacity="0"/></g>
    <g transform="translate(1116 100)"><rect class="cf cf3" x="-6" y="-4" width="12" height="8" rx="2" fill="#6fb4ff" opacity="0"/></g>
    <g transform="translate(499 100)"><rect class="cf cf4" x="-6" y="-4" width="12" height="8" rx="2" fill="#c58bff" opacity="0"/></g>
    <g transform="translate(524 100)"><rect class="cf cf5" x="-6" y="-4" width="12" height="8" rx="2" fill="#ffd876" opacity="0"/></g>
    <g transform="translate(998 100)"><rect class="cf cf6" x="-6" y="-4" width="12" height="8" rx="2" fill="#e8445a" opacity="0"/></g>
    <g transform="translate(546 100)"><rect class="cf cf7" x="-6" y="-4" width="12" height="8" rx="2" fill="#3ecf7a" opacity="0"/></g>
    <g transform="translate(824 100)"><rect class="cf cf8" x="-6" y="-4" width="12" height="8" rx="2" fill="#6fb4ff" opacity="0"/></g>
    <g transform="translate(1046 100)"><rect class="cf cf9" x="-6" y="-4" width="12" height="8" rx="2" fill="#c58bff" opacity="0"/></g>
    <g transform="translate(509 100)"><rect class="cf cf10" x="-6" y="-4" width="12" height="8" rx="2" fill="#ffd876" opacity="0"/></g>
    <g transform="translate(969 100)"><rect class="cf cf11" x="-6" y="-4" width="12" height="8" rx="2" fill="#e8445a" opacity="0"/></g>
    <g transform="translate(669 100)"><rect class="cf cf12" x="-6" y="-4" width="12" height="8" rx="2" fill="#3ecf7a" opacity="0"/></g>
    <g transform="translate(488 100)"><rect class="cf cf13" x="-6" y="-4" width="12" height="8" rx="2" fill="#6fb4ff" opacity="0"/></g>
    <g transform="translate(538 100)"><rect class="cf cf14" x="-6" y="-4" width="12" height="8" rx="2" fill="#c58bff" opacity="0"/></g>
    <g transform="translate(894 100)"><rect class="cf cf15" x="-6" y="-4" width="12" height="8" rx="2" fill="#ffd876" opacity="0"/></g>
    <g transform="translate(878 100)"><rect class="cf cf16" x="-6" y="-4" width="12" height="8" rx="2" fill="#e8445a" opacity="0"/></g>
    <g transform="translate(521 100)"><rect class="cf cf17" x="-6" y="-4" width="12" height="8" rx="2" fill="#3ecf7a" opacity="0"/></g>
    <g transform="translate(696 100)"><rect class="cf cf18" x="-6" y="-4" width="12" height="8" rx="2" fill="#6fb4ff" opacity="0"/></g>
    <g transform="translate(542 100)"><rect class="cf cf19" x="-6" y="-4" width="12" height="8" rx="2" fill="#c58bff" opacity="0"/></g>
    <g transform="translate(1014 100)"><rect class="cf cf20" x="-6" y="-4" width="12" height="8" rx="2" fill="#ffd876" opacity="0"/></g>
    <g transform="translate(884 100)"><rect class="cf cf21" x="-6" y="-4" width="12" height="8" rx="2" fill="#e8445a" opacity="0"/></g>
    <g transform="translate(510 100)"><rect class="cf cf22" x="-6" y="-4" width="12" height="8" rx="2" fill="#3ecf7a" opacity="0"/></g>
    <g transform="translate(1029 100)"><rect class="cf cf23" x="-6" y="-4" width="12" height="8" rx="2" fill="#6fb4ff" opacity="0"/></g>
    <g transform="translate(576 100)"><rect class="cf cf24" x="-6" y="-4" width="12" height="8" rx="2" fill="#c58bff" opacity="0"/></g>
    <g transform="translate(678 100)"><rect class="cf cf25" x="-6" y="-4" width="12" height="8" rx="2" fill="#ffd876" opacity="0"/></g>
    <g transform="translate(1095 100)"><rect class="cf cf26" x="-6" y="-4" width="12" height="8" rx="2" fill="#e8445a" opacity="0"/></g>
    <g transform="translate(1092 100)"><rect class="cf cf27" x="-6" y="-4" width="12" height="8" rx="2" fill="#3ecf7a" opacity="0"/></g>
    <g transform="translate(1046 100)"><rect class="cf cf28" x="-6" y="-4" width="12" height="8" rx="2" fill="#6fb4ff" opacity="0"/></g>
    <g transform="translate(513 100)"><rect class="cf cf29" x="-6" y="-4" width="12" height="8" rx="2" fill="#c58bff" opacity="0"/></g>
    <rect class="cl" x="108" y="90" width="692" height="486" fill="#7a1530" stroke="var(--ink)" stroke-width="5"/>
    <rect class="cr" x="800" y="90" width="692" height="486" fill="#7a1530" stroke="var(--ink)" stroke-width="5"/>
    <text class="end" x="800" y="350" text-anchor="middle" font-size="64" fill="var(--gold)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">THE END</text>
    <g class="chip chipA" opacity="0"><rect x="540" y="398" width="520" height="40" rx="20" fill="var(--ink)"/><text class="ctx" x="800" y="426" text-anchor="middle" font-size="24" fill="var(--lamp)" font-family="${mono}">no root, no Docker socket</text></g>
    <rect x="0" y="${FEET}" width="${W}" height="30" fill="#0c0814"/>
    ${seatX.map((x, i) => seat(x, i)).join('')}
    <g transform="translate(${HK} ${FEET})"><ellipse rx="80" ry="10" fill="#000" opacity=".4" cy="6"/><g class="hkw"><g class="hkg"></g></g></g>
    <g class="bubble" opacity="0" transform="translate(34 250)"><path d="M0 0H250Q266 0 266 16V64Q266 80 250 80H236L218 112L196 80H16Q0 80 0 64V16Q0 0 16 0Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      <text class="btxt" x="133" y="55" text-anchor="middle" font-size="30" fill="var(--curtain)" font-family="Space Grotesk,Inter,sans-serif">That&apos;s a wrap!</text></g>
    ${Rec.svg(17, 17, 'THE END')}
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
  gsap.set(q('.cl'), { scaleX: 0, svgOrigin: '108 0' }); gsap.set(q('.cr'), { scaleX: 0, svgOrigin: '1492 0' });
  seatX.forEach((x, i) => tl.to(q('.sx' + i + ' .sp'), { opacity: 1, duration: .3 }, .2 + i * .12));
  Move.drop(tl, hk, { at: .5, from: 280 });
  say("That's a wrap!", 1.4, 3.2);
  tl.fromTo(q('.ttl'), { opacity: 0, y: 14, scale: .8, svgOrigin: '800 170' }, { opacity: 1, y: 0, scale: 1, duration: .6, ease: 'back.out(3)', immediateRender: false }, 3.0);
  tl.to(q('.sub2'), { opacity: 1, duration: .4 }, 3.8);
  [0, 1, 2, 3].forEach(i => {
    tl.fromTo(q('.rl' + i), { opacity: 0, scale: .2, svgOrigin: '0 0' }, { opacity: 1, scale: 1, duration: .45, ease: 'back.out(2.5)', immediateRender: false }, 4.4 + i * .3);
    tl.to(q('.rl' + i), { rotation: 360, duration: 6, ease: 'none', svgOrigin: '0 0' }, 4.8 + i * .3);
  });
  tl.to(sc.querySelectorAll('.lb'), { opacity: 1, duration: .4 }, 5.0);
  /* confetti */
  for (let i = 0; i < 30; i++) {
    const c = q('.cf' + i), t = 5.8 + i * .22;
    tl.fromTo(c, { y: 0, x: 0, rotation: 0, opacity: 1 }, { y: 400 + (i % 5) * 20, x: ((i * 37) % 120) - 60, rotation: 540, duration: 2.4, ease: 'power1.in', immediateRender: false }, t);
    tl.to(c, { opacity: 0, duration: .3 }, t + 2.1);
  }
  cap('four topics, one product', 5.4, 8.0);
  cap('every question is welcome', 8.4, 11.2);
  seatX.forEach((x, i) => {
    tl.fromTo(q('.sx' + i), { y: 0 }, { y: -16, duration: .16, yoyo: true, repeat: 7, ease: 'sine.out', immediateRender: false }, 6.0 + i * .12);
  });
  Move.hop(tl, hk, { at: 6.2, height: 44, times: 4 });
  say('Questions?', 11.4, 14.0);
  cap('see you at the premiere', 14.4, 17.0);
  /* doek valt */
  tl.to(q('.cl'), { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 17.4);
  tl.to(q('.cr'), { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 17.4);
  tl.to(q('.end'), { opacity: 1, duration: .5 }, 18.9);
  Rec.blink(addLoop, sc);
  Rec.play(tl, sc, .2, 21);
};
