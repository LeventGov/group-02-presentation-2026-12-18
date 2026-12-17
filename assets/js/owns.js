/* Slide 6: Who owns what. Je projecten zijn van jou; een admin kan blokkeren en verwijderen. */
window.CUSTOM.owns = (tl, sc, addLoop) => {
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
  sc.querySelector('.art').innerHTML = `<svg viewBox="0 -28 ${W} ${H + 28}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="beam6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd876" stop-opacity=".4"/><stop offset="1" stop-color="#ffd876" stop-opacity="0"/></linearGradient></defs>
    <rect x="0" y="60" width="${W}" height="${H}" fill="var(--night)"/>
    <path d="M0 60H250Q200 200 236 340Q200 460 250 620H0Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M70 60Q40 300 70 620M140 60Q110 300 140 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <path d="M${W} 60H${W - 250}Q${W - 200} 200 ${W - 236} 340Q${W - 200} 460 ${W - 250} 620H${W}Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M${W - 70} 60Q${W - 40} 300 ${W - 70} 620M${W - 140} 60Q${W - 110} 300 ${W - 140} 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <rect x="0" y="60" width="${W}" height="${FEET - 60}" fill="#05030a" opacity=".35"/>
    <rect x="360" y="86" width="880" height="360" rx="10" fill="var(--screen)" stroke="var(--gold)" stroke-width="10"/>
    <g transform="translate(800 70)"><rect x="-26" y="-14" width="52" height="24" rx="6" fill="var(--ink)" stroke="var(--gold)" stroke-width="3"/><circle cx="0" cy="12" r="9" fill="var(--lamp)"/></g>
    <g class="beam" opacity=".45"><path d="M800 84L420 ${FEET}H1180Z" fill="url(#beam6)"/></g>
    <text class="ttl" x="800" y="160" text-anchor="middle" font-size="58" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">Who owns what</text>
    <text class="sub2" x="800" y="202" text-anchor="middle" font-size="26" fill="var(--curtain-dk)" font-family="${mono}" opacity="0">your projects are yours</text>
    <g class="cJ" opacity="0"><rect class="hlcJ" x="472" y="222" width="236" height="110" rx="12" fill="none" stroke="var(--lamp)" stroke-width="6" opacity="0"/>
      <rect x="524" y="226" width="132" height="30" rx="8" fill="var(--gold)" stroke="var(--ink)" stroke-width="4"/>
      <text x="590" y="248" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">Jonas</text>
      <g transform="translate(540 293)"><g class="cJ1 card"><rect class="cr" x="-44" y="-28" width="88" height="56" rx="8" fill="var(--cream)" stroke="var(--ink)" stroke-width="4"/><rect x="-44" y="-28" width="88" height="14" rx="8" fill="var(--curtain)" stroke="var(--ink)" stroke-width="4"/><text y="14" text-anchor="middle" font-size="19" fill="var(--ink)" font-family="${mono}">blog</text></g></g>
      <g transform="translate(640 293)"><g class="cJ2 card"><rect class="cr" x="-44" y="-28" width="88" height="56" rx="8" fill="var(--cream)" stroke="var(--ink)" stroke-width="4"/><rect x="-44" y="-28" width="88" height="14" rx="8" fill="var(--curtain)" stroke="var(--ink)" stroke-width="4"/><text y="14" text-anchor="middle" font-size="19" fill="var(--ink)" font-family="${mono}">shop</text></g></g></g>
    <g class="cL" opacity="0"><rect class="hlcL" x="892" y="222" width="236" height="110" rx="12" fill="none" stroke="var(--lamp)" stroke-width="6" opacity="0"/>
      <rect x="944" y="226" width="132" height="30" rx="8" fill="var(--gold)" stroke="var(--ink)" stroke-width="4"/>
      <text x="1010" y="248" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">Levent</text>
      <g transform="translate(960 293)"><g class="cL1 card"><rect class="cr" x="-44" y="-28" width="88" height="56" rx="8" fill="var(--cream)" stroke="var(--ink)" stroke-width="4"/><rect x="-44" y="-28" width="88" height="14" rx="8" fill="var(--curtain)" stroke="var(--ink)" stroke-width="4"/><text y="14" text-anchor="middle" font-size="19" fill="var(--ink)" font-family="${mono}">docs</text></g></g>
      <g transform="translate(1060 293)"><g class="cL2 card"><rect class="cr" x="-44" y="-28" width="88" height="56" rx="8" fill="var(--cream)" stroke="var(--ink)" stroke-width="4"/><rect x="-44" y="-28" width="88" height="14" rx="8" fill="var(--curtain)" stroke="var(--ink)" stroke-width="4"/><text y="14" text-anchor="middle" font-size="19" fill="var(--ink)" font-family="${mono}">demo</text></g></g></g>
    <g transform="translate(1190 372)"><g class="bin" opacity="0"><path d="M-22 -34H22L18 0H-18Z" fill="#8c8a99" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/><rect x="-27" y="-42" width="54" height="9" rx="4" fill="#a7a5b4" stroke="var(--ink)" stroke-width="4"/><path d="M-8 -26V-6M0 -26V-6M8 -26V-6" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/></g></g>
    <g transform="translate(800 392)"><g class="adm" opacity="0"><g class="admb"><rect x="-14" y="-24" width="11" height="24" rx="4" fill="#2a1f45" stroke="var(--ink)" stroke-width="4"/><rect x="3" y="-24" width="11" height="24" rx="4" fill="#2a1f45" stroke="var(--ink)" stroke-width="4"/>
      <rect x="-24" y="-62" width="48" height="42" rx="10" fill="#3b2a66" stroke="var(--ink)" stroke-width="4"/><rect x="-16" y="-52" width="32" height="14" rx="4" fill="var(--cream)"/><text y="-41" text-anchor="middle" font-size="11" fill="var(--ink)" font-family="${mono}">admin</text>
      <circle cy="-78" r="17" fill="#f2c9a0" stroke="var(--ink)" stroke-width="4"/><path d="M-19 -82Q-18 -102 0 -102Q18 -102 19 -82Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/><rect x="-24" y="-84" width="48" height="6" rx="3" fill="var(--gold)" stroke="var(--ink)" stroke-width="3"/>
      <circle cx="-6" cy="-76" r="2.2" fill="var(--ink)"/><circle cx="6" cy="-76" r="2.2" fill="var(--ink)"/><path d="M-5 -69Q0 -66 5 -69" stroke="var(--ink)" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <rect x="22" y="-56" width="24" height="32" rx="4" fill="var(--cream)" stroke="var(--ink)" stroke-width="3"/><path d="M27 -46H41M27 -39H41M27 -32H37" stroke="var(--ink)" stroke-width="2"/></g></g></g>
    <g transform="translate(1010 242)"><g class="stamp" opacity="0"><g transform="rotate(-9)"><rect x="-62" y="-17" width="124" height="34" rx="6" fill="#fff0f0" stroke="#d62828" stroke-width="5"/><text y="8" text-anchor="middle" font-size="22" fill="#d62828" font-family="${mono}" font-weight="700">BLOCKED</text></g></g></g>
    <g class="chip chipA" opacity="0"><rect x="540" y="398" width="520" height="40" rx="20" fill="var(--ink)"/><text class="ctx" x="800" y="426" text-anchor="middle" font-size="24" fill="var(--lamp)" font-family="${mono}">no root, no Docker socket</text></g>
    <rect x="0" y="${FEET}" width="${W}" height="30" fill="#0c0814"/>
    ${seatX.map((x, i) => seat(x, i)).join('')}
    <g transform="translate(${HK} ${FEET})"><ellipse rx="80" ry="10" fill="#000" opacity=".4" cy="6"/><g class="hkw"><g class="hkg"></g></g></g>
    <g class="bubble" opacity="0" transform="translate(34 250)"><path d="M0 0H250Q266 0 266 16V64Q266 80 250 80H236L218 112L196 80H16Q0 80 0 64V16Q0 0 16 0Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      <text class="btxt" x="133" y="55" text-anchor="middle" font-size="30" fill="var(--curtain)" font-family="Space Grotesk,Inter,sans-serif">Action!</text></g>
    ${Rec.svg(8, 17, 'WHO OWNS WHAT')}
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
  const adm = q('.adm'), admb = q('.admb'), stamp = q('.stamp');
  seatX.forEach((x, i) => tl.to(q('.sx' + i + ' .sp'), { opacity: 1, duration: .3 }, .2 + i * .12));
  tl.fromTo(q('.ttl'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(2)', immediateRender: false }, .3);
  tl.to(q('.sub2'), { opacity: 1, duration: .4 }, 1.0);
  Move.drop(tl, hk, { at: .5, from: 280 });
  say('Action!', 1.4, 2.8);
  /* 1 twee kolommen met eigen projecten */
  tl.to(q('.cJ'), { opacity: 1, duration: .3 }, 1.8);
  tl.to(q('.cL'), { opacity: 1, duration: .3 }, 2.1);
  ['cJ1', 'cJ2', 'cL1', 'cL2'].forEach((c, i) => tl.fromTo(q('.' + c), { scale: .4, svgOrigin: '0 0' }, { scale: 1, duration: .35, ease: 'back.out(2.5)', immediateRender: false }, 2.0 + i * .12));
  /* 2 Jonas ziet zijn eigen projecten, dan Levent */
  tl.to(q('.hlcJ'), { opacity: 1, duration: .25 }, 3.2);
  tl.to(q('.cL'), { opacity: .25, duration: .3 }, 3.2);
  cap('your projects are yours', 3.2, 9.0);
  tl.to(q('.hlcJ'), { opacity: 0, duration: .2 }, 6.0);
  tl.to(q('.cJ'), { opacity: .25, duration: .3 }, 6.0);
  tl.to(q('.cL'), { opacity: 1, duration: .3 }, 6.0);
  tl.to(q('.hlcL'), { opacity: 1, duration: .25 }, 6.0);
  tl.to(q('.hlcL'), { opacity: 0, duration: .2 }, 8.8);
  tl.to(q('.cJ'), { opacity: 1, duration: .3 }, 8.8);
  /* 3 de admin komt binnen */
  tl.fromTo(adm, { x: -380, opacity: 0 }, { x: 0, opacity: 1, duration: 1.4, ease: 'power1.out', immediateRender: false }, 9.2);
  tl.fromTo(admb, { y: 0 }, { y: -5, duration: .17, yoyo: true, repeat: 7, ease: 'sine.inOut', immediateRender: false }, 9.2);
  tl.set(hkr, { attr: { 'data-mood': 'wow' } }, 10.5);
  tl.set(hkr, { attr: { 'data-mood': 'happy' } }, 11.3);
  tl.to(q('.bin'), { opacity: 1, duration: .3 }, 10.6);
  /* 4 blokkeren */
  tl.to(chip, { opacity: 0, duration: .2 }, 10.4);
  cap('admin: block', 10.8, 13.4);
  tl.fromTo(stamp, { opacity: 0, scale: 2.2, svgOrigin: '0 0' }, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(2.5)', immediateRender: false }, 11.4);
  tl.to(['.cL1 .cr', '.cL2 .cr'].map(s => q(s)), { fill: '#a39d90', duration: .3 }, 11.6);
  tl.to([q('.cL1'), q('.cL2')], { opacity: .6, duration: .3 }, 11.6);
  tl.to(stamp, { opacity: 0, duration: .25 }, 13.2);
  /* 5 verwijderen */
  cap('admin: delete', 13.6, 16.0);
  tl.to(q('.cJ2'), { x: 160, y: 70, duration: .5, ease: 'power2.inOut' }, 13.8);
  tl.to(q('.cJ2'), { x: 550, y: 80, scale: .35, duration: .8, ease: 'power2.in', transformOrigin: '50% 50%' }, 14.4);
  tl.to(q('.cJ2'), { opacity: 0, duration: .15 }, 15.2);
  tl.to(adm, { opacity: 0, duration: .3 }, 15.6);
  tl.to(q('.bin'), { opacity: 0, duration: .3 }, 15.8);
  /* 6 afsluiting */
  say('Your own seat!', 16.2, 18.4);
  seatX.forEach((x, i) => tl.fromTo(q('.sx' + i), { y: 0 }, { y: -12, duration: .14, yoyo: true, repeat: 3, ease: 'sine.out', immediateRender: false }, 16.4 + i * .15));
  Move.hop(tl, hk, { at: 16.3, height: 38, times: 2 });
  Rec.blink(addLoop, sc);
  Rec.play(tl, sc, .2, 19);
};
