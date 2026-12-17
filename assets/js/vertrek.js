/* Slide 1: Vertrek. Donkere filmzaal, aftelklok op het doek, Hakkochi (regisseur) slaat het klapbord dicht,
   de titel verschijnt, "Action!", de lichtbundel zwaait en vier stoelen lichten op met de namen. */
window.CUSTOM.vertrek = (tl, sc, addLoop) => {
  const W = 1600, H = 660, FEET = 636, HK = 250;
  const names = ['Jonas', 'Levent', 'Season', 'Victoria'];
  const seatX = [820, 1000, 1180, 1360];
  sc.classList.add('film-hide');

  /* anime-bezoekers (SVG uit ComfyUI), van achteren: alleen hoofd en schouders boven de rugleuning */
  const who = ['jonas', 'levent', 'season', 'victoria'], bh = [124, 116, 116, 116];
  const bust = i => { const c = CAST[who[i]], k = bh[i] / c.h; return `<g class="sp" opacity="0"><g transform="translate(${-c.w * k / 2} ${-62 - bh[i] + 14}) scale(${k})">${c.svg}</g></g>`; };
  const seat = (x, i) => `<g transform="translate(${x} ${FEET})"><g class="seat sx${i}">
    ${bust(i)}
    <rect x="-46" y="-70" width="92" height="62" rx="14" fill="#5b3f8f" stroke="var(--ink)" stroke-width="5"/>
    <rect x="-30" y="-58" width="60" height="10" rx="5" fill="#7b5cb8" opacity=".7"/>
    <rect x="-56" y="-52" width="14" height="44" rx="6" fill="#43306c" stroke="var(--ink)" stroke-width="4"/>
    <rect x="42" y="-52" width="14" height="44" rx="6" fill="#43306c" stroke="var(--ink)" stroke-width="4"/>
    <g transform="translate(0 40)"><rect class="s-plate" x="-66" y="-22" width="132" height="34" rx="8"/>
      <text class="s-name" x="0" y="2" text-anchor="middle" font-size="22" font-family="JetBrains Mono,monospace">${names[i]}</text></g></g></g>`;

  sc.querySelector('.art').innerHTML = `<svg viewBox="0 -28 ${W} ${H + 28}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd876" stop-opacity=".55"/><stop offset="1" stop-color="#ffd876" stop-opacity="0"/></linearGradient>
      <radialGradient id="glow"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <rect x="0" y="60" width="${W}" height="${H}" fill="var(--night)"/>
    <!-- gordijnen -->
    <path d="M0 60H250Q200 200 236 340Q200 460 250 620H0Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M70 60Q40 300 70 620M140 60Q110 300 140 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <path d="M${W} 60H${W - 250}Q${W - 200} 200 ${W - 236} 340Q${W - 200} 460 ${W - 250} 620H${W}Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M${W - 70} 60Q${W - 40} 300 ${W - 70} 620M${W - 140} 60Q${W - 110} 300 ${W - 140} 620" stroke="var(--curtain-dk)" stroke-width="7" fill="none"/>
    <rect class="dim" x="0" y="60" width="${W}" height="${FEET - 60}" fill="#05030a" opacity="0"/>
    <!-- doek -->
    <rect x="360" y="86" width="880" height="360" rx="10" fill="var(--screen)" stroke="var(--gold)" stroke-width="10"/>
    <rect class="sdark" x="366" y="92" width="868" height="348" rx="6" fill="#141018"/>
    <text class="count" x="800" y="330" text-anchor="middle" font-size="190" fill="var(--screen)" opacity="0" font-family="JetBrains Mono,monospace">3</text>
    <g class="title" opacity="0"><text x="800" y="262" text-anchor="middle" font-size="104" fill="var(--ink)" font-family="Space Grotesk,Inter,sans-serif" letter-spacing="2">The Studio</text>
      <text class="tsub" x="800" y="330" text-anchor="middle" font-size="34" fill="var(--curtain-dk)" font-family="JetBrains Mono,monospace" opacity="0">four people, one film</text></g>
    <rect class="flash" x="366" y="92" width="868" height="348" rx="6" fill="#fff" opacity="0"/>
    <g transform="translate(1490 ${FEET - 6})"><g class="peek" opacity="0"><g transform="translate(-48 -96) scale(${96 / CAST.saboteur.h})">${CAST.saboteur.svg}</g></g></g>
    <!-- projector en lichtbundel -->
    <g transform="translate(800 70)"><g class="proj"><rect x="-26" y="-14" width="52" height="24" rx="6" fill="var(--ink)" stroke="var(--gold)" stroke-width="3"/><circle cx="0" cy="12" r="9" fill="var(--lamp)"/></g></g>
    <g class="beam" opacity="0"><path d="M800 84L420 ${FEET}H1180Z" fill="url(#beam)"/></g>
    <!-- vloer -->
    <rect class="floor" x="0" y="${FEET}" width="${W}" height="30" fill="#1b1326"/>
    ${seatX.map((x, i) => seat(x, i)).join('')}
    <!-- klapbord -->
    <g class="clap" transform="translate(${HK + 190} ${FEET - 110})">
      <rect x="0" y="22" width="100" height="70" rx="5" fill="#1a1a22" stroke="var(--cream)" stroke-width="4"/>
      <path d="M12 52H88M12 72H88" stroke="var(--cream)" stroke-width="3" opacity=".6"/>
      <g class="stick" style="transform-origin:0px 22px"><rect x="0" y="2" width="100" height="20" rx="4" fill="#1a1a22" stroke="var(--cream)" stroke-width="4"/>
        <path d="M14 2L30 22M42 2L58 22M70 2L86 22" stroke="var(--cream)" stroke-width="7"/></g>
    </g>
    <g transform="translate(${HK} ${FEET})"><ellipse class="hks" rx="80" ry="10" fill="#000" opacity=".4" cy="6"/><g class="hkw"><g class="hkg" transform="translate(0 0)"></g></g></g>
    <g class="bubble" opacity="0" transform="translate(${HK + 130} ${FEET - 290})"><path d="M0 0H210Q226 0 226 16V64Q226 80 210 80H64L26 108L36 80H16Q0 80 0 64V16Q0 0 16 0Z" fill="var(--cream)" stroke="var(--ink)" stroke-width="5"/>
      <text x="113" y="56" text-anchor="middle" font-size="40" fill="var(--curtain)" font-family="Space Grotesk,Inter,sans-serif">Action!</text></g>
    ${Rec.svg(1, 17, 'DEPARTURE')}
  </svg>`;

  const q = s => sc.querySelector(s), all = s => [...sc.querySelectorAll(s)];

  /* Hakkochi in regisseurskleren: baret, megafoon in de rechterhand */
  const hkHolder = q('.hkg');
  hkHolder.innerHTML = HAKKOCHI_SVG.replace('<svg ', `<svg x="-170" y="-262" width="340" height="315" overflow="visible" `);
  const hkr = hkHolder.querySelector('.hkr'), top = hkr.querySelector('.r-top');
  top.querySelector('path[d="M120 62V40"]').insertAdjacentHTML('beforebegin', `<g class="beret" transform="rotate(-7 120 64)"><ellipse cx="120" cy="62" rx="64" ry="15" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5"/>
    <path d="M62 62Q66 34 120 32Q174 34 178 62Z" fill="var(--curtain)" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>
    <path d="M86 48Q120 40 154 48" stroke="var(--curtain-dk)" stroke-width="4" fill="none" stroke-linecap="round"/></g>`);
  /* regisseur: geen antenne, ledje of vonken boven de baret */
  top.querySelector('path[d="M120 62V40"]').style.display = 'none';
  top.querySelectorAll('.r-glow,.r-led,.r-sparks,.r-alert').forEach(e => e.style.display = 'none');
  const rhand = hkr.querySelector('.r-swing-r');
  rhand.insertAdjacentHTML('beforeend', `<g class="mega" transform="translate(226 126) rotate(-28)"><path d="M0 -10L56 -34V34L0 10Z" fill="var(--lamp)" stroke="var(--ink)" stroke-width="5" stroke-linejoin="round"/>
    <rect x="-18" y="-12" width="22" height="24" rx="5" fill="var(--ink)"/><path d="M62 -22Q76 0 62 22" stroke="var(--gold)" stroke-width="5" fill="none" stroke-linecap="round"/></g>`);
  const hk = q('.hkw'), clap = q('.clap'), stick = q('.stick');
  const on = (el, t) => tl.set(el, { attr: { 'data-on': 'on' } }, t);

  /* beginstand */
  gsap.set(hk, { opacity: 0 });
  gsap.set(clap, { opacity: 0 });
  gsap.set(stick, { rotation: -38 });
  gsap.set(q('.proj'), { opacity: 0 });
  gsap.set(hkr.querySelector('.mega'), { opacity: 0 });
  gsap.set(hkr, { attr: { 'data-mood': 'neutral' } });

  /* 1 de zaal wordt donker, de projector gaat aan, de aftelklok loopt 3-2-1 */
  tl.to(q('.proj'), { opacity: 1, duration: .4 }, .2);
  tl.to(q('.beam'), { opacity: .7, duration: .5 }, .5);
  [3, 2, 1].forEach((n, i) => {
    const t = .7 + i * .75;
    tl.set(q('.count'), { textContent: n, opacity: 1, scale: 1.25, svgOrigin: '800 260' }, t)
      .to(q('.count'), { scale: 1, duration: .45, ease: 'power2.out' }, t)
      .to(q('.count'), { opacity: .2, duration: .25 }, t + .5);
  });
  /* 2 Hakkochi komt in beeld met klapbord; hij slaat het dicht, flits, titel */
  Move.drop(tl, hk, { at: 1.6, from: 280 });
  tl.to(clap, { opacity: 1, duration: .3 }, 2.2);
  tl.to(q('.count'), { opacity: 0, duration: .1 }, 3.0);
  tl.to(stick, { rotation: 0, duration: .12, ease: 'power3.in' }, 3.0);
  tl.to(clap, { y: 6, duration: .06, yoyo: true, repeat: 1 }, 3.12);
  tl.to(q('.sdark'), { fill: '#f4efe4', duration: .08 }, 3.12);
  tl.fromTo(q('.flash'), { opacity: .9 }, { opacity: 0, duration: .5 }, 3.12);
  tl.fromTo(q('.title'), { opacity: 0, scale: .7, svgOrigin: '800 260' }, { opacity: 1, scale: 1, duration: .5, ease: 'back.out(2)' }, 3.2);
  tl.to(q('.tsub'), { opacity: 1, duration: .4 }, 3.7);
  tl.set(hkr, { attr: { 'data-mood': 'happy' } }, 3.1);
  Move.hop(tl, hk, { at: 3.2, height: 34 });
  /* 3 "Action!" met de megafoon, de lichtbundel zwaait over de zaal */
  tl.set(hkr, { attr: { 'data-mood': 'wow' } }, 4.5);
  tl.to(hkr.querySelector('.mega'), { opacity: 1, duration: .15 }, 4.5);
  tl.to(hkr.querySelector('.r-hand-r'), { y: -34, duration: .25, ease: 'power2.out' }, 4.5);
  tl.fromTo(q('.bubble'), { opacity: 0, scale: .5, svgOrigin: `${HK + 130} ${FEET - 210}` }, { opacity: 1, scale: 1, duration: .35, ease: 'back.out(2.5)' }, 4.6);
  tl.to(q('.beam'), { rotation: -14, svgOrigin: '800 84', duration: .9, ease: 'sine.inOut' }, 4.7)
    .to(q('.beam'), { rotation: 14, duration: 1.6, ease: 'sine.inOut' }, 5.6)
    .to(q('.beam'), { rotation: 0, duration: .8, ease: 'sine.inOut' }, 7.2);
  tl.to(q('.bubble'), { opacity: 0, duration: .3 }, 6.4);
  tl.to(hkr.querySelector('.r-hand-r'), { y: 0, duration: .3 }, 6.4);
  tl.to(q('.dim'), { opacity: .72, duration: .6 }, 2.9);
  tl.to(q('.floor'), { fill: '#0c0814', duration: .6 }, 2.9);
  /* 4 vier stoelen lichten om beurten op */
  seatX.forEach((x, i) => {
    const t = 5.0 + i * .6;
    on(q('.sx' + i), t);
    tl.to(q('.sx' + i + ' .sp'), { opacity: 1, y: 0, duration: .25 }, t);
    tl.fromTo(q('.sx' + i), { y: 0 }, { y: -10, duration: .12, yoyo: true, repeat: 1, ease: 'sine.out' }, t);
  });
  tl.fromTo(q('.peek'), { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: .5, ease: 'back.out(1.6)' }, 8.3);
  tl.to(q('.peek'), { rotation: -6, transformOrigin: '50% 100%', duration: .25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 9.0);
  tl.set(hkr, { attr: { 'data-mood': 'happy' } }, 7.6);
  Move.hop(tl, hk, { at: 7.7, height: 38, times: 2 });
  Move.float(addLoop, q('.proj'), { y: 2, duration: 1.4, delay: 3 });
  Rec.blink(addLoop, sc);
  Rec.play(tl, sc, .2, 10);
};
