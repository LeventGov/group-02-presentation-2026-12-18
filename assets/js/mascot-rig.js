/* ═════════════ Deck Engine — Reusable Mascot Rig & Finite Presets ═════════════
   Supports:
   1. Hakkochi SVG rig (moods: neutral|happy|warn|wow|focus, props: hammer|lens|broom|point-l|point-r)
   2. Built-in / cached SVG skeleton creatures (robot, fox, dragon, or custom SVG in DECK_CUSTOM_SVGS)
   3. PNG pose sprites (from local mascot cache or ComfyUI + rembg)
   One finite action per slide (no infinite distracting loops); rest() snaps to final pose. */
(() => {
  'use strict';

  const HAKKOCHI_SVG = (() => {
    const INK = '#0f3b3f', CREAM = '#fbf3e2', TEAL = '#12898c', DEEP = '#0f6b6e', GREEN = '#6fcf97', ORANGE = '#f2813a';
    const hand = (cx, cls) => `<circle class="${cls}" cx="${cx}" cy="132" r="11" fill="${CREAM}" stroke="${INK}" stroke-width="4"/>`;
    const rays = (cls, color, d) => `<path class="${cls}" d="${d}" stroke="${color}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    return `<svg class="hkr" viewBox="-10 0 260 240" data-mood="neutral" data-prop="" aria-hidden="true">
  <ellipse class="r-shadow" cx="120" cy="224" rx="70" ry="8" fill="${INK}" opacity=".18"/>
  <g class="r-jump">
    <rect class="r-leg r-leg-l" x="78" y="196" width="26" height="22" rx="9" fill="${DEEP}"/>
    <rect class="r-leg r-leg-r" x="136" y="196" width="26" height="22" rx="9" fill="${DEEP}"/>
    <g class="r-top">
      <rect x="34" y="62" width="172" height="140" rx="16" fill="${TEAL}" stroke="${INK}" stroke-width="6"/>
      <path d="M56 78V186M76 78V186M164 78V186M184 78V186" stroke="${DEEP}" stroke-width="5" stroke-linecap="round"/>
      <rect x="92" y="78" width="56" height="108" rx="8" fill="${CREAM}" stroke="${INK}" stroke-width="5"/>
      <path d="M120 78V98M120 164V186" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <g class="r-face">
        <g class="r-eyes">
          <g class="e-open"><circle cx="106" cy="118" r="8" fill="${INK}"/><circle cx="134" cy="118" r="8" fill="${INK}"/>
            <circle cx="109" cy="115" r="2.8" fill="#fff"/><circle cx="137" cy="115" r="2.8" fill="#fff"/></g>
          <path class="e-happy" d="M97 122q9-13 18 0M125 122q9-13 18 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
          <g class="e-wide"><circle cx="106" cy="117" r="10.5" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="134" cy="117" r="10.5" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
            <circle cx="106" cy="118" r="3.8" fill="${INK}"/><circle cx="134" cy="118" r="3.8" fill="${INK}"/></g>
        </g>
        <path class="mo-smile" d="M110 138q10 9 20 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path class="mo-open" d="M106 134q14 22 28 0z" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <ellipse class="mo-o" cx="120" cy="143" rx="5.5" ry="7" fill="${INK}"/>
        <path class="mo-flat" d="M112 141q8 2 16-1" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <g class="r-blush" fill="${ORANGE}" opacity=".45"><ellipse cx="99" cy="134" rx="6" ry="3.6"/><ellipse cx="141" cy="134" rx="6" ry="3.6"/></g>
      </g>
      <g class="b-ok"><circle cx="186" cy="184" r="14" fill="${GREEN}" stroke="${INK}" stroke-width="4"/><path d="M179 184l5 5 9-10" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g class="b-warn"><circle cx="186" cy="184" r="14" fill="${ORANGE}" stroke="${INK}" stroke-width="4"/><path d="M186 176v9" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="186" cy="192" r="2.4" fill="${INK}"/></g>
      <path class="r-sweat" d="M198 84q-7 10 0 15q7-5 0-15z" fill="#8fd3ee" stroke="${INK}" stroke-width="2.5"/>
      <path d="M120 62V40" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle class="r-glow" cx="120" cy="32" r="18" fill="${GREEN}" opacity=".25"/>
      ${rays('r-sparks', GREEN, 'M96 22l-9-6M144 22l9-6M93 35H80M147 35h13M106 12l-4-9M134 12l4-9')}
      ${rays('r-alert', ORANGE, 'M96 20l-8-7M144 20l8-7M93 33H81M147 33h12')}
      <circle class="r-led" cx="120" cy="32" r="10" fill="${GREEN}" stroke="${INK}" stroke-width="4"/>
      <g class="r-hand-l"><g class="r-swing-l">
        <g class="p-lens"><path d="M8 124L-4 104" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><circle cx="-14" cy="86" r="21" fill="#cdeef0" fill-opacity=".75" stroke="${INK}" stroke-width="6"/><path d="M-26 82q3-10 12-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>
        <g class="p-point-l"><path d="M10 128L-18 112" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M10 128L-18 112" stroke="${CREAM}" stroke-width="6" stroke-linecap="round"/></g>
        ${hand(14, 'h-l')}
      </g></g>
      <g class="r-hand-r"><g class="r-swing-r">
        <g class="p-hammer"><path d="M228 130L246 92" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><rect x="226" y="72" width="42" height="24" rx="6" transform="rotate(26 247 84)" fill="${ORANGE}" stroke="${INK}" stroke-width="4"/></g>
        <g class="p-broom"><path d="M220 104L248 188" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M236 186l24-8 14 34-42 12z" fill="#f4c95d" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M245 196l8 22M257 192l10 21" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>
        <g class="p-point-r"><path d="M230 128L258 112" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M230 128L258 112" stroke="${CREAM}" stroke-width="6" stroke-linecap="round"/></g>
        ${hand(226, 'h-r')}
      </g></g>
    </g>
  </g>
</svg>`;
  })();

  const CREATURES = {
    robot: `<svg viewBox="0 0 100 120" aria-hidden="true"><g class="m-all" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><g class="m-aura" fill="none" stroke="var(--color-accent,#0D9488)" stroke-width="2" stroke-dasharray="3 6"><circle cx="50" cy="62" r="47"/></g><g class="m-leg-l"><rect x="35" y="90" width="10" height="20" rx="4" fill="#94A3B8"/><rect x="31" y="107" width="17" height="9" rx="4" fill="#475569"/></g><g class="m-leg-r"><rect x="55" y="90" width="10" height="20" rx="4" fill="#94A3B8"/><rect x="52" y="107" width="17" height="9" rx="4" fill="#475569"/></g><g class="m-bob"><g class="m-limb-l"><rect x="13" y="62" width="10" height="25" rx="5" fill="#94A3B8"/><circle cx="18" cy="88" r="5" fill="#CBD5E1"/></g><g class="m-limb-r"><rect x="77" y="62" width="10" height="25" rx="5" fill="#94A3B8"/><circle cx="82" cy="88" r="5" fill="#CBD5E1"/></g><g class="m-body"><rect x="23" y="57" width="54" height="38" rx="11" fill="#E2E8F0"/><rect x="38" y="66" width="24" height="14" rx="3" fill="var(--color-accent,#0D9488)"/><path d="M42 73h4l2-4 3 8 2-4h5" fill="none" stroke="#fff" stroke-width="1.8"/></g><g class="m-head"><path d="M50 14V5" fill="none"/><circle cx="50" cy="5" r="4" fill="var(--color-accent,#0D9488)"/><rect x="19" y="13" width="62" height="45" rx="15" fill="#F1F5F9"/><rect x="26" y="21" width="48" height="29" rx="9" fill="#0F172A"/><g class="m-eyes" stroke="none" fill="var(--color-accent-light,#2DD4BF)"><ellipse cx="40" cy="34" rx="5" ry="6.5"/><ellipse cx="60" cy="34" rx="5" ry="6.5"/></g><g class="m-pupils" stroke="none" fill="#fff"><circle cx="42" cy="31.5" r="1.8"/><circle cx="62" cy="31.5" r="1.8"/></g><path class="m-mouth" d="M45 43q5 4 10 0" fill="none" stroke="var(--color-accent-light,#2DD4BF)" stroke-width="2"/><ellipse class="m-blush" cx="31" cy="44" rx="4" ry="2.2" fill="#F472B6" stroke="none"/><ellipse class="m-blush" cx="69" cy="44" rx="4" ry="2.2" fill="#F472B6" stroke="none"/></g><path class="m-sweat" d="M86 18q4 6 0 9q-4-3 0-9z" fill="#7DD3FC" stroke-width="1.5"/></g></g></svg>`,
    fox: `<svg viewBox="0 0 100 120" aria-hidden="true"><g class="m-all" stroke="#3B1D0E" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><g class="m-aura" fill="none" stroke="#FDBA74" stroke-width="2" stroke-dasharray="3 6"><circle cx="50" cy="64" r="46"/></g><g class="m-tail"><path d="M70 96q24-4 22-30q-2-14-12-16q4 16-6 26q-6 6-10 10z" fill="#F97316"/><path d="M80 50q12 2 12 16q-6-4-12-4q4-6 0-12z" fill="#FFF7ED"/></g><g class="m-leg-l"><rect x="36" y="96" width="10" height="16" rx="5" fill="#EA580C"/><ellipse cx="41" cy="113" rx="7" ry="4" fill="#3B1D0E"/></g><g class="m-leg-r"><rect x="54" y="96" width="10" height="16" rx="5" fill="#EA580C"/><ellipse cx="59" cy="113" rx="7" ry="4" fill="#3B1D0E"/></g><g class="m-bob"><g class="m-limb-l"><path d="M28 70q-8 8-6 18q4 3 8 0q0-8 4-14z" fill="#F97316"/></g><g class="m-limb-r"><path d="M72 70q8 8 6 18q-4 3-8 0q0-8-4-14z" fill="#F97316"/></g><g class="m-body"><path d="M30 66q20-10 40 0q6 16 0 32q-20 6-40 0q-6-16 0-32z" fill="#F97316"/><path d="M40 70q10-4 20 0q4 12 0 24q-10 3-20 0q-4-12 0-24z" fill="#FFF7ED" stroke="none"/></g><g class="m-head"><path d="M22 26l6-22l16 16z" fill="#F97316"/><path d="M27 21l2-10l7 8z" fill="#3B1D0E" stroke="none"/><path d="M78 26l-6-22l-16 16z" fill="#F97316"/><path d="M73 21l-2-10l-7 8z" fill="#3B1D0E" stroke="none"/><path d="M18 34q2-18 32-18q30 0 32 18q0 16-14 26q-18 8-36 0q-14-10-14-26z" fill="#F97316"/><path d="M30 44q10 0 20 6q10-6 20-6q-2 12-20 16q-18-4-20-16z" fill="#FFF7ED" stroke="none"/><g class="m-eyes" stroke="none" fill="#3B1D0E"><ellipse cx="37" cy="36" rx="4.5" ry="5.5"/><ellipse cx="63" cy="36" rx="4.5" ry="5.5"/></g><g class="m-pupils" stroke="none" fill="#fff"><circle cx="38.5" cy="34" r="1.6"/><circle cx="64.5" cy="34" r="1.6"/></g><ellipse cx="50" cy="47" rx="3.5" ry="2.6" fill="#3B1D0E" stroke="none"/><path class="m-mouth" d="M46 51q4 3 4 0q0 3 4 0" fill="none" stroke-width="1.8"/><ellipse class="m-blush" cx="28" cy="45" rx="4" ry="2.2" fill="#FB7185" stroke="none"/><ellipse class="m-blush" cx="72" cy="45" rx="4" ry="2.2" fill="#FB7185" stroke="none"/></g><path class="m-sweat" d="M84 22q4 6 0 9q-4-3 0-9z" fill="#7DD3FC" stroke-width="1.5"/></g></g></svg>`,
    dragon: `<svg viewBox="0 0 100 120" aria-hidden="true"><g class="m-all" stroke="#2E1065" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><g class="m-aura" fill="none" stroke="#FCD34D" stroke-width="2" stroke-dasharray="3 6"><circle cx="50" cy="62" r="47"/></g><g class="m-tail"><path d="M68 98q20 4 24-10q2-8-4-12q2 10-8 12q-8 2-14 2z" fill="#8B5CF6"/><path d="M86 74l8-6l-1 10z" fill="#FCD34D"/></g><g class="m-leg-l"><path d="M34 94h12v14q0 6-6 6h-8q-2-4 2-6z" fill="#7C3AED"/></g><g class="m-leg-r"><path d="M54 94h12v14q2 2-2 6h-8q-4 0-2-6z" fill="#7C3AED"/></g><g class="m-bob"><g class="m-limb-l"><path d="M28 66q-20-14-24-2q8 0 6 8q8-2 8 6q6-2 10-6z" fill="#C4B5FD"/></g><g class="m-limb-r"><path d="M72 66q20-14 24-2q-8 0-6 8q-8-2-8 6q-6-2-10-6z" fill="#C4B5FD"/></g><g class="m-body"><path d="M28 66q22-12 44 0q6 16 0 32q-22 6-44 0q-6-16 0-32z" fill="#8B5CF6"/><path d="M42 70h16M41 77h18M41 84h18M42 91h16" fill="none" stroke="#FCD34D" stroke-width="3"/></g><g class="m-head"><path d="M30 22l-6-14l14 8z" fill="#FCD34D"/><path d="M70 22l6-14l-14 8z" fill="#FCD34D"/><path d="M18 38q0-24 32-24q32 0 32 24q0 22-32 24q-32-2-32-24z" fill="#8B5CF6"/><path d="M48 12l2-6l2 6z" fill="#FCD34D"/><g class="m-eyes" stroke="none" fill="#2E1065"><ellipse cx="37" cy="36" rx="5" ry="6.5"/><ellipse cx="63" cy="36" rx="5" ry="6.5"/></g><g class="m-pupils" stroke="none" fill="#FDE68A"><circle cx="38.5" cy="33.5" r="2"/><circle cx="64.5" cy="33.5" r="2"/></g><circle cx="44" cy="47" r="1.3" fill="#2E1065" stroke="none"/><circle cx="56" cy="47" r="1.3" fill="#2E1065" stroke="none"/><path class="m-mouth" d="M42 51q8 5 16 0" fill="none" stroke-width="2"/><path d="M45 52l2 3l2-3" fill="#fff" stroke-width="1"/><ellipse class="m-blush" cx="28" cy="46" rx="4" ry="2.2" fill="#F472B6" stroke="none"/><ellipse class="m-blush" cx="72" cy="46" rx="4" ry="2.2" fill="#F472B6" stroke="none"/></g><path class="m-sweat" d="M86 20q4 6 0 9q-4-3 0-9z" fill="#7DD3FC" stroke-width="1.5"/></g></g></svg>`
  };

  window.createDeckMascot = function createDeckMascot(deckCfg) {
    const cues = (deckCfg && deckCfg.mascotCues) || {};
    const customSvgs = (window.DECK_CUSTOM_SVGS) || {};
    const instances = {};

    Object.keys(cues).forEach(id => {
      const cue = cues[id];
      const host = document.querySelector(`#${id} .hk`);
      if (!cue || !host) return;

      host.classList.add(`pos-${cue.position || 'bottom-right'}`);
      if (cue.size) host.style.setProperty('--h', String(cue.size));

      let markup = '';
      if (cue.kind === 'png' && cue.src) {
        markup = `<img class="hk-png" src="${cue.src}" alt="">`;
      } else if (cue.character === 'hakkochi' || !cue.character) {
        markup = HAKKOCHI_SVG;
      } else if (customSvgs[cue.svgKey]) {
        markup = customSvgs[cue.svgKey];
      } else if (CREATURES[cue.character]) {
        markup = CREATURES[cue.character];
      } else {
        markup = HAKKOCHI_SVG;
      }

      const bubbleHtml = cue.say ? `<div class="hk-bubble">${cue.say}</div>` : '';
      host.innerHTML = bubbleHtml + markup;
      if (!host.querySelector('.hkr')) host.insertAdjacentHTML('afterbegin', '<span class="hk-shadow"></span>');

      instances[id] = {
        cue,
        host,
        bubble: host.querySelector('.hk-bubble'),
        hkr: host.querySelector('.hkr'),
        isHakkochi: !!host.querySelector('.hkr')
      };
    });

    function resetPose(inst, finalState) {
      const { cue, host, bubble, hkr } = inst;
      const parts = host.querySelectorAll('.r-jump,.r-hand-l,.r-hand-r,.r-leg,.r-swing-l,.r-swing-r,.m-bob,.m-head,.m-limb-l,.m-limb-r,.m-leg-l,.m-leg-r,.m-tail,.m-eyes,.m-pupils,.e-open,.hk-shadow,:scope > svg,.hk-png');
      if (parts.length) gsap.set(parts, { x: 0, y: 0, rotation: 0, scale: 1 });
      if (hkr) {
        hkr.dataset.mood = finalState ? (cue.mood || 'neutral') : (cue.action === 'walk-hop' ? 'neutral' : (cue.mood || 'neutral'));
        hkr.dataset.prop = finalState ? (cue.prop || '') : (cue.prop || '');
      }
      if (bubble) {
        gsap.set(bubble, { autoAlpha: finalState ? 1 : 0, y: finalState ? 0 : 8 });
      }
    }

    /* leven na de binnenkomst: ademen, knipperen, staart en hoofd */
    function idle(host, addLoop, delay) {
      if (!addLoop) return;
      const body = host.querySelector('.m-bob, .r-top, .hk-png') || host.querySelector(':scope > svg');
      if (body) Move.breathe(addLoop, body, { delay });
      const eyes = host.querySelectorAll('.m-eyes, .m-pupils, .e-open');
      if (eyes.length) {
        addLoop(gsap.timeline({ delay: delay + 1, repeat: -1, repeatDelay: 3.1 })
          .fromTo(eyes, { scaleY: 1 }, { scaleY: .1, transformOrigin: '50% 50%', duration: .08, yoyo: true, repeat: 1, immediateRender: false }));
      }
      const sway = (el, deg, duration, origin) => el && addLoop(gsap.fromTo(el, { rotation: 0 },
        { rotation: deg, transformOrigin: origin, duration, delay, yoyo: true, repeat: -1, ease: 'sine.inOut', immediateRender: false }));
      sway(host.querySelector('.m-tail'), 9, 1.1, '0% 100%');
      sway(host.querySelector('.m-head'), 3, 2.6, '50% 90%');
    }

    return {
      enter(id, tl, addLoop) {
        const inst = instances[id];
        if (!inst) return;
        const { cue, host, bubble, hkr, isHakkochi } = inst;
        const at = typeof cue.at === 'number' ? cue.at : 0.8;
        const act = cue.action || 'appear';

        resetPose(inst, false);
        if (act === 'none') {
          gsap.set(host, { autoAlpha: 1, x: 0, y: 0, scale: 1 });
          resetPose(inst, true);
          return;
        }

        const bodyJump = host.querySelector(':scope > svg, :scope > img') || host;
        const shadow = host.querySelector('.hk-shadow');
        const hop = (when, height, times = 1) => {
          Move.hop(tl, bodyJump, { at: when, height, times });
          if (shadow) tl.to(shadow, { scale: .65, duration: .26, yoyo: true, repeat: times * 2 - 1, repeatDelay: .08 }, when + .13);
        };
        idle(host, addLoop, at + (act === 'walk-hop' ? 3.6 : 2.2));
        const handR = host.querySelector('.r-hand-r, .m-limb-r');
        const handL = host.querySelector('.r-hand-l, .m-limb-l');
        const legs = host.querySelectorAll('.r-leg-l, .r-leg-r, .m-leg-l, .m-leg-r');
        /* arm omhoog: wezens draaien om de schouder (vleugels maar een stukje), andere rigs schuiven mee */
        const arm = handR && handR.classList.contains('m-limb-r');
        const swing = cue.character === 'dragon' ? 35 : 115;
        /* zwaaiarm vooraan tekenen, anders verdwijnt hij achter hoofd of staart */
        if (arm && swing > 90) [handL, handR].forEach(h => h.parentNode.appendChild(h));
        const face = host.querySelector('.m-head');
        if (face) gsap.set(face, { transformOrigin: '50% 90%' });
        if (arm) {
          const [x, y] = { robot: [82, 65], dragon: [72, 67] }[cue.character] || [73, 73];
          gsap.set(handR, { svgOrigin: `${x} ${y}` });
          gsap.set(handL, { svgOrigin: `${100 - x} ${y}` });
        }
        const up = (el, side) => arm
          ? { rotation: side * swing }
          : { y: -36, rotation: side * 16 };

        if (act === 'walk-hop') {
          const dist = matchMedia('(max-aspect-ratio:1/1)').matches ? 0 : Math.min(window.innerWidth * 0.42, 460);
          gsap.set(host, { autoAlpha: 0, x: -dist, y: 0, scale: 1 });
          tl.to(host, { autoAlpha: 1, duration: 0.35 }, at)
            .to(host, { x: 0, duration: 2.2, ease: 'power1.inOut' }, at + 0.1);
          legs.forEach((leg, i) => {
            tl.to(leg, { y: -9, duration: 0.16, repeat: 11, yoyo: true, ease: 'sine.inOut' }, at + 0.1 + i * 0.16);
          });
          if (hkr) tl.set(hkr, { attr: { 'data-mood': cue.mood || 'happy', 'data-prop': cue.prop || '' } }, at + 2.35);
          tl.to(bodyJump, { rotation: 4, transformOrigin: '50% 100%', duration: .28, repeat: 7, yoyo: true, ease: 'sine.inOut' }, at + 0.1);
          hop(at + 2.4, 28);
          if (handR) {
            tl.to(handR, { ...up(handR, -1), duration: 0.28 }, at + 2.35)
              .to(handR, { y: 0, rotation: 0, duration: 0.3 }, at + 3.1);
          }
        } else {
          gsap.set(host, { autoAlpha: 0, x: 0, y: 16, scale: 0.86 });
          tl.to(host, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.7)' }, at);

          if (act === 'hop' || act === 'cheer') {
            hop(at + 0.35, act === 'cheer' ? 30 : 24, act === 'cheer' ? 2 : 1);
            if (act === 'cheer' && handR && handL) {
              tl.to(handL, { ...up(handL, 1), duration: 0.3, repeat: 1, yoyo: true, repeatDelay: .9 }, at + 0.35)
                .to(handR, { ...up(handR, -1), duration: 0.3, repeat: 1, yoyo: true, repeatDelay: .9 }, at + 0.35);
            }
          } else if (act === 'wave' && handR) {
            tl.to(handR, { ...up(handR, -1), duration: 0.25 }, at + 0.35)
              .to(handR, { rotation: arm ? 30 - swing : 14, duration: 0.18, repeat: 3, yoyo: true, ease: 'sine.inOut' }, at + 0.6)
              .to(handR, { y: 0, rotation: 0, duration: 0.25 }, at + 1.35)
              .to(bodyJump, { rotation: -5, transformOrigin: '50% 100%', duration: .35, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at + 0.35);
          } else if (act === 'wave') {
            tl.to(bodyJump, { rotation: 8, transformOrigin: '50% 100%', duration: .2, yoyo: true, repeat: 5, ease: 'sine.inOut' }, at + 0.4);
          } else if ((act === 'point-l' || act === 'inspect') && hkr) {
            const p = act === 'inspect' ? 'lens' : 'point-l';
            tl.set(hkr, { attr: { 'data-prop': cue.prop || p } }, at + 0.3);
            hop(at + 0.3, 12);
          } else if ((act === 'point-r' || act === 'sweep') && hkr) {
            const p = act === 'sweep' ? 'broom' : 'point-r';
            tl.set(hkr, { attr: { 'data-prop': cue.prop || p } }, at + 0.3);
            hop(at + 0.3, 12);
          } else if (act === 'nod' || act === 'think') {
            const head = host.querySelector('.m-head') || bodyJump;
            const rot = act === 'think' ? -8 : 7;
            tl.to(head, { rotation: rot, duration: 0.24, repeat: 1, yoyo: true, ease: 'sine.inOut' }, at + 0.4);
            if (isHakkochi && act === 'think' && !cue.mood) {
              tl.set(hkr, { attr: { 'data-mood': 'focus' } }, at + 0.3);
            }
          }
        }

        if (bubble) {
          const bAt = act === 'walk-hop' ? at + 2.45 : at + 0.45;
          tl.to(bubble, { autoAlpha: 1, y: 0, duration: 0.32, ease: 'power2.out' }, bAt);
        }
      },

      rest(id) {
        const inst = instances[id];
        if (!inst) return;
        gsap.set(inst.host, { autoAlpha: 1, x: 0, y: 0, scale: 1 });
        resetPose(inst, true);
      }
    };
  };
})();
