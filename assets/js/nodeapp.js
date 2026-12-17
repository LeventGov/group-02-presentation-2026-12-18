/* Slide 5: Node.js apps run too. Live zodra hij antwoordt, herstart als hij ongezond is, limiet 512 MiB (onze app 54). */
window.CUSTOM.nodeapp = (tl, sc, addLoop) => {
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
    <defs><linearGradient id="beam5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd876" stop-opacity=".4"/><stop offset="1" stop-color="#ffd876" stop-opacity="0"/></linearGradient></defs>
    <rect x="0" y="60" width="${W}" height="${H}" fill="var(--night)"/>
    <path d="M0 60H250Q200 200 236 340Q200 460 250 620H0Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M70 60Q40 300 70 620M140 60Q110 300 140 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <path d="M${W} 60H${W - 250}Q${W - 200} 200 ${W - 236} 340Q${W - 200} 460 ${W - 250} 620H${W}Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M${W - 70} 60Q${W - 40} 300 ${W - 70} 620M${W - 140} 60Q${W - 110} 300 ${W - 140} 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <rect x="0" y="60" width="${W}" height="${FEET - 60}" fill="#05030a" opacity=".35"/>
    <rect x="360" y="86" width="880" height="360" rx="10" fill="var(--screen)" stroke="var(--gold)" stroke-width="10"/>
    <g transform="translate(800 70)"><rect x="-26" y="-14" width="52" height="24" rx="6" fill="var(--ink)" stroke="var(--gold)" stroke-width="3"/><circle cx="0" cy="12" r="9" fill="var(--lamp)"/></g>
    <g class="beam" opacity=".45"><path d="M800 84L420 ${FEET}H1180Z" fill="url(#beam5)"/></g>
    <text class="ttl" x="800" y="160" text-anchor="middle" font-size="58" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">Node.js apps run too</text>
    <text class="sub2" x="800" y="202" text-anchor="middle" font-size="26" fill="var(--curtain-dk)" font-family="${mono}" opacity="0">a running app stays on air</text>
    <g class="hsw" opacity="0"><g transform="translate(800 294)"><g class="hs"><g transform="scale(1.1)">
      <rect x="-75" y="-60" width="150" height="120" rx="14" fill="#f4efe4" stroke="var(--ink)" stroke-width="6"/>
      <rect x="-69" y="-54" width="138" height="108" rx="10" fill="#2a1f45" stroke="var(--ink)" stroke-width="4"/>
      <text x="0" y="8" text-anchor="middle" font-size="26" fill="var(--cream)" font-family="${mono}">node app</text>
      <circle class="lamp" cx="52" cy="-38" r="10" fill="#6b6478" stroke="var(--ink)" stroke-width="3"/>
      <text x="0" y="84" text-anchor="middle" font-size="26" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif">our app</text></g></g></g></g>
    <g transform="translate(580 300)"><g class="tk1" opacity="0"><rect x="-52" y="-20" width="104" height="40" rx="20" fill="var(--cream)" stroke="var(--ink)" stroke-width="4"/><text y="8" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">ping?</text></g></g>
    <g transform="translate(680 300)"><g class="tk2" opacity="0"><rect x="-52" y="-20" width="104" height="40" rx="20" fill="var(--gold)" stroke="var(--ink)" stroke-width="4"/><text y="8" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">pong!</text></g></g>
    <g class="rsb" opacity="0"><circle cx="800" cy="294" r="68" fill="var(--ink)" stroke="var(--gold)" stroke-width="5"/><text x="800" y="388" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="${mono}">restart</text></g>
    <g class="rs" opacity="0"><path d="M836.4 273A42 42 0 1 1 785.6 254.5" stroke="var(--gold)" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M776.3 240.9L806.3 247L787.3 270.9Z" fill="var(--gold)" stroke="var(--gold)" stroke-width="4" stroke-linejoin="round"/></g>
    <g class="mem" opacity="0"><rect x="934" y="288" width="220" height="26" rx="8" fill="#e5dfd0" stroke="var(--ink)" stroke-width="5"/>
      <rect class="mfill" x="938" y="292" width="0" height="18" rx="4" fill="var(--curtain)"/>
      <text x="1044" y="342" text-anchor="middle" font-size="20" fill="var(--ink)" font-family="${mono}">54 MiB of 512 MiB</text></g>
    <g class="chip chipA" opacity="0"><rect x="540" y="398" width="520" height="40" rx="20" fill="var(--ink)"/><text class="ctx" x="800" y="426" text-anchor="middle" font-size="24" fill="var(--lamp)" font-family="${mono}">no root, no Docker socket</text></g>
    <rect x="0" y="${FEET}" width="${W}" height="30" fill="#0c0814"/>
    ${seatX.map((x, i) => seat(x, i)).join('')}
    <g transform="translate(${HK} ${FEET})"><ellipse rx="80" ry="10" fill="#000" opacity=".4" cy="6"/><g class="hkw"><g class="hkg"></g></g></g>
    <g class="bubble" opacity="0" transform="translate(34 250)"><path d="M0 0H250Q266 0 266 16V64Q266 80 250 80H236L218 112L196 80H16Q0 80 0 64V16Q0 0 16 0Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      <text class="btxt" x="133" y="55" text-anchor="middle" font-size="30" fill="var(--curtain)" font-family="Space Grotesk,Inter,sans-serif">Action!</text></g>
    ${Rec.svg(6, 17, 'NODE.JS APPS')}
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
  const hk = q('.hkw'), bub = q('.bubble'), btxt = q('.btxt'), ctx = q('.ctx'), chip = q('.chipA'), lamp = q('.lamp'), hs = q('.hs');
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
  const GREEN = '#3ecf7a', YEL = '#ffd34d', RED = '#ff4d4d';

  gsap.set(hk, { opacity: 0 });
  gsap.set(hkr, { attr: { 'data-mood': 'happy' } });
  gsap.set(q('.mfill'), { attr: { width: 0 } });

  seatX.forEach((x, i) => tl.to(q('.sx' + i + ' .sp'), { opacity: 1, duration: .3 }, .2 + i * .12));
  tl.fromTo(q('.ttl'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(2)', immediateRender: false }, .3);
  tl.to(q('.sub2'), { opacity: 1, duration: .4 }, 1.0);
  Move.drop(tl, hk, { at: .5, from: 280 });
  say('Action!', 1.4, 2.8);
  /* 1 de app start op en wacht op een antwoord */
  tl.to(q('.hsw'), { opacity: 1, duration: .2 }, 1.7);
  tl.fromTo(hs, { scale: .5, svgOrigin: '800 294' }, { scale: 1, duration: .45, ease: 'back.out(2)', immediateRender: false }, 1.7);
  tl.to(lamp, { fill: YEL, duration: .1 }, 2.3);
  tl.fromTo(lamp, { opacity: 1 }, { opacity: .25, duration: .25, yoyo: true, repeat: 5, immediateRender: false }, 2.4);
  cap('waiting for an answer...', 2.4, 4.4);
  /* 2 ping, pong: nu is hij live */
  tl.fromTo(q('.tk1'), { x: 0, opacity: 0 }, { x: 80, opacity: 1, duration: .55, ease: 'power1.out', immediateRender: false }, 3.8);
  tl.to(q('.tk1'), { opacity: 0, duration: .15 }, 4.4);
  tl.fromTo(q('.tk2'), { x: 0, opacity: 0 }, { x: -80, opacity: 1, duration: .55, ease: 'power1.out', immediateRender: false }, 4.5);
  tl.to(q('.tk2'), { opacity: 0, duration: .2 }, 5.3);
  tl.to(lamp, { fill: GREEN, opacity: 1, duration: .15 }, 5.1);
  tl.set(hkr, { attr: { 'data-mood': 'wow' } }, 5.1);
  tl.set(hkr, { attr: { 'data-mood': 'happy' } }, 5.8);
  cap('live once it answers', 5.3, 7.2);
  /* 3 hij draait: hartslag en geheugenmeter */
  tl.fromTo(hs, { scale: 1 }, { scale: 1.06, duration: .25, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, 6.0);
  tl.to(q('.mem'), { opacity: 1, duration: .35 }, 6.8);
  tl.fromTo(q('.mfill'), { attr: { width: 0 } }, { attr: { width: 22 }, duration: .8, ease: 'power2.out', immediateRender: false }, 7.2);
  cap('limit 512 MiB, our app uses 54', 7.6, 10.2);
  /* 4 hij wordt ongezond: ping, geen antwoord */
  tl.fromTo(q('.tk1'), { x: 0, opacity: 0 }, { x: 80, opacity: 1, duration: .55, ease: 'power1.out', immediateRender: false }, 10.6);
  tl.to(q('.tk1'), { opacity: 0, duration: .15 }, 11.2);
  tl.to(lamp, { fill: RED, duration: .1 }, 11.4);
  tl.fromTo(lamp, { opacity: 1 }, { opacity: .3, duration: .18, yoyo: true, repeat: 5, immediateRender: false }, 11.5);
  tl.fromTo(hs, { x: 0 }, { x: 5, duration: .05, yoyo: true, repeat: 7, immediateRender: false }, 11.4);
  tl.set(hkr, { attr: { 'data-mood': 'wow' } }, 11.4);
  cap('no answer: unhealthy', 11.4, 13.4);
  /* 5 herstart */
  tl.to(q('.mem'), { opacity: 0, duration: .25 }, 13.0);
  tl.to(q('.rs'), { opacity: 1, duration: .15 }, 13.4);
  tl.to(q('.rsb'), { opacity: 1, duration: .2 }, 13.4);
  tl.to(q('.hsw'), { opacity: 0, duration: .2 }, 13.4);
  tl.fromTo(q('.rs'), { rotation: 0, svgOrigin: '800 294' }, { rotation: 360, duration: 1.2, ease: 'power1.inOut', immediateRender: false }, 13.4);
  tl.to(q('.rs'), { opacity: 0, duration: .2 }, 14.6);
  tl.to(q('.rsb'), { opacity: 0, duration: .2 }, 14.6);
  tl.to(q('.hsw'), { opacity: 1, duration: .2 }, 14.6);
  tl.to(lamp, { fill: YEL, opacity: 1, duration: .1 }, 14.4);
  tl.to(lamp, { fill: GREEN, duration: .1 }, 15.0);
  tl.set(hkr, { attr: { 'data-mood': 'happy' } }, 15.0);
  cap('restarted when unhealthy', 13.6, 16.0);
  tl.to(q('.mem'), { opacity: 1, duration: .3 }, 15.2);
  tl.to(q('.mem'), { opacity: 0, duration: .3 }, 16.6);
  /* 6 afsluiting */
  say('Still on air!', 16.0, 18.2);
  seatX.forEach((x, i) => tl.fromTo(q('.sx' + i), { y: 0 }, { y: -12, duration: .14, yoyo: true, repeat: 3, ease: 'sine.out', immediateRender: false }, 16.2 + i * .15));
  Move.hop(tl, hk, { at: 16.1, height: 38, times: 2 });
  Rec.blink(addLoop, sc);
  Rec.play(tl, sc, .2, 19);
};
