/**
 * Lean, failsafe motion choreography (GSAP + IntersectionObserver).
 * - Content stays visible if JS fails or prefers-reduced-motion is enabled.
 * - Handles [data-reveal], [data-hero-line], and [data-nav-link] active states.
 */
import gsap from 'gsap';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const all = <T extends Element>(sel: string) => Array.from(document.querySelectorAll<T>(sel));
const EASE = 'expo.out';

const showNow = (el: HTMLElement) => {
  if (el.dataset.revealed === '1') return;
  el.dataset.revealed = '1';
  el.classList.add('is-in');
  gsap.set(el, { autoAlpha: 1, y: 0, clearProps: 'transform' });
};

const revealAll = () => {
  all<HTMLElement>('[data-reveal]').forEach(showNow);
  all<HTMLElement>('[data-hero-line]').forEach((el) => {
    if (el.dataset.revealed === '1') return;
    el.dataset.revealed = '1';
    gsap.set(el, { yPercent: 0, clearProps: 'transform' });
  });
};

if (reduce) {
  root.classList.remove('motion-ready');
  revealAll();
} else {
  const revealEls = all<HTMLElement>('[data-reveal]');
  gsap.set(revealEls, { autoAlpha: 0, y: 24 });

  const heroLines = all<HTMLElement>('[data-hero-line]');
  gsap.set(heroLines, { yPercent: 122 });

  root.classList.add('motion-ready');

  const fadeUp = (el: HTMLElement) => {
    if (el.dataset.revealed === '1') return;
    el.dataset.revealed = '1';
    el.classList.add('is-in');
    gsap.to(el, {
      autoAlpha: 1,
      y: 0,
      duration: 0.92,
      ease: EASE,
      delay: Number(el.dataset.revealDelay ?? 0) / 1000,
      clearProps: 'transform',
    });
  };

  /* Immediate hero entrance */
  heroLines.forEach((el) => {
    el.dataset.revealed = '1';
    gsap.to(el, {
      yPercent: 0,
      duration: 1.08,
      ease: EASE,
      delay: Number(el.dataset.heroLineDelay ?? 0) / 1000 + 0.08,
      clearProps: 'transform',
    });
  });

  const observed = new Map<Element, () => void>();
  revealEls.forEach((el) => observed.set(el, () => fadeUp(el)));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const run = observed.get(entry.target);
          io.unobserve(entry.target);
          run?.();
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0 },
    );
    observed.forEach((_, el) => io.observe(el));

    /* Failsafe sweep so rapid jumps never strand hidden elements */
    const pending = new Set<Element>(observed.keys());
    const sweep = () => {
      pending.forEach((el) => {
        if ((el as HTMLElement).dataset.revealed === '1') {
          pending.delete(el);
          return;
        }
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.15) {
          observed.get(el)?.();
          pending.delete(el);
        }
      });
      if (pending.size === 0) window.clearInterval(timer);
    };
    const timer = window.setInterval(sweep, 700);
    window.setTimeout(sweep, 900);
  } else {
    revealAll();
  }

  if (window.location.hash) revealAll();
  window.addEventListener('hashchange', () => window.setTimeout(revealAll, 300));
  window.addEventListener('beforeprint', revealAll);

  /* Active section nav highlight */
  const navLinks = all<HTMLAnchorElement>('[data-nav-link]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    const targets = navLinks
      .map((a) => document.querySelector<HTMLElement>(a.dataset.navLink ?? ''))
      .filter((el): el is HTMLElement => !!el);

    const setActive = (id: string) => {
      navLinks.forEach((a) => {
        const on = a.dataset.navLink === id;
        a.toggleAttribute('data-active', on);
      });
    };

    const navIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive('#' + e.target.id);
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 },
    );
    targets.forEach((el) => navIo.observe(el));
  }
}

export {};
