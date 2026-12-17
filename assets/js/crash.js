/* Slide 7: BAP Season, crash recovery (what if the power cuts out?). */
window.CUSTOM.crash = (tl, sc, addLoop) => {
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
  const SAB = CAST.saboteur, sk = 96 / SAB.h;
  sc.querySelector('.art').innerHTML = `<svg viewBox="0 -28 ${W} ${H + 28}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="beam7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd876" stop-opacity=".4"/><stop offset="1" stop-color="#ffd876" stop-opacity="0"/></linearGradient></defs>
    <rect x="0" y="60" width="${W}" height="${H}" fill="var(--night)"/>
    <path d="M0 60H250Q200 200 236 340Q200 460 250 620H0Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M70 60Q40 300 70 620M140 60Q110 300 140 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <path d="M${W} 60H${W - 250}Q${W - 200} 200 ${W - 236} 340Q${W - 200} 460 ${W - 250} 620H${W}Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M${W - 70} 60Q${W - 40} 300 ${W - 70} 620M${W - 140} 60Q${W - 110} 300 ${W - 140} 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <rect x="0" y="60" width="${W}" height="${FEET - 60}" fill="#05030a" opacity=".35"/>
    <rect x="360" y="86" width="880" height="360" rx="10" fill="var(--screen)" stroke="var(--gold)" stroke-width="10"/>
    <g transform="translate(800 70)"><rect x="-26" y="-14" width="52" height="24" rx="6" fill="var(--ink)" stroke="var(--gold)" stroke-width="3"/><circle cx="0" cy="12" r="9" fill="var(--lamp)"/></g>
    <g class="beam" opacity=".45"><path d="M800 84L420 ${FEET}H1180Z" fill="url(#beam7)"/></g>






    <text class="ttl" x="800" y="160" text-anchor="middle" font-size="48" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">What if the power cuts out?</text>
    <text class="sub2" x="800" y="202" text-anchor="middle" font-size="26" fill="var(--curtain-dk)" font-family="${mono}" opacity="0">just build, just deploy</text>
    <path class="stk" d="M610 195H990" stroke="var(--rec)" stroke-width="5" stroke-linecap="round" opacity="0"/>
    <rect x="440" y="338" width="780" height="18" rx="4" fill="#6b5a8e" stroke="var(--ink)" stroke-width="4"/>
    <g transform="translate(540 270)"><g class="st st0"><rect x="-60" y="-34" width="120" height="68" rx="10" fill="#f4efe4" stroke="var(--ink)" stroke-width="5"/>
      <text y="9" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">clone</text>
      <circle class="lamp0" cx="44" cy="-20" r="7" fill="#ffd876" stroke="var(--ink)" stroke-width="3"/>
      <path class="ck ck0" d="M-48 -22L-40 -14L-26 -30" stroke="#3ecf7a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
      <text class="bang" x="-44" y="-8" text-anchor="middle" font-size="40" fill="var(--rec)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">!</text></g></g>\n    <g transform="translate(740 270)"><g class="st st1"><rect x="-60" y="-34" width="120" height="68" rx="10" fill="#f4efe4" stroke="var(--ink)" stroke-width="5"/>
      <text y="9" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">build</text>
      <circle class="lamp1" cx="44" cy="-20" r="7" fill="#ffd876" stroke="var(--ink)" stroke-width="3"/>
      <path class="ck ck1" d="M-48 -22L-40 -14L-26 -30" stroke="#3ecf7a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
      <text class="bang" x="-44" y="-8" text-anchor="middle" font-size="40" fill="var(--rec)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">!</text></g></g>\n    <g transform="translate(940 270)"><g class="st st2"><rect x="-60" y="-34" width="120" height="68" rx="10" fill="#f4efe4" stroke="var(--ink)" stroke-width="5"/>
      <text y="9" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">copy</text>
      <circle class="lamp2" cx="44" cy="-20" r="7" fill="#ffd876" stroke="var(--ink)" stroke-width="3"/>
      <path class="ck ck2" d="M-48 -22L-40 -14L-26 -30" stroke="#3ecf7a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
      <text class="bang" x="-44" y="-8" text-anchor="middle" font-size="40" fill="var(--rec)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">!</text></g></g>\n    <g transform="translate(1140 270)"><g class="st st3"><rect x="-60" y="-34" width="120" height="68" rx="10" fill="#f4efe4" stroke="var(--ink)" stroke-width="5"/>
      <text y="9" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">go live</text>
      <circle class="lamp3" cx="44" cy="-20" r="7" fill="#ffd876" stroke="var(--ink)" stroke-width="3"/>
      <path class="ck ck3" d="M-48 -22L-40 -14L-26 -30" stroke="#3ecf7a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
      <text class="bang" x="-44" y="-8" text-anchor="middle" font-size="40" fill="var(--rec)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">!</text></g></g>
    <g transform="translate(440 321)"><g class="pk"><rect x="-17" y="-17" width="34" height="34" rx="5" fill="var(--gold)" stroke="var(--ink)" stroke-width="4"/><path d="M-17 -4H17" stroke="var(--ink)" stroke-width="3"/></g></g>
    <rect class="dark" x="360" y="86" width="880" height="360" rx="10" fill="#05030a" opacity="0"/>
    <g class="chip chipA" opacity="0"><rect x="540" y="398" width="520" height="40" rx="20" fill="var(--ink)"/><text class="ctx" x="800" y="426" text-anchor="middle" font-size="24" fill="var(--lamp)" font-family="${mono}">no root, no Docker socket</text></g>
    <rect x="0" y="${FEET}" width="${W}" height="30" fill="#0c0814"/>
    ${seatX.map((x, i) => seat(x, i)).join('')}
    <g transform="translate(${HK} ${FEET})"><ellipse rx="80" ry="10" fill="#000" opacity=".4" cy="6"/><g class="hkw"><g class="hkg"></g></g></g>
    <g class="bubble" opacity="0" transform="translate(34 250)"><path d="M0 0H250Q266 0 266 16V64Q266 80 250 80H236L218 112L196 80H16Q0 80 0 64V16Q0 0 16 0Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      <text class="btxt" x="133" y="55" text-anchor="middle" font-size="30" fill="var(--curtain)" font-family="Space Grotesk,Inter,sans-serif">Power cut?!</text></g>
    ${Rec.svg(7, 17, 'BAP: CRASH RECOVERY')}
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
  say('Power cut?!', 1.4, 3.0);
  tl.fromTo(q('.sx2'), { y: 0 }, { y: -14, duration: .14, yoyo: true, repeat: 3, ease: 'sine.out', immediateRender: false }, 1.6);
  const pk = q('.pk'), ck = i => q('.ck' + i);
  tl.fromTo(pk, { x: 0 }, { x: 100, duration: 1.0, ease: 'power1.inOut', immediateRender: false }, 3.0);
  tl.to(ck(0), { opacity: 1, duration: .2 }, 4.2);
  tl.to(pk, { x: 300, duration: 1.2, ease: 'power1.inOut' }, 4.6);
  tl.to(ck(1), { opacity: 1, duration: .2 }, 6.0);
  tl.to(pk, { x: 440, duration: 1.0, ease: 'power1.in' }, 6.4);
  /* stroomuitval */
  tl.set(btxt, { textContent: '' }, 7.5);
  tl.to(q('.dark'), { opacity: .62, duration: .15 }, 7.5);
  [0, 1, 2, 3].forEach(i => tl.set(q('.lamp' + i), { attr: { fill: '#3a2d5c' } }, 7.5));
  tl.to(q('.st2 .bang'), { opacity: 1, duration: .2 }, 7.7);
  tl.fromTo(q('.st2'), { x: 0 }, { x: 4, duration: .05, yoyo: true, repeat: 5, immediateRender: false }, 7.7);
  cap('power cut in the middle of a deploy', 7.8, 10.2);
  /* herstel */
  tl.to(q('.dark'), { opacity: 0, duration: .3 }, 10.4);
  [0, 1, 2, 3].forEach(i => tl.set(q('.lamp' + i), { attr: { fill: '#ffd876' } }, 10.4));
  tl.to(q('.st2 .bang'), { opacity: 0, duration: .2 }, 10.6);
  cap('log: clone ok, build ok, copy open', 10.6, 13.0);
  tl.to(pk, { x: 400, duration: .8, ease: 'power2.inOut' }, 10.9);
  tl.to(ck(2), { opacity: 1, duration: .2 }, 12.2);
  tl.to(pk, { x: 700, duration: 1.2, ease: 'power1.inOut' }, 12.4);
  tl.to(ck(3), { opacity: 1, duration: .2 }, 13.7);
  cap('pick up where we stopped', 13.3, 15.6);
  tl.fromTo(q('.stk'), { opacity: 0, scaleX: 0, svgOrigin: '800 195' }, { opacity: 1, scaleX: 1, duration: .5, ease: 'power2.out', immediateRender: false }, 14.2);
  cap('researched, not built yet', 15.8, 18.2);
  say('Take two!', 18.0, 20.4);
  seatX.forEach((x, i) => tl.fromTo(q('.sx' + i), { y: 0 }, { y: -12, duration: .14, yoyo: true, repeat: 3, ease: 'sine.out', immediateRender: false }, 18.2 + i * .15));
  Move.hop(tl, hk, { at: 18.1, height: 38, times: 2 });
  Rec.blink(addLoop, sc);
  Rec.play(tl, sc, .2, 22);
};
