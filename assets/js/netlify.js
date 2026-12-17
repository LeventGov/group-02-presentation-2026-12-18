/* Slide 2: What is Netlify? Het doek toont push, build, live; een script reist langs drie stations en wordt een site op een adres.
   Hakkochi (regisseur) geeft aanwijzingen, de vier bezoekers juichen als de site live staat. */
window.CUSTOM.netlify = (tl, sc, addLoop) => {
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
  const SX = [540, 800, 1060], SY = 292;
  const station = (x, label, icon, i) => `<g class="st st${i}" opacity="0" transform="translate(${x} ${SY})">
      <rect class="sbox" x="-70" y="-58" width="140" height="116" rx="16" fill="#f4efe4" stroke="var(--ink)" stroke-width="6"/>${icon}
      <text x="0" y="96" text-anchor="middle" font-size="30" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif">${label}</text></g>`;
  const iconPush = `<g><path d="M-30 -30H20L34 -16V34H-30Z" fill="#fff" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/><path d="M-18 -8H18M-18 6H18M-18 20H6" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/></g>`;
  const iconBuild = `<g class="gear"><circle r="30" fill="none" stroke="var(--ink)" stroke-width="12" stroke-dasharray="9.8 9.8"/><circle r="22" fill="var(--teal,#168f8c)" stroke="var(--ink)" stroke-width="5"/><circle r="8" fill="#f4efe4" stroke="var(--ink)" stroke-width="4"/></g>`;
  const iconLive = `<g><rect x="-42" y="-34" width="84" height="66" rx="8" fill="#fff" stroke="var(--ink)" stroke-width="4"/><path d="M-42 -16H42" stroke="var(--ink)" stroke-width="4"/><circle cx="-32" cy="-25" r="3" fill="var(--rec)"/><circle cx="-22" cy="-25" r="3" fill="var(--lamp)"/>
      <g class="globe" opacity="0"><circle cx="0" cy="8" r="20" fill="#7fd0cc" stroke="var(--ink)" stroke-width="4"/><ellipse cx="0" cy="8" rx="9" ry="20" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M-20 8H20" stroke="var(--ink)" stroke-width="3"/></g></g>`;

  sc.querySelector('.art').innerHTML = `<svg viewBox="0 -28 ${W} ${H + 28}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="beam2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd876" stop-opacity=".4"/><stop offset="1" stop-color="#ffd876" stop-opacity="0"/></linearGradient></defs>
    <rect x="0" y="60" width="${W}" height="${H}" fill="var(--night)"/>
    <path d="M0 60H250Q200 200 236 340Q200 460 250 620H0Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M70 60Q40 300 70 620M140 60Q110 300 140 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <path d="M${W} 60H${W - 250}Q${W - 200} 200 ${W - 236} 340Q${W - 200} 460 ${W - 250} 620H${W}Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M${W - 70} 60Q${W - 40} 300 ${W - 70} 620M${W - 140} 60Q${W - 110} 300 ${W - 140} 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <rect x="0" y="60" width="${W}" height="${FEET - 60}" fill="#05030a" opacity=".35"/>
    <rect x="360" y="86" width="880" height="360" rx="10" fill="var(--screen)" stroke="var(--gold)" stroke-width="10"/>
    <g transform="translate(800 70)"><rect x="-26" y="-14" width="52" height="24" rx="6" fill="var(--ink)" stroke="var(--gold)" stroke-width="3"/><circle cx="0" cy="12" r="9" fill="var(--lamp)"/></g>
    <g class="beam" opacity=".45"><path d="M800 84L420 ${FEET}H1180Z" fill="url(#beam2)"/></g>
    <text class="ttl" x="800" y="162" text-anchor="middle" font-size="62" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif" opacity="0">What is Netlify?</text>
    <text class="sub2" x="800" y="204" text-anchor="middle" font-size="26" fill="var(--curtain-dk)" font-family="JetBrains Mono,monospace" opacity="0">a push becomes a live website</text>
    <path class="ar1" d="M622 292H718" stroke="var(--ink)" stroke-width="6" stroke-dasharray="4 10" stroke-linecap="round" opacity="0"/>
    <path class="ar2" d="M882 292H978" stroke="var(--ink)" stroke-width="6" stroke-dasharray="4 10" stroke-linecap="round" opacity="0"/>
    ${station(SX[0], 'push', iconPush, 0)}${station(SX[1], 'build', iconBuild, 1)}${station(SX[2], 'live', iconLive, 2)}
    <g class="parcel" opacity="0"><g transform="translate(${SX[0]} ${SY})"><rect x="-24" y="-30" width="48" height="60" rx="5" fill="var(--gold)" stroke="var(--ink)" stroke-width="5"/><text y="9" text-anchor="middle" font-size="22" fill="var(--ink)" font-family="JetBrains Mono,monospace">&lt;/&gt;</text></g></g>
    <g class="url urlA" opacity="0"><rect x="560" y="398" width="480" height="40" rx="20" fill="var(--ink)"/><text x="800" y="426" text-anchor="middle" font-size="24" fill="var(--lamp)" font-family="JetBrains Mono,monospace">my-site.netlify.app</text></g>
    <g class="url urlB" opacity="0"><rect x="480" y="398" width="640" height="40" rx="20" fill="var(--curtain)"/><text x="800" y="426" text-anchor="middle" font-size="23" fill="var(--cream)" font-family="JetBrains Mono,monospace">ours: my-site.platform.localhost</text></g>
    <g transform="translate(1490 ${FEET - 6})"><g class="peek" opacity="0"><g transform="translate(-48 -96) scale(${96 / CAST.saboteur.h})">${CAST.saboteur.svg}</g></g></g>
    <rect x="0" y="${FEET}" width="${W}" height="30" fill="#0c0814"/>
    ${seatX.map((x, i) => seat(x, i)).join('')}
    <g transform="translate(${HK} ${FEET})"><ellipse rx="80" ry="10" fill="#000" opacity=".4" cy="6"/><g class="hkw"><g class="hkg"></g></g></g>
    <g class="bubble" opacity="0" transform="translate(34 250)"><path d="M0 0H250Q266 0 266 16V64Q266 80 250 80H236L218 112L196 80H16Q0 80 0 64V16Q0 0 16 0Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      <text class="btxt" x="133" y="55" text-anchor="middle" font-size="30" fill="var(--curtain)" font-family="Space Grotesk,Inter,sans-serif">Roll camera!</text></g>
    ${Rec.svg(2, 17, 'WHAT IS NETLIFY')}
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
  const hk = q('.hkw'), bub = q('.bubble'), btxt = q('.btxt'), parcel = q('.parcel');
  const say = (txt, t, until) => {
    tl.set(btxt, { textContent: txt }, t);
    tl.fromTo(bub, { opacity: 0, scale: .6, svgOrigin: `250 330` }, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(2.5)' }, t);
    tl.to(bub, { opacity: 0, duration: .25 }, until);
  };

  gsap.set(hk, { opacity: 0 });
  gsap.set(hkr, { attr: { 'data-mood': 'happy' } });
  gsap.set(all('.st'), { transformOrigin: '50% 50%' });

  /* 1 bezoekers verschijnen, titel, Hakkochi komt binnen */
  seatX.forEach((x, i) => tl.to(q('.sx' + i + ' .sp'), { opacity: 1, duration: .3 }, .2 + i * .12));
  tl.fromTo(q('.ttl'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(2)' }, .3);
  tl.to(q('.sub2'), { opacity: 1, duration: .4 }, 1.0);
  Move.drop(tl, hk, { at: .5, from: 280 });
  say('Roll camera!', 1.4, 3.3);
  /* 2 drie stations verschijnen */
  [0, 1, 2].forEach(i => tl.fromTo(q('.st' + i), { opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: .4, ease: 'back.out(2)' }, 1.5 + i * .35));
  tl.to(q('.ar1'), { opacity: .8, duration: .3 }, 2.2).to(q('.ar2'), { opacity: .8, duration: .3 }, 2.5);
  /* 3 push: het script valt op station 1 en reist naar de bouwplaats */
  tl.fromTo(parcel, { opacity: 0, y: -90 }, { opacity: 1, y: 0, duration: .5, ease: 'bounce.out' }, 3.3);
  tl.to(q('.st0 .sbox'), { fill: '#ffd876', duration: .2 }, 3.5);
  Move.hop(tl, hk, { at: 3.4, height: 28 });
  tl.to(parcel, { x: SX[1] - SX[0], duration: .9, ease: 'power2.inOut' }, 4.3);
  tl.to(q('.st0 .sbox'), { fill: '#f4efe4', duration: .3 }, 4.5);
  /* 4 build: tandwiel draait, het script verdwijnt erin */
  say('Rolling...', 5.2, 7.2);
  tl.to(q('.st1 .sbox'), { fill: '#ffd876', duration: .2 }, 5.2);
  tl.to(parcel, { opacity: 0, scale: .3, svgOrigin: `${SX[1]} ${SY}`, duration: .35 }, 5.3);
  tl.to(q('.gear'), { rotation: 540, svgOrigin: '0 0', duration: 2.2, ease: 'sine.inOut' }, 5.3);
  tl.set(hkr, { attr: { 'data-mood': 'wow' } }, 5.2);
  /* 5 live: de site staat op een adres, de bezoekers juichen */
  tl.set(hkr, { attr: { 'data-mood': 'happy' } }, 7.4);
  tl.to(q('.st1 .sbox'), { fill: '#f4efe4', duration: .3 }, 7.4);
  tl.to(q('.st2 .sbox'), { fill: '#ffd876', duration: .25 }, 7.6);
  tl.fromTo(q('.globe'), { opacity: 0, scale: .2, svgOrigin: '0 8' }, { opacity: 1, scale: 1, duration: .45, ease: 'back.out(2.4)' }, 7.6);
  say("That's a wrap!", 7.7, 9.6);
  tl.fromTo(q('.urlA'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .45, ease: 'back.out(2)' }, 8.0);
  seatX.forEach((x, i) => tl.fromTo(q('.sx' + i), { y: 0 }, { y: -14, duration: .14, yoyo: true, repeat: 3, ease: 'sine.out' }, 8.2 + i * .15));
  Move.hop(tl, hk, { at: 8.1, height: 40, times: 2 });
  /* 6 onze versie: zelfde idee op een machine */
  tl.to(q('.urlA'), { opacity: 0, duration: .3 }, 10.4);
  tl.fromTo(q('.urlB'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .45, ease: 'back.out(2)' }, 10.7);
  tl.fromTo(q('.peek'), { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: .5, ease: 'back.out(1.6)' }, 11.2);
  tl.to(q('.peek'), { rotation: -6, transformOrigin: '50% 100%', duration: .25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 11.8);
  Rec.blink(addLoop, sc);
  Rec.play(tl, sc, .2, 13);
};
