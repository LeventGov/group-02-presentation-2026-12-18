/* Gedeelde laag: opnamebalk bovenin elke slide. REC-stip, SCENE n/N, lopende tijdcode, filmstrookrand. */
window.Rec = {
  svg(n, total, name) {
    return `<g class="rec">
      <rect x="40" y="-16" width="1520" height="46" rx="8" fill="#0a0710" stroke="var(--ink)" stroke-width="4" opacity="0" class="rbar"/>
      <g class="rcont" opacity="0">
        <circle class="rdot" cx="72" cy="7" r="9" fill="var(--rec)"/>
        <text x="94" y="15" font-size="22" fill="var(--rec)" font-family="JetBrains Mono,monospace">REC</text>
        <text x="190" y="15" font-size="22" fill="var(--lamp)" font-family="JetBrains Mono,monospace">SCENE ${n}/${total}</text>
        <text x="450" y="15" font-size="22" fill="var(--text-2)" font-family="JetBrains Mono,monospace">${name || ''}</text>
        <text class="rtc" x="1528" y="15" text-anchor="end" font-size="22" fill="var(--text)" font-family="JetBrains Mono,monospace">00:00:00:00</text>
      </g></g>`;
  },
  play(tl, sc, at, dur) {
    const q = s => sc.querySelector(s), tc = q('.rtc'), o = { t: 0 };
    tl.to(q('.rbar'), { opacity: 1, duration: .4 }, at).to(q('.rcont'), { opacity: 1, duration: .4 }, at + .15);
    tl.to(o, { t: dur, duration: dur, ease: 'none', onUpdate() {
      const s = o.t, f = Math.floor((s % 1) * 24), p = v => String(v).padStart(2, '0');
      tc.textContent = `00:${p(Math.floor(s / 60))}:${p(Math.floor(s % 60))}:${p(f)}`;
    } }, at);
  },
  blink(addLoop, sc) {
    addLoop(gsap.timeline({ repeat: -1 }).to(sc.querySelector('.rdot'), { opacity: .15, duration: .5, ease: 'steps(1)' }).to(sc.querySelector('.rdot'), { opacity: 1, duration: .5, ease: 'steps(1)' }));
  }
};
