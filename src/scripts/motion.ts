import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ── Smooth scroll ─────────────────────────────── */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  window.addEventListener('scroll:lock', () => lenis!.stop());
  window.addEventListener('scroll:unlock', () => lenis!.start());
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (el) { e.preventDefault(); lenis!.scrollTo(el as HTMLElement, { offset: -80 }); }
    }),
  );
}
(window as any).__lenis = lenis;

/* ── Word splitting ────────────────────────────── */
function splitWords(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  nodes.forEach((node) => {
    const text = node.textContent ?? '';
    if (!text.trim()) return;
    const gold = node.parentElement?.closest('.gold');
    const frag = document.createDocumentFragment();
    text.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
      const w = document.createElement('span'); w.className = 'w';
      const wi = document.createElement('span'); wi.className = 'wi' + (gold ? ' gold' : '');
      wi.textContent = part; w.appendChild(wi); frag.appendChild(w);
    });
    node.replaceWith(frag);
  });
  root.classList.add('is-split');
  return root.querySelectorAll<HTMLElement>('.wi');
}

document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
  const words = splitWords(el);
  if (reduce) return;
  const delay = parseFloat(el.dataset.delay ?? '0');
  const immediate = el.hasAttribute('data-split-now');
  gsap.set(words, { yPercent: 110 });
  const anim = { yPercent: 0, duration: immediate ? 0.9 : 1.2, ease: 'expo.out', stagger: immediate ? 0.03 : 0.045, delay: immediate ? 0 : delay };
  if (immediate) {
    window.addEventListener('intro:done', () => gsap.to(words, anim), { once: true });
  } else {
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(words, anim) });
  }
});

/* ── Reveal ────────────────────────────────────── */
if (!reduce) {
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
  });
}

/* ── Parallax ──────────────────────────────────── */
if (!reduce) {
  document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
    const s = parseFloat(el.dataset.speed!);
    gsap.fromTo(el, { yPercent: -s * 50 }, { yPercent: s * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ── Counters ──────────────────────────────────── */
document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
  const end = parseFloat(el.dataset.count!);
  const fmt = (v: number) => Math.round(v).toLocaleString('en-IN');
  if (reduce) { el.textContent = fmt(end); return; }
  const o = { v: 0 };
  ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', onUpdate: () => (el.textContent = fmt(o.v)) }) });
});

/* ── Magnetic + cursor ─────────────────────────── */
if (finePointer && !reduce) {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.25);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
  });

  const cursor = document.querySelector<HTMLElement>('.cursor');
  if (cursor) {
    const dot = cursor.querySelector<HTMLElement>('.cursor-dot')!;
    const ring = cursor.querySelector<HTMLElement>('.cursor-ring')!;
    const label = ring.querySelector('span')!;
    const dx = gsap.quickTo(dot, 'x', { duration: 0.1 }), dy = gsap.quickTo(dot, 'y', { duration: 0.1 });
    const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
    window.addEventListener('mousemove', (e) => { if (cursor.style.opacity !== '1') cursor.style.opacity = '1'; dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
    document.addEventListener('mouseover', (e) => {
      const t = e.target as HTMLElement;
      const view = t.closest<HTMLElement>('[data-cursor]');
      cursor.classList.toggle('is-view', !!view);
      label.textContent = view?.dataset.cursor ?? '';
      cursor.classList.toggle('is-hover', !view && !!t.closest('a, button, summary, input, textarea, select, label'));
    });
    document.addEventListener('mouseleave', () => gsap.to(cursor, { opacity: 0, duration: 0.3 }));
    document.addEventListener('mouseenter', () => gsap.to(cursor, { opacity: 1, duration: 0.3 }));
  }
}

/* ── Tilt cards ────────────────────────────────── */
if (finePointer && !reduce) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, { rotateY: px * 6, rotateX: -py * 6, transformPerspective: 1000, duration: 0.6, ease: 'power3.out' });
      el.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
      el.style.setProperty('--my', `${(py + 0.5) * 100}%`);
    });
    el.addEventListener('mouseleave', () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'power3.out' }));
  });
}

/* ── Spotlight ─────────────────────────────────── */
document.querySelectorAll<HTMLElement>('[data-spot]').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

/* Pages without a preloader start their intro animations immediately */
if (!document.querySelector('[data-preloader]')) {
  requestAnimationFrame(() => window.dispatchEvent(new Event('intro:done')));
}

window.addEventListener('load', () => ScrollTrigger.refresh());

export { gsap, ScrollTrigger, lenis, reduce };
