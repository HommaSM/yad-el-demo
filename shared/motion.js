/* GSAP + Lenis layer for all five demos. site.js keeps content and routing and only emits events. */
(() => {
if (!window.gsap || !window.ScrollTrigger) return;
const root = document.documentElement;
const mm = gsap.matchMedia();
gsap.registerPlugin(ScrollTrigger);
gsap.config({ nullTargetWarn: false });
if (window.SplitText) gsap.registerPlugin(SplitText);

mm.add('(prefers-reduced-motion: no-preference)', () => {
  root.classList.add('motion');
  const theme = document.body.className.match(/t-(\w+)/)?.[1];
  const fine = matchMedia('(pointer:fine)').matches;
  const off = new AbortController();
  const on = (t, type, fn) => t.addEventListener(type, fn, { signal: off.signal, passive: true });
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  let lenis, raf;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: .09, prevent: n => n.tagName === 'TEXTAREA' });
    lenis.on('scroll', ScrollTrigger.update);
    raf = t => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
  }

  const bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'progress' }));
  const curtain = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'curtain', textContent: 'יד אל' }));
  bar.setAttribute('aria-hidden', 'true'); curtain.setAttribute('aria-hidden', 'true');
  const onScroll = () => {
    const max = root.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    $('header').classList.toggle('scrolled', scrollY > 8);
  };
  on(window, 'scroll', onScroll);

  // Cursor light on cards, magnetic pull on buttons.
  if (fine) {
    on(document, 'pointermove', e => {
      const c = e.target.closest('.tile,.s-card,.don-box');
      if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }
    });
    $$('.hero .btn, .cta-band .btn, .head-donate').forEach(b => {
      const x = gsap.quickTo(b, 'x', { duration: .4, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .4, ease: 'power3' });
      on(b, 'pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .25); y((e.clientY - r.top - r.height / 2) * .35); });
      on(b, 'pointerleave', () => { x(0); y(0); });
    });
  }

  let ctx;
  const page = () => $('[data-page]:not([hidden])');

  function build(intro) {
    ctx?.revert();
    const p = page();
    ctx = gsap.context(() => {
      const home = p.dataset.page === 'home';
      if (home && THEMES[theme]) THEMES[theme]({ p, on, intro, fine });
      if (intro) {
        const h = $('h1', p);
        if (h) words(h, { delay: .15 });
        const rest = $$(home ? '.hero .kicker, .hero .sub, .hero .ctas, .hero .langs-row' : '.page-head .back, .page-head .lead', p);
        if (rest.length) gsap.from(rest, { y: 26, autoAlpha: 0, duration: .9, stagger: .12, delay: .35, ease: 'power3.out', clearProps: 'transform,opacity,visibility' });
      }
      $$('.band h2, .verse blockquote', p).forEach(h => words(h, { scrollTrigger: { trigger: h, start: 'top 88%', once: true } }));
      reveal($$('.tile,.s-card,.n-card,.person,.beliefs li,.ticks li,.row,.don-box,.photo,.map,form', p));
      $$('.bar-track i', p).forEach(i => gsap.from(i, { scaleX: 0, transformOrigin: '0 50%', duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: i, start: 'top 94%', once: true } }));
      $$('.photo', p).forEach(el => gsap.fromTo(el, { backgroundPositionY: '0%' }, { backgroundPositionY: '100%', ease: 'none', scrollTrigger: { trigger: el, scrub: true } }));
    });
    ScrollTrigger.refresh();
    onScroll();
  }

  // Words only: letters would break Hebrew and Ukrainian shaping.
  function words(el, vars) {
    if (!window.SplitText) return;
    const s = SplitText.create(el, { type: 'words', mask: 'words', aria: 'auto' });
    s.masks.forEach(m => { m.style.paddingBlock = '.12em'; m.style.marginBlock = '-.12em'; m.style.verticalAlign = 'top'; });
    gsap.from(s.words, { yPercent: 115, rotate: 4, duration: 1.1, stagger: .055, ease: 'power4.out', ...vars });
  }

  function reveal(els) {
    if (!els.length) return;
    gsap.set(els, { y: 48, autoAlpha: 0, transition: 'none' });
    ScrollTrigger.batch(els, {
      start: 'top 92%', once: true,
      onEnter: b => gsap.to(b, { y: 0, autoAlpha: 1, duration: .9, stagger: .09, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity,visibility,transition' })
    });
  }

  const showCards = () => { const c = $$('.s-card,.n-card,.tile,.row,.ticks li,.beliefs li,.person'); gsap.killTweensOf(c); gsap.set(c, { clearProps: 'transform,opacity,visibility,transition' }); };

  on(document, 'yadel:page', () => {
    lenis?.scrollTo(0, { immediate: true, force: true });
    gsap.killTweensOf(curtain);
    gsap.fromTo(curtain, { autoAlpha: 1, clipPath: 'inset(0% 0 0% 0)' }, { clipPath: 'inset(0% 0 100% 0)', duration: .75, ease: 'power4.inOut', onComplete: () => gsap.set(curtain, { autoAlpha: 0 }) });
    build(true);
  });
  // Split text must be restored before the new language is written into the nodes.
  on(document, 'yadel:before-lang', () => { ctx?.revert(); ctx = null; });
  on(document, 'yadel:lang', () => { if (page()) { build(false); ScrollTrigger.getAll().forEach(t => t.animation?.progress(1)); showCards(); } });
  on(document, 'yadel:filter', () => { showCards(); ScrollTrigger.refresh(); });

  const THEMES = {
    // 1. Sunrise: the sun rises, rings draw themselves, rays fan out and follow the cursor.
    gold({ p, intro, on, fine }) {
      const sun = $('.sun', p), svg = $('svg', sun), lines = $$('line', sun), rings = $$('circle[fill=none]', sun);
      const rays = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      for (let i = 0; i < 48; i++) {
        const a = i / 48 * Math.PI * 2, l = document.createElementNS(rays.namespaceURI, 'line'), far = i % 2 ? 172 : 190;
        Object.entries({ x1: 200 + Math.cos(a) * 146, y1: 200 + Math.sin(a) * 146, x2: 200 + Math.cos(a) * far, y2: 200 + Math.sin(a) * far, stroke: '#c9a35d', 'stroke-width': 1, opacity: .55 }).forEach(([k, v]) => l.setAttribute(k, v));
        rays.appendChild(l);
      }
      svg.appendChild(rays);
      gsap.to(rays, { rotation: 360, svgOrigin: '200 200', duration: 90, repeat: -1, ease: 'none' });
      if (intro) {
        gsap.from(sun, { y: 140, scale: .7, autoAlpha: 0, duration: 1.8, ease: 'expo.out' });
        rings.forEach((c, i) => { const len = 2 * Math.PI * c.r.baseVal.value; gsap.fromTo(c, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2, delay: .3 + i * .25, ease: 'power2.inOut' }); });
        gsap.from([...lines, ...rays.children], { scale: 0, svgOrigin: '200 200', duration: 1.2, stagger: .012, delay: .6, ease: 'back.out(1.6)' });
        gsap.from($('.mark', sun), { scale: 1.4, autoAlpha: 0, filter: 'blur(14px)', duration: 1.4, delay: .7, ease: 'power3.out', clearProps: 'filter' });
      }
      gsap.to(sun, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: $('.hero', p), start: 'top top+=72', end: 'bottom top', scrub: true } });
      if (fine) {
        const x = gsap.quickTo($('.mark', sun), 'x', { duration: .8 }), y = gsap.quickTo($('.mark', sun), 'y', { duration: .8 });
        on($('.hero', p), 'pointermove', e => { x((e.clientX / innerWidth - .5) * 34); y((e.clientY / innerHeight - .5) * 34); });
      }
    },
    // 2. The menorah is lit from the servant light outwards, embers rise, a warm light follows the cursor.
    abend({ p, intro, on, fine }) {
      const hero = $('.hero', p), flames = $$('.flame-wrap', p);
      if (intro && flames.length) {
        const order = [3, 2, 4, 1, 5, 0, 6].map(i => flames[i]);
        gsap.from(order, { scale: 0, autoAlpha: 0, transformOrigin: '50% 100%', duration: .8, stagger: .22, delay: .5, ease: 'back.out(3)' });
        gsap.from($('.menorah g', p), { autoAlpha: 0, y: 40, duration: 1.2, ease: 'power3.out' });
        gsap.from(hero, { filter: 'brightness(.25)', duration: 2.6, ease: 'power2.inOut', clearProps: 'filter' });
      }
      const c = Object.assign(document.createElement('canvas'), { className: 'fx-canvas' });
      c.setAttribute('aria-hidden', 'true'); hero.prepend(c);
      const g = c.getContext('2d'), mouse = { x: -999, y: -999 };
      let w, h, seen = true;
      const size = () => { w = c.width = hero.clientWidth; h = c.height = hero.clientHeight; };
      size(); on(window, 'resize', size);
      const dots = Array.from({ length: innerWidth < 700 ? 40 : 90 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + .5, v: Math.random() * .0012 + .0004, ph: Math.random() * 7 }));
      const draw = t => {
        if (!seen) return;
        g.clearRect(0, 0, w, h);
        if (fine) { const l = g.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260); l.addColorStop(0, 'rgba(243,194,94,.14)'); l.addColorStop(1, 'rgba(243,194,94,0)'); g.fillStyle = l; g.fillRect(0, 0, w, h); }
        dots.forEach(d => { d.y -= d.v; if (d.y < 0) { d.y = 1; d.x = Math.random(); }
          g.globalAlpha = .25 + .6 * Math.abs(Math.sin(t * 1.4 + d.ph)) * d.y; g.fillStyle = '#f3c25e';
          g.beginPath(); g.arc(d.x * w + Math.sin(t + d.ph) * 14, d.y * h, d.r, 0, 7); g.fill(); });
        g.globalAlpha = 1;
      };
      gsap.ticker.add(draw);
      ScrollTrigger.create({ trigger: hero, onToggle: s => { seen = s.isActive; } });
      on(hero, 'pointermove', e => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
      return () => { gsap.ticker.remove(draw); c.remove(); };
    },
    // 3. Through the gate: scrolling walks the camera into the arch.
    stein({ p, intro }) {
      const hero = $('.hero', p), gate = $('.gate', p), text = $('.hero-text', p);
      if (intro) gsap.from(gate, { clipPath: 'inset(100% 0 0 0)', duration: 1.6, ease: 'expo.inOut', clearProps: 'clipPath' });
      const m = gsap.matchMedia();
      m.add('(min-width: 900px) and (min-height: 640px)', () => {
        gsap.set(hero, { overflow: 'hidden', minHeight: () => innerHeight - 72 });
        const centre = () => hero.clientWidth / 2 - (gate.getBoundingClientRect().left + gate.getBoundingClientRect().width / 2 - hero.getBoundingClientRect().left);
        gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top 72px', end: '+=110%', pin: true, scrub: .6, invalidateOnRefresh: true } })
          .to(text, { xPercent: -40, autoAlpha: 0, duration: .35 }, 0)
          .to(gate, { x: centre, duration: .45, ease: 'power1.inOut' }, 0)
          .to(gate, { scale: 5.2, transformOrigin: '50% 72%', duration: 1, ease: 'power2.in' }, .2)
          .to(gate, { autoAlpha: 0, duration: .2 }, 1);
      });
      return () => m.revert();
    },
    // 4. Kinetic type: a giant outlined name slides with the scroll, the marquee reacts to scroll speed.
    modern({ p, intro }) {
      const mq = $('.marquee', p), big = document.createElement('div');
      big.className = 'bigword'; big.setAttribute('aria-hidden', 'true'); big.textContent = 'YAD EL · יד אל · YAD EL · יד אל';
      mq.after(big);
      gsap.fromTo(big, { xPercent: 0 }, { xPercent: -45, ease: 'none', scrollTrigger: { trigger: big, start: 'top bottom', end: 'bottom top', scrub: .5 } });
      const skew = gsap.quickTo(mq, 'skewY', { duration: .5, ease: 'power3' });
      ScrollTrigger.create({ onUpdate: s => { const v = gsap.utils.clamp(-5, 5, s.getVelocity() / -350); skew(v); mq.getAnimations?.({ subtree: true }).forEach(a => { a.playbackRate = 1 + Math.abs(v) * 1.5; }); gsap.delayedCall(.2, () => skew(0)); } });
      if (intro) gsap.from($('.greet', p), { clipPath: 'inset(0 100% 0 0)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath' });
      return () => big.remove();
    },
    // 5. The tallit is woven: stripes run in from both sides, the fringes swing with the scroll.
    tallit({ p, intro, on, fine }) {
      const stripes = $$('.stripes i', p), threads = $$('.fringe i', p);
      if (intro) {
        gsap.from(stripes, { scaleX: 0, transformOrigin: i => i % 2 ? '100% 50%' : '0% 50%', duration: 1.6, stagger: .09, ease: 'expo.inOut' });
        gsap.from($('.he-big', p), { scale: 1.5, autoAlpha: 0, filter: 'blur(16px)', duration: 1.4, delay: .5, ease: 'power3.out', clearProps: 'filter' });
        gsap.from(threads, { scaleY: 0, duration: 1.4, delay: .8, stagger: { amount: .8, from: 'center' }, ease: 'elastic.out(1,.5)' });
      }
      const swing = gsap.quickTo(threads, 'skewX', { duration: .8, ease: 'power2' });
      let calm;
      const kick = v => { swing(v); calm?.kill(); calm = gsap.delayedCall(.15, () => swing(0)); };
      ScrollTrigger.create({ onUpdate: s => kick(gsap.utils.clamp(-28, 28, s.getVelocity() / -60)) });
      if (fine) on($('.hero', p), 'pointermove', e => kick(gsap.utils.clamp(-18, 18, e.movementX)));
    }
  };

  document.fonts.ready.then(() => { if (!off.signal.aborted) build(true); });

  return () => {
    off.abort(); ctx?.revert(); ctx = null; bar.remove(); curtain.remove(); root.classList.remove('motion');
    if (lenis) { gsap.ticker.remove(raf); lenis.destroy(); }
  };
});
})();
