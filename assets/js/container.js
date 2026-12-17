/* Slide 3: What is a container? Drie geluiddichte sets op het doek: deuren open, deuren dicht met "on air",
   geluid botst tegen de muur ("no neighbours"), alleen waar nodig een kabel naar buiten (build heeft internet nodig). */
window.CUSTOM.container = (tl, sc, addLoop) => {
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
  const SX = [540, 800, 1040], SY = 292;
  /* een set: wand, figuurtje met iets te doen, deur met "on air" en een lampje */
  const props = [
    `<g class="prop"><circle cx="-8" cy="14" r="9" fill="var(--ink)"/><path d="M1 14V-22L22 -14" stroke="var(--ink)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    `<g class="prop"><rect x="-26" y="-22" width="40" height="18" rx="3" fill="var(--ink)"/><path d="M-6 -4V24" stroke="var(--ink)" stroke-width="8" stroke-linecap="round"/></g>`,
    `<g class="prop"><circle cx="-20" cy="0" r="7" fill="var(--ink)"/><circle cx="0" cy="0" r="7" fill="var(--ink)"/><circle cx="20" cy="0" r="7" fill="var(--ink)"/></g>`];
  const set = (x, label, i) => `<g transform="translate(${x} ${SY})"><g class="cs cs${i}" opacity="0">
      <rect x="-75" y="-60" width="150" height="120" rx="14" fill="#f4efe4" stroke="var(--ink)" stroke-width="6"/>
      <g transform="translate(0 4)">${props[i]}</g>
      <g class="door" style="transform-origin:-69px 0px"><rect x="-69" y="-54" width="138" height="108" rx="10" fill="#2a1f45" stroke="var(--ink)" stroke-width="4"/>
        <text x="0" y="8" text-anchor="middle" font-size="24" fill="var(--cream)" font-family="JetBrains Mono,monospace">ON AIR</text></g>
      <circle class="lamp" cx="56" cy="-42" r="8" fill="#6b6478" stroke="var(--ink)" stroke-width="3"/>
      <text x="0" y="98" text-anchor="middle" font-size="28" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif">${label}</text></g></g>`;

  sc.querySelector('.art').innerHTML = `<svg viewBox="0 -28 ${W} ${H + 28}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="beam3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd876" stop-opacity=".4"/><stop offset="1" stop-color="#ffd876" stop-opacity="0"/></linearGradient></defs>
    <rect x="0" y="60" width="${W}" height="${H}" fill="var(--night)"/>
    <path d="M0 60H250Q200 200 236 340Q200 460 250 620H0Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M70 60Q40 300 70 620M140 60Q110 300 140 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <path d="M${W} 60H${W - 250}Q${W - 200} 200 ${W - 236} 340Q${W - 200} 460 ${W - 250} 620H${W}Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M${W - 70} 60Q${W - 40} 300 ${W - 70} 620M${W - 140} 60Q${W - 110} 300 ${W - 140} 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <rect x="0" y="60" width="${W}" height="${FEET - 60}" fill="#05030a" opacity=".35"/>
    <rect x="360" y="86" width="880" height="360" rx="10" fill="var(--screen)" stroke="var(--gold)" stroke-width="10"/>
    <g transform="translate(800 70)"><rect x="-26" y="-14" width="52" height="24" rx="6" fill="var(--ink)" stroke="var(--gold)" stroke-width="3"/><circle cx="0" cy="12" r="9" fill="var(--lamp)"/></g>
    <g class="beam" opacity=".45"><path d="M800 84L420 ${FEET}H1180Z" fill="url(#beam3)"/></g>
    <text class="ttl" x="800" y="160" text-anchor="middle" font-size="58" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">What is a container?</text>
    <text class="sub2" x="800" y="202" text-anchor="middle" font-size="26" fill="var(--curtain-dk)" font-family="JetBrains Mono,monospace" opacity="0">a closed box on our machine</text>
    ${SX.map((x, i) => set(x, ['app A', 'app B', 'app C'][i], i)).join('')}
    <g class="wave" opacity="0"><g transform="translate(622 ${SY})"><path d="M0 -18Q12 0 0 18" stroke="var(--curtain)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M16 -28Q34 0 16 28" stroke="var(--curtain)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M32 -38Q56 0 32 38" stroke="var(--curtain)" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>
    <g class="xmark" opacity="0" transform="translate(675 ${SY})"><path d="M-13 -13L13 13M13 -13L-13 13" stroke="var(--rec)" stroke-width="8" stroke-linecap="round"/></g>
    <path class="cable" d="M1115 ${SY}H1160" stroke="var(--ink)" stroke-width="6" stroke-dasharray="4 8" stroke-linecap="round" opacity="0"/>
    <g class="net" opacity="0" transform="translate(1190 ${SY})"><circle r="24" fill="#7fd0cc" stroke="var(--ink)" stroke-width="5"/><ellipse rx="10" ry="24" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M-24 0H24" stroke="var(--ink)" stroke-width="3"/></g>
    <g class="chip chipA" opacity="0"><rect x="600" y="398" width="400" height="40" rx="20" fill="var(--ink)"/><text x="800" y="426" text-anchor="middle" font-size="24" fill="var(--lamp)" font-family="JetBrains Mono,monospace">no neighbours</text></g>
    <g class="chip chipB" opacity="0"><rect x="520" y="398" width="560" height="40" rx="20" fill="var(--curtain)"/><text x="800" y="426" text-anchor="middle" font-size="23" fill="var(--cream)" font-family="JetBrains Mono,monospace">internet: only where needed</text></g>
    <g transform="translate(1490 ${FEET - 6})"><g class="peek" opacity="0"><g transform="translate(-48 -96) scale(${96 / CAST.saboteur.h})">${CAST.saboteur.svg}</g></g></g>
    <rect x="0" y="${FEET}" width="${W}" height="30" fill="#0c0814"/>
    ${seatX.map((x, i) => seat(x, i)).join('')}
    <g transform="translate(${HK} ${FEET})"><ellipse rx="80" ry="10" fill="#000" opacity=".4" cy="6"/><g class="hkw"><g class="hkg"></g></g></g>
    <g class="bubble" opacity="0" transform="translate(34 250)"><path d="M0 0H250Q266 0 266 16V64Q266 80 250 80H236L218 112L196 80H16Q0 80 0 64V16Q0 0 16 0Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      <text class="btxt" x="133" y="55" text-anchor="middle" font-size="30" fill="var(--curtain)" font-family="Space Grotesk,Inter,sans-serif">Quiet on set!</text></g>
    ${Rec.svg(3, 17, 'WHAT IS A CONTAINER')}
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
  const hk = q('.hkw'), bub = q('.bubble'), btxt = q('.btxt');
  const say = (txt, t, until) => {
    tl.set(btxt, { textContent: txt }, t);
    tl.fromTo(bub, { opacity: 0, scale: .6, svgOrigin: '250 330' }, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(2.5)' }, t);
    tl.to(bub, { opacity: 0, duration: .25 }, until);
  };

  gsap.set(hk, { opacity: 0 });
  gsap.set(hkr, { attr: { 'data-mood': 'happy' } });
  gsap.set(all('.door'), { scaleX: 0 });

  /* 1 bezoekers, titel, Hakkochi */
  seatX.forEach((x, i) => tl.to(q('.sx' + i + ' .sp'), { opacity: 1, duration: .3 }, .2 + i * .12));
  tl.fromTo(q('.ttl'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(2)' }, .3);
  tl.to(q('.sub2'), { opacity: 1, duration: .4 }, 1.0);
  Move.drop(tl, hk, { at: .5, from: 280 });
  say('Quiet on set!', 1.4, 3.2);
  /* 2 drie sets schuiven in beeld, de figuurtjes werken */
  [0, 1, 2].forEach(i => {
    tl.fromTo(q('.cs' + i), { opacity: 0, scale: .6, svgOrigin: `${SX[i]} ${SY}` }, { opacity: 1, scale: 1, duration: .4, ease: 'back.out(2)' }, 1.6 + i * .35);
    tl.fromTo(q('.cs' + i + ' .prop'), { y: 0 }, { y: -6, duration: .22, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 2.1 + i * .2);
  });
  /* 3 deuren dicht, lampjes rood */
  [0, 1, 2].forEach(i => {
    const t = 3.6 + i * .35;
    tl.to(q('.cs' + i + ' .door'), { scaleX: 1, duration: .3, ease: 'power3.in' }, t);
    tl.to(q('.cs' + i + ' .lamp'), { fill: '#ff4d4d', duration: .15 }, t + .3);
    tl.fromTo(q('.cs' + i), { y: 0 }, { y: 4, duration: .06, yoyo: true, repeat: 1 }, t + .3);
  });
  tl.set(hkr, { attr: { 'data-mood': 'wow' } }, 4.6);
  /* 4 geluid uit A botst tegen de muur van B */
  tl.set(q('.wave'), { opacity: 1 }, 5.2);
  tl.fromTo(q('.wave'), { x: 0, opacity: .9, immediateRender: false }, { x: 40, opacity: 0, duration: .7, ease: 'power1.out', immediateRender: false }, 5.2);
  tl.fromTo(q('.xmark'), { opacity: 0, scale: .3, svgOrigin: `675 ${SY}` }, { opacity: 1, scale: 1, duration: .25, ease: 'back.out(3)' }, 5.7);
  tl.fromTo(q('.chipA'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .45, ease: 'back.out(2)' }, 5.9);
  tl.set(hkr, { attr: { 'data-mood': 'happy' } }, 6.2);
  say('Closed doors.', 5.6, 7.6);
  /* 5 uitzondering: een kabel naar buiten voor wat internet nodig heeft */
  tl.to(q('.chipA'), { opacity: 0, duration: .3 }, 8.0);
  tl.to(q('.xmark'), { opacity: 0, duration: .3 }, 8.0);
  tl.to(q('.cable'), { opacity: 1, duration: .25 }, 8.3);
  tl.fromTo(q('.net'), { opacity: 0, scale: .2, svgOrigin: `1190 ${SY}` }, { opacity: 1, scale: 1, duration: .45, ease: 'back.out(2.4)' }, 8.5);
  tl.fromTo(q('.chipB'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .45, ease: 'back.out(2)' }, 8.8);
  /* 6 de bezoekers knikken, Hakkochi steekt zijn duim op */
  say('Perfect. Cut!', 9.8, 11.6);
  seatX.forEach((x, i) => tl.fromTo(q('.sx' + i), { y: 0 }, { y: -12, duration: .14, yoyo: true, repeat: 3, ease: 'sine.out' }, 10 + i * .15));
  Move.hop(tl, hk, { at: 9.9, height: 38, times: 2 });
  /* 7 de saboteur blijft buiten de set */
  tl.fromTo(q('.peek'), { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: .5, ease: 'back.out(1.6)' }, 11.8);
  tl.to(q('.peek'), { rotation: -6, transformOrigin: '50% 100%', duration: .25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 12.4);
  Rec.blink(addLoop, sc);
  Rec.play(tl, sc, .2, 14);
};
