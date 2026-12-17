/* Slide 6: Who next what. Je projecten zijn van jou; een admin kan blokkeren en verwijderen. */
window.CUSTOM.next = (tl, sc, addLoop) => {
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
    <defs><linearGradient id="beam8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd876" stop-opacity=".4"/><stop offset="1" stop-color="#ffd876" stop-opacity="0"/></linearGradient></defs>
    <rect x="0" y="60" width="${W}" height="${H}" fill="var(--night)"/>
    <path d="M0 60H250Q200 200 236 340Q200 460 250 620H0Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M70 60Q40 300 70 620M140 60Q110 300 140 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <path d="M${W} 60H${W - 250}Q${W - 200} 200 ${W - 236} 340Q${W - 200} 460 ${W - 250} 620H${W}Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M${W - 70} 60Q${W - 40} 300 ${W - 70} 620M${W - 140} 60Q${W - 110} 300 ${W - 140} 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <rect x="0" y="60" width="${W}" height="${FEET - 60}" fill="#05030a" opacity=".35"/>
    <rect x="360" y="86" width="880" height="360" rx="10" fill="var(--screen)" stroke="var(--gold)" stroke-width="10"/>
    <g transform="translate(800 70)"><rect x="-26" y="-14" width="52" height="24" rx="6" fill="var(--ink)" stroke="var(--gold)" stroke-width="3"/><circle cx="0" cy="12" r="9" fill="var(--lamp)"/></g>
    <g class="beam" opacity=".45"><path d="M800 84L420 ${FEET}H1180Z" fill="url(#beam8)"/></g>


    <text class="ttl" x="800" y="160" text-anchor="middle" font-size="58" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">Since last week</text>
    <text class="sub2" x="800" y="202" text-anchor="middle" font-size="26" fill="var(--curtain-dk)" font-family="${mono}" opacity="0">three things are ready</text>
    <g transform="translate(800 322)"><g class="clapw" opacity="0"><g class="clap">
      <rect x="-90" y="-20" width="180" height="90" rx="6" fill="var(--ink)" stroke="var(--gold)" stroke-width="5"/><text y="38" text-anchor="middle" font-size="30" fill="var(--cream)" font-family="${mono}">DONE</text>
      <path d="M-90 -2H90" stroke="var(--gold)" stroke-width="3"/>
      <rect x="-90" y="-55" width="180" height="28" rx="4" fill="var(--ink)" stroke="var(--gold)" stroke-width="5" opacity="0"/>
      <rect x="-90" y="-20" width="180" height="0"/>
      <g class="stick"><rect x="-90" y="-55" width="180" height="28" rx="4" fill="var(--ink)" stroke="var(--gold)" stroke-width="4"/><path d="M-90 -27L-60 -27L-45 -55L-75 -55Z" fill="var(--cream)"/><path d="M-45 -27L-15 -27L0 -55L-30 -55Z" fill="var(--cream)"/><path d="M0 -27L30 -27L45 -55L15 -55Z" fill="var(--cream)"/><path d="M45 -27L75 -27L90 -55L60 -55Z" fill="var(--cream)"/></g></g></g></g>
    <g transform="translate(520 300)"><g class="tk1" opacity="0"><rect x="-125" y="-72" width="250" height="144" rx="12" fill="#f4efe4" stroke="var(--gold)" stroke-width="6"/><circle cx="-125" cy="0" r="9" fill="var(--screen)" stroke="var(--gold)" stroke-width="4"/><circle cx="125" cy="0" r="9" fill="var(--screen)" stroke="var(--gold)" stroke-width="4"/>
      <rect x="-72" y="-58" width="104" height="64" rx="6" fill="#fff" stroke="var(--ink)" stroke-width="3"/><path d="M-72 -46H32V-52Q32 -58 26 -58H-66Q-72 -58 -72 -52Z" fill="var(--ink)"/><path d="M-60 -32H10M-60 -18H-10" stroke="#b9b3a3" stroke-width="4" stroke-linecap="round"/>
      <circle cx="52" cy="-34" r="18" fill="var(--gold)" stroke="var(--ink)" stroke-width="3"/><text x="52" y="-25" text-anchor="middle" font-size="28" fill="var(--ink)" font-family="${mono}">+</text>
      <g transform="translate(52 22)"><path d="M-14 -16H14L11 6H-11Z" fill="#8c8a99" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><rect x="-18" y="-24" width="36" height="7" rx="3" fill="#a7a5b4" stroke="var(--ink)" stroke-width="3"/></g><text y="58" text-anchor="middle" font-size="21" fill="var(--ink)" font-family="${mono}">dashboard</text><circle cx="118" cy="-62" r="15" fill="#3ecf7a" stroke="var(--ink)" stroke-width="3"/><path d="M111 -62L116 -57L126 -69" stroke="var(--ink)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
    <g transform="translate(800 300)"><g class="tk2" opacity="0"><rect x="-125" y="-72" width="250" height="144" rx="12" fill="#f4efe4" stroke="var(--gold)" stroke-width="6"/><circle cx="-125" cy="0" r="9" fill="var(--screen)" stroke="var(--gold)" stroke-width="4"/><circle cx="125" cy="0" r="9" fill="var(--screen)" stroke="var(--gold)" stroke-width="4"/>
      <rect x="-14" y="-54" width="86" height="76" rx="8" fill="#2a1f45" stroke="var(--ink)" stroke-width="3"/><path d="M-2 -36H60M-2 -16H60M-2 4H60" stroke="var(--cream)" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="-36" r="6" fill="var(--gold)"/><circle cx="44" cy="-16" r="6" fill="var(--gold)"/><circle cx="26" cy="4" r="6" fill="var(--gold)"/>
      <rect x="-70" y="-14" width="42" height="36" rx="10" fill="#3b2a66" stroke="var(--ink)" stroke-width="3"/><circle cx="-49" cy="-28" r="14" fill="#f2c9a0" stroke="var(--ink)" stroke-width="3"/><path d="M-63 -32Q-62 -48 -49 -48Q-36 -48 -35 -32Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><text y="58" text-anchor="middle" font-size="21" fill="var(--ink)" font-family="${mono}">admin</text><circle cx="118" cy="-62" r="15" fill="#3ecf7a" stroke="var(--ink)" stroke-width="3"/><path d="M111 -62L116 -57L126 -69" stroke="var(--ink)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
    <g transform="translate(1080 300)"><g class="tk3" opacity="0"><rect x="-125" y="-72" width="250" height="144" rx="12" fill="#f4efe4" stroke="var(--gold)" stroke-width="6"/><circle cx="-125" cy="0" r="9" fill="var(--screen)" stroke="var(--gold)" stroke-width="4"/><circle cx="125" cy="0" r="9" fill="var(--screen)" stroke="var(--gold)" stroke-width="4"/>
      <rect x="-72" y="-44" width="112" height="52" rx="6" fill="#0f1a1a" stroke="var(--ink)" stroke-width="3"/><text x="-16" y="-26" text-anchor="middle" font-size="15" fill="var(--lamp)" font-family="${mono}">KEY=value</text><text x="-16" y="-6" text-anchor="middle" font-size="15" fill="var(--cream)" font-family="${mono}">KEY=value</text>
      <path d="M44 -2V-16Q44 -30 58 -30Q72 -30 72 -16V-2" stroke="var(--ink)" stroke-width="6" fill="none"/><rect x="38" y="-4" width="40" height="32" rx="6" fill="var(--gold)" stroke="var(--ink)" stroke-width="3"/><circle cx="58" cy="10" r="4" fill="var(--ink)"/><text y="58" text-anchor="middle" font-size="21" fill="var(--ink)" font-family="${mono}">env vars</text><circle cx="118" cy="-62" r="15" fill="#3ecf7a" stroke="var(--ink)" stroke-width="3"/><path d="M111 -62L116 -57L126 -69" stroke="var(--ink)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
    <g class="chip chipA" opacity="0"><rect x="540" y="398" width="520" height="40" rx="20" fill="var(--ink)"/><text class="ctx" x="800" y="426" text-anchor="middle" font-size="24" fill="var(--lamp)" font-family="${mono}">no root, no Docker socket</text></g>
    <rect x="0" y="${FEET}" width="${W}" height="30" fill="#0c0814"/>
    ${seatX.map((x, i) => seat(x, i)).join('')}
    <g transform="translate(${HK} ${FEET})"><ellipse rx="80" ry="10" fill="#000" opacity=".4" cy="6"/><g class="hkw"><g class="hkg"></g></g></g>
    <g class="bubble" opacity="0" transform="translate(34 250)"><path d="M0 0H250Q266 0 266 16V64Q266 80 250 80H236L218 112L196 80H16Q0 80 0 64V16Q0 0 16 0Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      <text class="btxt" x="133" y="55" text-anchor="middle" font-size="30" fill="var(--curtain)" font-family="Space Grotesk,Inter,sans-serif">Action!</text></g>
    ${Rec.svg(11, 17, 'SINCE LAST WEEK')}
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
  const stick = q('.stick');
  seatX.forEach((x, i) => tl.to(q('.sx' + i + ' .sp'), { opacity: 1, duration: .3 }, .2 + i * .12));
  tl.fromTo(q('.ttl'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(2)', immediateRender: false }, .3);
  tl.to(q('.sub2'), { opacity: 1, duration: .4 }, 1.0);
  Move.drop(tl, hk, { at: .5, from: 280 });
  say('Action!', 1.4, 2.8);
  /* 1 de klapper */
  gsap.set(stick, { rotation: -16, svgOrigin: '-90 -27' });
  tl.to(q('.clapw'), { opacity: 1, duration: .2 }, 1.9);
  tl.fromTo(q('.clap'), { scale: .6, svgOrigin: '0 0' }, { scale: 1, duration: .45, ease: 'back.out(2)', immediateRender: false }, 1.9);
  tl.to(stick, { rotation: 0, svgOrigin: '-90 -27', duration: .14, ease: 'power2.in' }, 3.3);
  tl.set(hkr, { attr: { 'data-mood': 'wow' } }, 3.4);
  tl.set(hkr, { attr: { 'data-mood': 'happy' } }, 4.0);
  tl.to(q('.clapw'), { opacity: 0, duration: .3 }, 4.3);
  /* 2 drie dingen voor volgende week */
  const tk = (n, x, t, c, u, text) => {
    tl.to(q('.tk' + n), { opacity: 1, duration: .2 }, t);
    tl.fromTo(q('.tk' + n), { scale: .5, svgOrigin: '0 0' }, { scale: 1, duration: .45, ease: 'back.out(2.5)', immediateRender: false }, t);
    cap(text, c, u);
  };
  tk(1, 520, 4.6, 4.9, 8.0, 'create and delete in the dashboard');
  tk(2, 800, 8.2, 8.5, 11.4, 'admin panel');
  tk(3, 1080, 11.6, 11.9, 14.6, 'environment variables');
  /* 3 samen: komt eraan */
  cap('next: admin 2FA and release', 14.8, 16.4);
  [1, 2, 3].forEach((n, i) => tl.fromTo(q('.tk' + n), { y: 0 }, { y: -8, duration: .2, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, 14.8 + i * .12));
  /* 4 afsluiting */
  say('Ready to ship!', 16.2, 18.4);
  seatX.forEach((x, i) => tl.fromTo(q('.sx' + i), { y: 0 }, { y: -12, duration: .14, yoyo: true, repeat: 3, ease: 'sine.out', immediateRender: false }, 16.4 + i * .15));
  Move.hop(tl, hk, { at: 16.3, height: 38, times: 2 });
  Rec.blink(addLoop, sc);
  Rec.play(tl, sc, .2, 19);
};
