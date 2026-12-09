import { gsap } from 'gsap';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

const showNow = (el: HTMLElement) => {
  el.dataset.revealed = '1';
  gsap.set(el, { clearProps: 'transform,opacity' });
};

if (!reduced && reveals.length) {
  document.documentElement.classList.add('js-motion');

  const animateIn = (el: HTMLElement) => {
    if (el.dataset.revealed === '1' || el.dataset.revealing === '1') return;
    el.dataset.revealing = '1';
    const rawDelay = Number(el.dataset.revealDelay || '0');
    /* Normalize legacy millisecond delays (e.g. 70, 120, 180) to seconds and cap for crisp pacing */
    const delay = Number.isFinite(rawDelay)
      ? Math.min(0.28, rawDelay > 2 ? rawDelay / 1000 : Math.max(0, rawDelay))
      : 0;
    gsap.fromTo(
      el,
      { opacity: 0, y: 22 },
      {
        opacity: 1,
        y: 0,
        duration: 0.72,
        delay,
        ease: 'power3.out',
        onComplete: () => {
          el.dataset.revealed = '1';
          delete el.dataset.revealing;
          gsap.set(el, { clearProps: 'transform,opacity' });
        },
      },
    );
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateIn(entry.target as HTMLElement);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -4% 0px' },
  );

  reveals.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.96) {
      showNow(el);
    } else {
      io.observe(el);
    }
  });

  /* Instant failsafe sweep on scroll: any section already scrolled past or inside viewport reveals immediately */
  let sweepTick = false;
  const sweep = () => {
    reveals.forEach((el) => {
      if (el.dataset.revealed === '1') return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) {
        showNow(el);
        io.unobserve(el);
      } else if (r.top < window.innerHeight * 1.05) {
        animateIn(el);
        io.unobserve(el);
      }
    });
    sweepTick = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!sweepTick) {
        sweepTick = true;
        requestAnimationFrame(sweep);
      }
    },
    { passive: true },
  );
  window.setInterval(sweep, 900);
}

/* Active navigation link highlight synced to sections */
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
if (navLinks.length) {
  const targets = navLinks
    .map((a) => {
      const id = a.dataset.navLink;
      return id ? { a, sec: document.querySelector<HTMLElement>(id) } : null;
    })
    .filter((x): x is { a: HTMLAnchorElement; sec: HTMLElement } => Boolean(x?.sec));

  if (targets.length) {
    let navTick = false;
    const syncNav = () => {
      const y = window.innerHeight * 0.34;
      let active: HTMLAnchorElement | null = null;
      for (const { a, sec } of targets) {
        const r = sec.getBoundingClientRect();
        if (r.top <= y && r.bottom >= y) {
          active = a;
          break;
        }
      }
      navLinks.forEach((a) => {
        if (a === active) a.setAttribute('data-active', '');
        else a.removeAttribute('data-active');
      });
      navTick = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!navTick) {
          navTick = true;
          requestAnimationFrame(syncNav);
        }
      },
      { passive: true },
    );
    syncNav();
  }
}
