// Case-study page behaviour. Progressive enhancement: the full narrative is in the HTML and readable
// without this script. Theme, menu and entrance logic mirror scripts/home.ts (kept in step by the
// theme-parity test); homepage-only features (dialog, role cards, headline fit) are intentionally absent.

const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const THEME_KEY = 'man-theme';
const EASE = 'cubic-bezier(.22,.75,.25,1)';

/* ------------------------------------------------------------------ Motion helpers */
const running = new Map<Element, Animation>();
const motionOK = () => !reducedMotion.matches && typeof Element.prototype.animate === 'function';

function stopAnimation(el: Element) {
  const a = running.get(el);
  if (a) { a.cancel(); running.delete(el); }
}
function stopAll() { for (const el of [...running.keys()]) stopAnimation(el); }

/** Animate from a nearly-final, readable state; never hides content while waiting. */
function entrance(el: Element | null, { duration = 460, delay = 0, dy = 8, opacity = 0.88 } = {}) {
  if (!el || !motionOK() || el.contains(document.activeElement)) return;
  stopAnimation(el);
  const a = el.animate(
    [{ opacity, transform: `translateY(${dy}px)` }, { opacity: 1, transform: 'none' }],
    { duration, delay, easing: EASE, fill: 'none' },
  );
  running.set(el, a);
  const done = () => { if (running.get(el) === a) running.delete(el); };
  a.onfinish = done; a.oncancel = done;
}
document.addEventListener('focusin', (e) => {
  for (const el of [...running.keys()]) if (el.contains(e.target as Node)) stopAnimation(el);
});

/* ------------------------------------------------------------------ Theme */
const themeButton = document.querySelector<HTMLButtonElement>('.theme-toggle');

function storedTheme(): string | null {
  try { return localStorage.getItem(THEME_KEY); } catch { return null; }
}
function applyTheme(theme: 'light' | 'dark') {
  root.dataset.theme = theme;
  const light = theme === 'light';
  if (themeButton) {
    const label = light ? 'Switch to dark mode' : 'Switch to light mode';
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
  }
}
applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');

themeButton?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  try { localStorage.setItem(THEME_KEY, next); } catch { /* storage unavailable: choice lasts this visit */ }
  // Palette switches immediately (contrast); only the decorative brand mark softens, 220ms.
  document.querySelectorAll('.brand-logo').forEach((el) => entrance(el, { duration: 220, dy: 0, opacity: 0.9 }));
});
// Follow system changes only while the visitor has not made an explicit choice.
matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
  const saved = storedTheme();
  if (saved !== 'light' && saved !== 'dark') applyTheme(e.matches ? 'light' : 'dark');
});

/* ------------------------------------------------------------------ Navigation */
const navMenu = document.getElementById('nav-menu') as HTMLButtonElement | null;
const siteNav = document.getElementById('site-nav');
const compactNav = matchMedia('(max-width: 1120px)');

function setMenu(open: boolean) {
  if (!navMenu || !siteNav) return;
  navMenu.setAttribute('aria-expanded', String(open));
  navMenu.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  navMenu.textContent = open ? 'Close ×' : 'Menu ☰';
  siteNav.classList.toggle('menu-open', open);
}
navMenu?.addEventListener('click', () => setMenu(navMenu.getAttribute('aria-expanded') !== 'true'));
compactNav.addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    navMenu.focus();
  }
});

// In-page links: the browser scrolls (smoothly unless reduced motion), then keyboard focus moves to the destination.
document.addEventListener('click', (e) => {
  const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link || e.defaultPrevented) return;
  const id = decodeURIComponent(link.getAttribute('href')!.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!target) return;
  if (siteNav?.contains(link) && compactNav.matches) setMenu(false);
  // Guarded refocus (A11Y-08): a Tab that is queued right behind this click would otherwise be undone when this
  // callback runs, so focus is moved only if the visitor has not already moved it to another control.
  const origin = document.activeElement;
  requestAnimationFrame(() => {
    const now = document.activeElement;
    if (now === origin || now === document.body) target.focus({ preventScroll: true });
  });
});

/* ------------------------------------------------------------------ Entrance motion (once) */
let observer: IntersectionObserver | null = null;
function beginMotion() {
  observer?.disconnect();
  observer = null;
  stopAll();
  root.dataset.motion = motionOK() ? 'subtle' : 'reduced';
  if (!motionOK()) return;
  // Hero text: 500ms with 65ms stagger; illustration: 540ms after 100ms.
  // The "In short" summary box is static (no entrance), so it is excluded here.
  document.querySelectorAll('[data-cs-hero-copy] > :not(.cs-summary)').forEach((el, i) => {
    entrance(el, { duration: 500, delay: i * 65, dy: 8, opacity: 0.9 });
  });
  entrance(document.querySelector('[data-cs-illustration]'), { duration: 540, delay: 100, dy: 8, opacity: 0.91 });
  if (!('IntersectionObserver' in window)) return;
  // Sections: once-only 460ms entrance; workflow cards stagger 55ms.
  observer = new IntersectionObserver((items) => {
    for (const item of items) {
      if (!item.isIntersecting) continue;
      const el = item.target as HTMLElement;
      observer?.unobserve(el);
      const order = el.classList.contains('cs-workflow-card') ? Number(el.dataset.csOrder ?? 0) : 0;
      entrance(el, { duration: 460, delay: order * 55, dy: 8, opacity: 0.88 });
    }
  }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
  document
    .querySelectorAll(
      '.cs-article > section:not([data-cs-parts]),' +
      '.cs-article > [data-cs-parts] > .cs-section-no,' +
      '.cs-article > [data-cs-parts] > h2,' +
      '.cs-article > [data-cs-parts] .cs-workflow-card,' +
      '.cs-article > [data-cs-parts] .cs-tools,' +
      '.cs-article > [data-cs-parts] .cs-demo',
    )
    .forEach((el) => observer!.observe(el));
}
// A change of the reduced-motion preference (even mid-animation) stops all non-essential motion.
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    observer?.disconnect(); observer = null; stopAll(); root.dataset.motion = 'reduced';
    document.getAnimations?.().forEach((a) => { try { a.finish(); } catch { a.cancel(); } });
  } else root.dataset.motion = 'subtle';
});
beginMotion();
export {};
