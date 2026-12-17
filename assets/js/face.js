/* Slide 6: Who face what. Je projecten zijn van jou; een admin kan blokkeren en verwijderen. */
window.CUSTOM.face = (tl, sc, addLoop) => {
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

    <text class="ttl" x="800" y="160" text-anchor="middle" font-size="58" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">It has a face now</text>
    <text class="sub2" x="800" y="202" text-anchor="middle" font-size="26" fill="var(--curtain-dk)" font-family="${mono}" opacity="0">a dashboard and a command line</text>
    <g transform="translate(430 216)"><g class="dash" opacity="0">
      <rect width="450" height="174" rx="10" fill="#f4efe4" stroke="var(--ink)" stroke-width="5"/>
      <path d="M0 24H450V12Q450 0 438 0H12Q0 0 0 12Z" fill="var(--ink)"/><circle cx="16" cy="12" r="4" fill="#ff5f56"/><circle cx="30" cy="12" r="4" fill="#ffbd2e"/><circle cx="44" cy="12" r="4" fill="#27c93f"/>
      <g class="lg"><text x="225" y="52" text-anchor="middle" font-size="20" fill="var(--ink)" font-family="${mono}">log in</text>
        <rect x="110" y="62" width="230" height="30" rx="6" fill="#fff" stroke="var(--ink)" stroke-width="3"/><text class="nm" x="122" y="83" font-size="18" fill="var(--ink)" font-family="${mono}"></text>
        <rect x="110" y="100" width="230" height="30" rx="6" fill="#fff" stroke="var(--ink)" stroke-width="3"/><text class="pw" x="122" y="124" font-size="22" fill="var(--ink)" font-family="${mono}" opacity="0">&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;</text>
        <g transform="translate(225 150)"><g class="bL"><rect x="-55" y="-14" width="110" height="28" rx="8" fill="var(--gold)" stroke="var(--ink)" stroke-width="3"/><text y="6" text-anchor="middle" font-size="17" fill="var(--ink)" font-family="${mono}">log in</text></g></g></g>
      <g class="mn" opacity="0">
        <rect x="16" y="38" width="150" height="34" rx="6" fill="#fff" stroke="var(--ink)" stroke-width="3"/><text x="28" y="61" font-size="18" fill="var(--ink)" font-family="${mono}">blog</text>
        <rect x="16" y="78" width="150" height="34" rx="6" fill="#fff" stroke="var(--ink)" stroke-width="3"/><text x="28" y="101" font-size="18" fill="var(--ink)" font-family="${mono}">shop</text>
        <g transform="translate(91 141)"><g class="bD"><rect x="-75" y="-16" width="150" height="32" rx="8" fill="var(--gold)" stroke="var(--ink)" stroke-width="3"/><text y="6" text-anchor="middle" font-size="18" fill="var(--ink)" font-family="${mono}">Deploy</text></g></g>
        <rect x="184" y="36" width="250" height="124" rx="8" fill="#0f1a1a" stroke="var(--ink)" stroke-width="3"/>
        <text class="lg1" x="198" y="66" font-size="17" fill="var(--cream)" font-family="${mono}" opacity="0">&gt; clone repo</text>
        <text class="lg2" x="198" y="96" font-size="17" fill="var(--cream)" font-family="${mono}" opacity="0">&gt; build</text>
        <text class="lg3" x="198" y="126" font-size="17" fill="#3ecf7a" font-family="${mono}" opacity="0">&gt; live</text>
        <g class="okc" opacity="0"><circle cx="404" cy="126" r="13" fill="#3ecf7a" stroke="var(--ink)" stroke-width="3"/><path d="M398 126L403 131L411 121" stroke="var(--ink)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
      <circle class="rip" r="8" fill="none" stroke="var(--gold)" stroke-width="4" opacity="0"/>
      <g class="cur" opacity="0"><g class="curi"><path d="M0 0L0 26L7 20L12 31L17 29L12 18L21 18Z" fill="#fff" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/></g></g>
    </g></g>
    <g transform="translate(900 216)"><g class="term" opacity="0">
      <rect width="290" height="174" rx="10" fill="#0f1a1a" stroke="var(--ink)" stroke-width="5"/>
      <path d="M0 24H290V12Q290 0 278 0H12Q0 0 0 12Z" fill="var(--ink)"/><circle cx="16" cy="12" r="4" fill="#ff5f56"/><circle cx="30" cy="12" r="4" fill="#ffbd2e"/><circle cx="44" cy="12" r="4" fill="#27c93f"/>
      <text class="t1" x="16" y="56" font-size="18" fill="var(--cream)" font-family="${mono}" opacity="0">$ login</text>
      <text class="t2" x="16" y="82" font-size="18" fill="#3ecf7a" font-family="${mono}" opacity="0">logged in</text>
      <text class="t3" x="16" y="112" font-size="18" fill="var(--cream)" font-family="${mono}" opacity="0">$ projects</text>
      <text class="t4" x="16" y="138" font-size="18" fill="var(--lamp)" font-family="${mono}" opacity="0">blog</text>
      <text class="t5" x="16" y="162" font-size="18" fill="var(--lamp)" font-family="${mono}" opacity="0">shop</text>
    </g></g>
    <g class="chip chipA" opacity="0"><rect x="540" y="398" width="520" height="40" rx="20" fill="var(--ink)"/><text class="ctx" x="800" y="426" text-anchor="middle" font-size="24" fill="var(--lamp)" font-family="${mono}">no root, no Docker socket</text></g>
    <rect x="0" y="${FEET}" width="${W}" height="30" fill="#0c0814"/>
    ${seatX.map((x, i) => seat(x, i)).join('')}
    <g transform="translate(${HK} ${FEET})"><ellipse rx="80" ry="10" fill="#000" opacity=".4" cy="6"/><g class="hkw"><g class="hkg"></g></g></g>
    <g class="bubble" opacity="0" transform="translate(34 250)"><path d="M0 0H250Q266 0 266 16V64Q266 80 250 80H236L218 112L196 80H16Q0 80 0 64V16Q0 0 16 0Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      <text class="btxt" x="133" y="55" text-anchor="middle" font-size="30" fill="var(--curtain)" font-family="Space Grotesk,Inter,sans-serif">Action!</text></g>
    ${Rec.svg(10, 17, 'IT HAS A FACE')}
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
  const dash = q('.dash'), term = q('.term');
  seatX.forEach((x, i) => tl.to(q('.sx' + i + ' .sp'), { opacity: 1, duration: .3 }, .2 + i * .12));
  tl.fromTo(q('.ttl'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(2)', immediateRender: false }, .3);
  tl.to(q('.sub2'), { opacity: 1, duration: .4 }, 1.0);
  Move.drop(tl, hk, { at: .5, from: 280 });
  say('Action!', 1.4, 2.8);
  /* 1 dashboard: inloggen */
  tl.to(dash, { opacity: 1, duration: .2 }, 1.8);
  tl.fromTo(dash, { scale: .6, svgOrigin: '225 87' }, { scale: 1, duration: .45, ease: 'back.out(2)', immediateRender: false }, 1.8);
  cap('log in', 3.0, 5.4);
  tl.set(q('.nm'), { textContent: 'noobmaster69' }, 3.3);
  tl.to(q('.pw'), { opacity: 1, duration: .3 }, 3.9);
  /* muis: naar de knop, klik met rimpel en kleurwissel */
  const click = (x, y, t) => {
    tl.fromTo(q('.curi'), { scale: 1, svgOrigin: '0 0' }, { scale: .8, duration: .1, yoyo: true, repeat: 1, immediateRender: false }, t);
    tl.set(q('.rip'), { x, y, attr: { r: 8 } }, t);
    tl.fromTo(q('.rip'), { opacity: .9 }, { opacity: 0, duration: .5, ease: 'power1.out', immediateRender: false }, t);
    tl.fromTo(q('.rip'), { attr: { r: 8 } }, { attr: { r: 30 }, duration: .5, ease: 'power1.out', immediateRender: false }, t);
  };
  gsap.set(q('.cur'), { x: 380, y: 112 });
  tl.to(q('.cur'), { opacity: 1, duration: .2 }, 4.1);
  tl.to(q('.cur'), { x: 222, y: 148, duration: .7, ease: 'power2.inOut' }, 4.1);
  click(225, 150, 4.9);
  tl.to(q('.bL rect'), { fill: '#0f1a1a', duration: .08 }, 4.9);
  tl.to(q('.bL text'), { fill: '#f4efe4', duration: .08 }, 4.9);
  tl.to(q('.cur'), { opacity: 0, duration: .2 }, 5.3);
  tl.to(q('.lg'), { opacity: 0, duration: .25 }, 5.2);
  tl.to(q('.mn'), { opacity: 1, duration: .3 }, 5.4);
  /* 2 deployen en de log volgen */
  cap('deploy', 5.8, 7.6);
  tl.set(q('.cur'), { x: 230, y: 70 }, 5.9);
  tl.to(q('.cur'), { opacity: 1, duration: .2 }, 6.0);
  tl.to(q('.cur'), { x: 88, y: 138, duration: .7, ease: 'power2.inOut' }, 6.0);
  click(91, 141, 6.8);
  tl.to(q('.bD rect'), { fill: '#0f1a1a', duration: .08 }, 6.8);
  tl.to(q('.bD text'), { fill: '#f4efe4', duration: .08 }, 6.8);
  tl.set(q('.bD text'), { textContent: 'Deploying...' }, 6.85);
  tl.to(q('.cur'), { opacity: 0, duration: .2 }, 7.4);
  cap('follow the log', 7.9, 10.2);
  ['.lg1', '.lg2', '.lg3'].forEach((c, i) => tl.to(q(c), { opacity: 1, duration: .2 }, 7.9 + i * .8));
  tl.fromTo(q('.okc'), { opacity: 0, scale: .3, svgOrigin: '404 126' }, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(3)', immediateRender: false }, 9.6);
  tl.set(hkr, { attr: { 'data-mood': 'wow' } }, 9.6);
  tl.set(hkr, { attr: { 'data-mood': 'happy' } }, 10.4);
  /* 3 dezelfde dingen in de terminal */
  tl.to(dash, { opacity: .35, duration: .3 }, 10.6);
  tl.to(term, { opacity: 1, duration: .2 }, 10.6);
  tl.fromTo(term, { scale: .6, svgOrigin: '145 87' }, { scale: 1, duration: .45, ease: 'back.out(2)', immediateRender: false }, 10.6);
  cap('log in, list projects', 11.0, 15.6);
  [['.t1', 11.4], ['.t2', 12.1], ['.t3', 13.0], ['.t4', 13.8], ['.t5', 14.1]].forEach(([c, t]) => tl.to(q(c), { opacity: 1, duration: .2 }, t));
  /* 4 afsluiting */
  say('Two ways in!', 16.0, 18.2);
  seatX.forEach((x, i) => tl.fromTo(q('.sx' + i), { y: 0 }, { y: -12, duration: .14, yoyo: true, repeat: 3, ease: 'sine.out', immediateRender: false }, 16.2 + i * .15));
  Move.hop(tl, hk, { at: 16.1, height: 38, times: 2 });
  Rec.blink(addLoop, sc);
  Rec.play(tl, sc, .2, 19);
};
