/* ═════════════ Deck Engine — Core Presentation Runtime ═════════════
   Controls: ArrowLeft/Right, PageUp/Down, Home/End, Space (pause), C (cinema), A (animations/fx on/off), R (replay).
   Own scene: window.CUSTOM[name] = (tl, sc, addLoop) => {}. It draws inside the slide's .body, which is restored
   before every build, so replay and revisits start from a clean slide.
   Exposes window.Deck = { N, scenes, cur, timeline, goTo, replay, settle, on, emit, still } for headless QA & custom hooks. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const CFG = window.DECK_CONFIG || { motion: 'wipe', slides: {} };
  const CUSTOM = window.CUSTOM || {};

  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let anim = !RM;
  const still = () => RM || !anim;

  function splitText(el, mode) {
    if (!el || el.dataset.split) return [];
    el.dataset.split = '1';
    const txt = el.textContent.trim();
    el.textContent = '';
    el.setAttribute('aria-label', txt);
    const parts = mode === 'ch' ? [...txt] : txt.split(/\s+/);
    return parts.map((p, i) => {
      const mask = document.createElement('span');
      mask.className = mode === 'ch' ? 'ch-m' : 'wm';
      mask.setAttribute('aria-hidden', 'true');
      const inner = document.createElement('span');
      inner.className = mode === 'ch' ? 'ch' : 'w';
      inner.textContent = p === ' ' ? '\u00A0' : p;
      mask.appendChild(inner);
      el.appendChild(mask);
      if (mode !== 'ch' && i < parts.length - 1) el.appendChild(document.createTextNode(' '));
      return inner;
    });
  }

  /* natuurlijke bewegingen voor mascotte en eigen scenes; het element rust op x 0, y 0 */
  const FOOT = '50% 100%';
  /* draaipunt van een ledemaat: data-pivot="x,y" in de coordinaten van de tekening */
  const pivot = el => el.dataset.pivot ? { svgOrigin: el.dataset.pivot.replace(',', ' ') } : { transformOrigin: '50% 10%' };
  /* een figuur uit delen verandert van omvang; een vast draaipunt (data-pivot) voorkomt dat het verschuift */
  const origin = (el, fallback = FOOT) => (el.dataset && el.dataset.pivot ? pivot(el) : { transformOrigin: fallback });
  window.Move = {
    /* echt stappen: benen (.leg-a, .leg-b) om en om, lijf veert en wiegt; x = startpunt, 0 als iets anders verplaatst */
    walk(tl, el, { at = '>', x = -400, duration = 2, steps = 6, swing = 16, lift = 8 } = {}) {
      const w = gsap.timeline({ defaults: { ease: 'sine.inOut' } });
      const body = el.querySelector('.bob') || el;
      const legs = ['.leg-a', '.leg-b'].map(s => el.querySelector(s));
      legs.forEach(l => l && gsap.set(l, pivot(l)));
      const step = duration / steps;
      if (x) w.fromTo(el, { x }, { x: 0, duration, ease: 'none' }, 0);
      for (let i = 0; i < steps; i++) {
        const t = i * step, side = i % 2 ? -1 : 1;
        legs.forEach((l, k) => {
          if (!l) return;
          const dir = k ? -side : side;
          w.to(l, { rotation: dir * swing, duration: step }, t)
            .to(l, { y: dir > 0 ? -lift : 0, duration: step / 2, yoyo: true, repeat: 1 }, t);
        });
        w.to(body, { y: -9, duration: step / 2, yoyo: true, repeat: 1 }, t)
          .to(body, { rotation: side * 4, ...origin(body), duration: step }, t);
      }
      legs.forEach(l => l && w.to(l, { rotation: 0, y: 0, duration: .2 }, duration));
      w.to(body, { rotation: 0, duration: .2 }, duration);
      return tl.add(w, at);
    },
    /* zwaaien met een arm; negatieve hoek = omhoog voor een rechterarm */
    wave(tl, arm, { at = '>', times = 3, from = -6, to = -34 } = {}) {
      gsap.set(arm, pivot(arm));
      const w = gsap.timeline({ defaults: { ease: 'sine.inOut' } });
      w.to(arm, { rotation: to, duration: .25 })
        .to(arm, { rotation: from, duration: .18, yoyo: true, repeat: times * 2 - 1 })
        .to(arm, { rotation: 0, duration: .3 });
      return tl.add(w, at);
    },
    /* aanloop naar achter, uitval, terugveren */
    lunge(tl, el, { at = '>', x = 90 } = {}) {
      const l = gsap.timeline();
      l.to(el, { x: -x * .35, rotation: -9, ...origin(el), duration: .24, ease: 'power2.out' })
        .to(el, { x, rotation: 13, duration: .13, ease: 'power3.in' })
        .to(el, { x: 0, rotation: 0, duration: .45, ease: 'back.out(2)' });
      return tl.add(l, at);
    },
    shake(tl, el, { at = '>', strength = 14, times = 8 } = {}) {
      return tl.fromTo(el, { x: 0 }, { x: strength, duration: .05, yoyo: true, repeat: times - 1, immediateRender: false }, at);
    },
    /* lus: knipperen; lids = oogleden die in rust onzichtbaar zijn */
    blink(addLoop, lids, { delay = 0, every = 2.8 } = {}) {
      gsap.set(lids, { autoAlpha: 0 });
      addLoop(gsap.timeline({ repeat: -1, delay, repeatDelay: every })
        .to(lids, { autoAlpha: 1, duration: .04 }, .5).to(lids, { autoAlpha: 0, duration: .04 }, .66));
    },
    /* lus: heen en weer draaien om het draaipunt */
    sway(addLoop, el, { angle = 8, duration = 1.2, delay = 0, rest = 1.6 } = {}) {
      gsap.set(el, pivot(el));
      addLoop(gsap.timeline({ repeat: -1, delay, repeatDelay: rest })
        .fromTo(el, { rotation: 0 }, { rotation: -angle, duration: duration / 2, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }));
    },
    /* door de knieen, sprong, landing met doorveren */
    hop(tl, el, { at = '>', height = 30, times = 1 } = {}) {
      const j = gsap.timeline();
      for (let i = 0; i < times; i++) {
        j.to(el, { scaleX: 1.1, scaleY: .88, ...origin(el), duration: .13, ease: 'power1.out' })
          .to(el, { y: -height, scaleX: .94, scaleY: 1.08, duration: .26, ease: 'power2.out' })
          .to(el, { y: 0, scaleX: 1, scaleY: 1, duration: .22, ease: 'power2.in' })
          .to(el, { scaleX: 1.08, scaleY: .91, duration: .08, ease: 'power1.out' })
          .to(el, { scaleX: 1, scaleY: 1, duration: .24, ease: 'back.out(3)' });
      }
      return tl.add(j, at);
    },
    /* van boven vallen en neerkomen */
    drop(tl, el, { at = '>', from = 220 } = {}) {
      const d = gsap.timeline();
      d.fromTo(el, { y: -from, opacity: 0 }, { y: 0, opacity: 1, duration: .45, ease: 'power2.in' })
        .to(el, { scaleX: 1.14, scaleY: .84, ...origin(el), duration: .09 })
        .to(el, { scaleX: 1, scaleY: 1, duration: .5, ease: 'elastic.out(1,.5)' });
      return tl.add(d, at);
    },
    /* in een boog aankomen; x en y = startpunt ten opzichte van de eindplek */
    travel(tl, el, { at = '>', x = -300, y = 0, height = 90, duration = 1 } = {}) {
      const t = gsap.timeline();
      t.fromTo(el, { x, rotation: x < 0 ? -12 : 12 }, { x: 0, rotation: 0, transformOrigin: '50% 50%', duration, ease: 'sine.inOut' }, 0)
        .fromTo(el, { opacity: 0 }, { opacity: 1, duration: .2 }, 0)
        .fromTo(el, { y }, { y: Math.min(y, 0) - height, duration: duration / 2, ease: 'sine.out' }, 0)
        .to(el, { y: 0, duration: duration / 2, ease: 'sine.in' }, duration / 2);
      return tl.add(t, at);
    },
    pop(tl, els, { at = '>', stagger = .12 } = {}) {
      return tl.fromTo(els, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, transformOrigin: '50% 50%', duration: .55, stagger, ease: 'back.out(2)' }, at);
    },
    /* lussen: geef delay als hetzelfde element eerst binnenkomt */
    float(addLoop, el, { y = 8, duration = 1.9, delay = 0 } = {}) {
      addLoop(gsap.fromTo(el, { y: 0 }, { y: -y, duration, delay, yoyo: true, repeat: -1, ease: 'sine.inOut', immediateRender: false }));
    },
    breathe(addLoop, el, { amount = .028, duration = 1.7, delay = 0 } = {}) {
      addLoop(gsap.fromTo(el, { scaleX: 1, scaleY: 1 }, { scaleY: 1 + amount, scaleX: 1 - amount / 2, ...origin(el), duration, delay, yoyo: true, repeat: -1, ease: 'sine.inOut', immediateRender: false }));
    }
  };

  const scenes = $$('.scene');
  const N = scenes.length;
  const SPLIT = scenes.map(sc => ({
    words: $$('.h', sc).flatMap(el => splitText(el, 'w')),
    chars: $$('.title-chars', sc).flatMap(el => splitText(el, 'ch'))
  }));

  const mascot = window.createDeckMascot ? window.createDeckMascot(CFG) : { enter(){}, rest(){} };
  const listeners = { goto: [], fx: [] };

  let loops = [];
  const addLoop = t => { loops.push(t); if (still()) t.pause(); };
  const killLoops = () => { loops.forEach(t => t.kill()); loops = []; };
  const E_OUT = 'power3.out';

  const buildNameOf = sc => sc.dataset.build || ((CFG.slides && CFG.slides[sc.id]) || {}).build;
  // untouched markup of every slide with its own scene
  const pristine = scenes.map(sc => {
    const body = buildNameOf(sc) && sc.querySelector(':scope > .body');
    return body ? body.innerHTML : null;
  });

  function buildScene(idx) {
    const sc = scenes[idx];
    const sCfg = (CFG.slides && CFG.slides[sc.id]) || {};
    if (pristine[idx] !== null) {
      const body = sc.querySelector(':scope > .body');
      gsap.killTweensOf(body.querySelectorAll('*'));
      body.innerHTML = pristine[idx];
    }
    const tl = gsap.timeline({ defaults: { ease: E_OUT } });
    const sp = SPLIT[idx];

    if (sp.chars.length) {
      gsap.set(sp.chars, { yPercent: 118 });
      tl.to(sp.chars, { yPercent: 0, duration: 0.95, stagger: 0.03 }, 0);
    }
    if (sp.words.length) {
      gsap.set(sp.words, { yPercent: 118, rotation: 5 });
      tl.to(sp.words, { yPercent: 0, rotation: 0, duration: 0.9, stagger: 0.055 }, 0);
    }

    const fades = $$('.fade, .in', sc);
    if (fades.length) {
      gsap.set(fades, { autoAlpha: 0, y: 16 });
      tl.to(fades, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 }, 0.38);
    }

    $$('[data-stagger]', sc).forEach((grp, k) => {
      const kids = [...grp.children];
      if (!kids.length) return;
      gsap.set(kids, { autoAlpha: 0, y: 20 });
      tl.to(kids, { autoAlpha: 1, y: 0, duration: 0.65, stagger: +grp.dataset.stagger || 0.1 }, 0.5 + k * 0.18);
    });

    $$('[data-count]', sc).forEach((el, k) => {
      const target = parseFloat(el.dataset.count || '0');
      const dec = ((el.dataset.count || '').split('.')[1] || '').length;
      const obj = { v: 0 };
      el.textContent = '0';
      tl.to(obj, {
        v: target,
        duration: 1.35,
        ease: 'power2.out',
        onUpdate() { el.textContent = obj.v.toFixed(dec); }
      }, 0.65 + k * 0.12);
    });

    $$('[data-draw]', sc).forEach((path, k) => {
      const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 1;
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      tl.to(path, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0.45 + k * 0.12);
    });

    const wasEls = $$('.was', sc), nowEls = $$('.now', sc);
    if (wasEls.length && nowEls.length) {
      const flipAt = typeof sCfg.flipAt === 'number' ? sCfg.flipAt : 2.8;
      gsap.set(wasEls, { autoAlpha: 1 });
      gsap.set(nowEls, { autoAlpha: 0 });
      tl.to(wasEls, { autoAlpha: 0, duration: 0.35 }, flipAt)
        .to(nowEls, { autoAlpha: 1, duration: 0.35 }, flipAt + 0.25);
    }

    mascot.enter(sc.id, tl, addLoop);

    const buildName = buildNameOf(sc);
    if (buildName) {
      const moving = () => tl.getChildren().filter(t => t.duration() > .02).length, before = moving(), loopsBefore = loops.length;
      if (typeof CUSTOM[buildName] === 'function') CUSTOM[buildName](tl, sc, addLoop);
      else console.error(`Slide ${sc.id}: window.CUSTOM['${buildName}'] ontbreekt`);
      sc.dataset.moves = moving() - before + loops.length - loopsBefore;
    }
    return tl;
  }

  let cur = -1, playing = true, auto = false, tlIn = null, holdCall = null;
  $('#c-tot').textContent = String(N).padStart(2, '0');
  gsap.set('#bar', { scaleX: 0 });
  if (!anim) document.body.classList.add('fx-off');

  function setLabel(txt) {
    const el = $('#section-label');
    if (!el) return;
    gsap.killTweensOf(el);
    if (still() || cur <= 0) {
      el.textContent = txt || '';
      gsap.set(el, { autoAlpha: 1 });
      return;
    }
    gsap.to(el, {
      autoAlpha: 0,
      duration: 0.2,
      onComplete() {
        el.textContent = txt || '';
        gsap.to(el, { autoAlpha: 1, duration: 0.35 });
      }
    });
  }

  function setPipe(pipeStr) {
    const pipeEl = $('#pipe');
    if (!pipeEl) return;
    const active = (pipeStr || '').split(/\s+/).filter(Boolean).map(s => s.toLowerCase());
    $$('#pipe span').forEach(sp => {
      sp.classList.toggle('on', active.includes((sp.dataset.step || '').toLowerCase()));
    });
  }

  function setPlaying(p) {
    playing = p;
    document.body.classList.toggle('paused', !p);
    gsap.globalTimeline.paused(!p);
    const btn = $('#b-play');
    if (btn) btn.setAttribute('aria-label', p ? 'Pauze (Spatie)' : 'Afspelen (Spatie)');
  }

  function scheduleHold() {
    if (holdCall) { holdCall.kill(); holdCall = null; }
    if (!auto || cur >= N - 1) return;
    const sc = scenes[cur];
    const hold = parseFloat(sc.dataset.hold || '8') || 8;
    holdCall = gsap.delayedCall(hold, () => goTo(cur + 1));
  }

  function runWipe(dir) {
    gsap.fromTo('#wipe i',
      { visibility: 'visible', skewX: -14, x: i => dir > 0 ? -window.innerWidth * (1.1 + i * 0.1) : window.innerWidth * (1.3 + i * 0.1) },
      {
        x: i => dir > 0 ? window.innerWidth * (1.3 + i * 0.1) : -window.innerWidth * (1.1 + i * 0.1),
        duration: 0.85,
        ease: 'power3.inOut',
        stagger: 0.06,
        overwrite: true,
        onComplete() { gsap.set(this.targets(), { visibility: 'hidden' }); }
      }
    );
  }

  function goTo(n) {
    if (n < 0 || n >= N || n === cur) return;
    if (holdCall) { holdCall.kill(); holdCall = null; }
    if (tlIn) tlIn.kill();
    killLoops();
    if (!playing) setPlaying(true);

    const prev = cur;
    const dir = n > prev ? 1 : -1;
    const sc = scenes[n];
    const motionMode = sc.dataset.motion || CFG.motion || 'wipe';
    const moving = !still() && prev >= 0 && motionMode !== 'none';
    cur = n;
    try { history.replaceState(null, '', '#' + (n + 1)); } catch (e) {}

    scenes.forEach((o, i) => {
      if (i !== n && i !== prev) {
        gsap.killTweensOf(o);
        gsap.set(o, { autoAlpha: 0, xPercent: 0, scale: 1 });
      }
    });

    if (!moving) {
      if (prev >= 0) gsap.set(scenes[prev], { autoAlpha: 0 });
      gsap.set(sc, { autoAlpha: 1, xPercent: 0, scale: 1 });
    } else if (motionMode === 'wipe') {
      runWipe(dir);
      gsap.to(scenes[prev], { autoAlpha: 0, scale: 0.92, duration: 0.4, ease: 'power2.in', overwrite: true });
      gsap.fromTo(sc, { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: 0.48, ease: 'power2.out', delay: 0.4, overwrite: true });
    } else if (motionMode === 'slide') {
      gsap.to(scenes[prev], { autoAlpha: 0, xPercent: -4 * dir, duration: 0.65, ease: 'expo.inOut', overwrite: true });
      gsap.fromTo(sc, { autoAlpha: 0, xPercent: 4 * dir }, { autoAlpha: 1, xPercent: 0, duration: 0.75, ease: 'expo.inOut', delay: 0.1, overwrite: true });
    } else {
      gsap.to(scenes[prev], { autoAlpha: 0, duration: 0.4, overwrite: true });
      gsap.fromTo(sc, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, delay: 0.1, overwrite: true });
    }

    document.body.classList.toggle('on-dark', sc.classList.contains('dark'));
    setLabel(sc.dataset.label || '');
    setPipe(sc.dataset.pipe || '');
    $('#c-cur').textContent = String(n + 1).padStart(2, '0');
    gsap.to('#bar', { scaleX: (n + 1) / N, duration: still() ? 0.01 : 0.75, ease: 'expo.inOut', overwrite: true });

    run(prev < 0 ? 0.2 : (motionMode === 'wipe' ? 0.48 : 0.25));
    Deck.emit('goto', n, prev);
  }

  /* builds the current slide and plays it, or shows its end picture */
  function run(delay) {
    const sc = scenes[cur];
    tlIn = buildScene(cur);
    if (still()) {
      tlIn.progress(1);
      mascot.rest(sc.id);
      scheduleHold();
    } else {
      tlIn.delay(delay);
      tlIn.eventCallback('onComplete', scheduleHold);
    }
  }

  function replay() {
    if (cur < 0) return;
    if (holdCall) { holdCall.kill(); holdCall = null; }
    if (tlIn) tlIn.kill();
    killLoops();
    if (!playing) setPlaying(true);
    run(0);
  }

  /* jump to the end picture and freeze the loops (used on screen turn and by qa.py) */
  function settle() {
    if (!tlIn) return;
    if (!playing) setPlaying(true);
    tlIn.delay(0).progress(1);
    loops.forEach(t => t.pause(0));
    mascot.rest(scenes[cur].id);
  }

  // a scene may draw differently in portrait: redraw when the screen turns
  matchMedia('(max-aspect-ratio:1/1)').addEventListener('change', () => {
    if (cur < 0 || pristine[cur] === null) return;
    replay();
    settle();
  });

  function toggleAuto() {
    auto = !auto;
    document.body.classList.toggle('cinema', auto);
    const btn = $('#b-auto');
    if (btn) btn.setAttribute('aria-pressed', String(auto));
    if (auto) {
      if (tlIn && tlIn.progress() === 1) scheduleHold();
    } else if (holdCall) {
      holdCall.kill();
      holdCall = null;
    }
  }

  function toggleAnim() {
    anim = !anim && !RM;
    if (!anim && tlIn) {
      tlIn.progress(1);
      loops.forEach(t => t.pause(0));
      killLoops();
      mascot.rest(scenes[cur].id);
    }
    Deck.emit('fx', anim);
  }

  const Deck = (window.Deck = {
    N,
    scenes,
    get cur() { return cur; },
    get fx() { return anim; },
    RM,
    still,
    get timeline() { return tlIn; },
    goTo,
    replay,
    settle,
    on(ev, fn) { if (listeners[ev]) listeners[ev].push(fn); },
    emit(ev, ...args) { (listeners[ev] || []).forEach(fn => fn(...args)); }
  });

  $('#b-next').addEventListener('click', () => goTo(cur + 1));
  $('#b-prev').addEventListener('click', () => goTo(cur - 1));
  $('#b-play').addEventListener('click', () => setPlaying(!playing));
  $('#b-auto').addEventListener('click', toggleAuto);
  $('#b-replay').addEventListener('click', replay);

  /* inhoud: een knop per slide, titel uit de slide zelf (toets T) */
  const toc = $('#toc'), tocBtn = $('#b-toc');
  const entries = scenes.map((sc, i) => {
    const h = $('.h', sc), b = document.createElement('button'), nr = document.createElement('span');
    nr.textContent = String(i + 1).padStart(2, '0');
    b.append(nr, (h && (h.getAttribute('aria-label') || h.textContent).trim()) || sc.id || 'Slide ' + (i + 1));
    b.addEventListener('click', () => { showToc(false); goTo(i); });
    const li = document.createElement('li'); li.appendChild(b); $('ol', toc).appendChild(li);
    return b;
  });
  function showToc(open) {
    toc.hidden = !open;
    tocBtn.setAttribute('aria-expanded', open);
    entries.forEach((b, i) => b.setAttribute('aria-current', i === cur));
    if (open) entries[cur].focus();
    else if (toc.contains(document.activeElement)) tocBtn.focus();
  }
  tocBtn.addEventListener('click', () => showToc(toc.hidden));
  addEventListener('click', e => { if (!toc.hidden && !toc.contains(e.target) && !tocBtn.contains(e.target)) showToc(false); });

  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    switch (e.key) {
      case 't': case 'T': showToc(toc.hidden); break;
      case 'Escape':     showToc(false); break;
      case 'ArrowRight': case 'PageDown': e.preventDefault(); goTo(cur + 1); break;
      case 'ArrowLeft':  case 'PageUp':   e.preventDefault(); goTo(cur - 1); break;
      case ' ':          e.preventDefault(); setPlaying(!playing); break;
      case 'Home':       goTo(0); break;
      case 'End':        goTo(N - 1); break;
      case 'c': case 'C': toggleAuto(); break;
      case 'a': case 'A': toggleAnim(); break;
      case 'r': case 'R': replay(); break;
    }
  });
  addEventListener('keyup', e => { if (e.key === ' ') e.preventDefault(); });

  let uiTimer;
  addEventListener('mousemove', () => {
    document.body.classList.add('show-ui');
    clearTimeout(uiTimer);
    uiTimer = setTimeout(() => document.body.classList.remove('show-ui'), 2400);
  });

  const ready = document.fonts && document.fonts.ready
    ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))])
    : Promise.resolve();
  ready.then(() => { const h = parseInt((location.hash || '').slice(1), 10); goTo(h >= 1 && h <= N ? h - 1 : 0); });
})();
