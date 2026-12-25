// Homepage behaviour. Progressive enhancement: every essential piece of content is in
// the HTML and readable without this script; see the html:not(.js) fallbacks in the stylesheets.

import { createFlowPicture } from './flow-picture';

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
  // Palette switches immediately (contrast); only decorative marks soften, 220ms.
  document.querySelectorAll('.brand-logo, .hero .corner').forEach((el) =>
    entrance(el, { duration: 220, dy: 0, opacity: 0.9 }),
  );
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

// In-page links: let the browser scroll, then move keyboard focus to the destination section.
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

// Active navigation item follows the section in view (no static Home indicator).
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.site-nav a[data-section]')];
const spySections = navLinks
  .map((a) => document.getElementById(a.dataset.section!))
  .filter((s): s is HTMLElement => Boolean(s));
const contactSection = document.getElementById('contact');
let spyFrame = 0;
function updateActiveNav() {
  spyFrame = 0;
  const line = innerHeight * 0.35;
  let current: string | null = spySections[0]?.id ?? null;
  for (const s of spySections) if (s.getBoundingClientRect().top <= line) current = s.id;
  if (contactSection && contactSection.getBoundingClientRect().top <= line) current = null;
  for (const a of navLinks) {
    const on = a.dataset.section === current;
    a.classList.toggle('is-active', on);
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll', () => { if (!spyFrame) spyFrame = requestAnimationFrame(updateActiveNav); }, { passive: true });
addEventListener('resize', () => { if (!spyFrame) spyFrame = requestAnimationFrame(updateActiveNav); });
updateActiveNav();

/* ------------------------------------------------------------------ Hero headline fit (desktop) */
// Approved behaviour: on wide screens the three-line headline grows until its widest line meets the
// supporting paragraph's rendered right edge, bounded by the available height (max 74px).
const title = document.querySelector<HTMLElement>('.hero h1');
const copy = document.querySelector<HTMLElement>('.hero .copy');
const description = document.querySelector<HTMLElement>('.hero .description');
let fitFrame = 0;
function fitHeadline() {
  if (!title || !copy || !description) return;
  title.classList.remove('fit-headline');
  title.style.removeProperty('--fitted-title-size');
  if (!matchMedia('(min-width: 1024px)').matches) return;
  const base = parseFloat(getComputedStyle(title).fontSize);
  const range = document.createRange();
  range.selectNodeContents(description);
  const rects = [...range.getClientRects()];
  if (!rects.length) return;
  const left = title.getBoundingClientRect().left;
  const target = Math.max(...rects.map((r) => r.right)) - left;
  const style = getComputedStyle(copy);
  const bounds = copy.getBoundingClientRect();
  const contentHeight = bounds.height - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
  const otherHeight = [...copy.children]
    .filter((el) => el !== title)
    .reduce((sum, el) => sum + el.getBoundingClientRect().height, 0);
  const maxHeightSize = (contentHeight - otherHeight - 3 * parseFloat(style.rowGap)) / (3 * 1.18);
  const widthLimit = Math.min(target, bounds.right - parseFloat(style.paddingRight) - left) - 1;
  const spans = [...title.querySelectorAll('span')];
  title.classList.add('fit-headline');
  const setSize = (size: number) => title.style.setProperty('--fitted-title-size', `${size}px`);
  let lo = 1;
  let hi = Math.min(74, Math.max(1, maxHeightSize));
  for (let i = 0; i < 15; i++) {
    const mid = (lo + hi) / 2;
    setSize(mid);
    if (Math.max(...spans.map((s) => s.getBoundingClientRect().width)) <= widthLimit) lo = mid; else hi = mid;
  }
  if (lo < Math.min(base, 30)) {
    title.classList.remove('fit-headline');
    title.style.removeProperty('--fitted-title-size');
    return;
  }
  setSize(Math.floor(lo * 10) / 10);
}
const scheduleFit = () => { cancelAnimationFrame(fitFrame); fitFrame = requestAnimationFrame(fitHeadline); };
addEventListener('resize', scheduleFit);
document.fonts?.ready.then(scheduleFit);
document.fonts?.addEventListener?.('loadingdone', scheduleFit);
scheduleFit();

/* ------------------------------------------------------------------ Project preview dialog */
const dialog = document.getElementById('project-dialog') as HTMLDialogElement | null;
// True from opening the preview until focus has been handed back to its trigger (both the browser's own
// restore inside close() and the explicit one below), so that return is not mistaken for a visitor's focus.
let dialogFocusReturn = false;
// True from the preview starting to close until the pointer next moves: closing makes the browser re-send hover to
// whatever is under a pointer that has not moved (before the close event fires), and that is not a visitor hovering.
let previewClosedSincePointerMove = false;
addEventListener('pointermove', () => { previewClosedSincePointerMove = false; }, { passive: true });
if (dialog && typeof dialog.showModal === 'function') {
  const byId = (id: string) => document.getElementById(id)!;
  const closeButton = byId('project-dialog-close') as HTMLButtonElement;
  let origin: HTMLElement | null = null;
  let bodyOverflow = '';

  function openProject(row: HTMLElement) {
    origin = row.querySelector<HTMLElement>('.project-preview-trigger');
    const content = row.querySelector<HTMLElement>('.project-more');
    byId('project-dialog-title').textContent = row.querySelector('h3')!.textContent!.replace(/\s+/g, ' ').trim();
    byId('project-dialog-status').textContent = row.querySelector('.work-status')!.textContent!.trim();
    byId('project-dialog-intro').textContent = row.querySelector('.work-desc')!.textContent!.trim();
    byId('project-dialog-contribution').textContent = content?.querySelector('[data-field="contribution"]')?.textContent?.trim() ?? '';
    byId('project-dialog-workflow').textContent = content?.querySelector('[data-field="workflow"]')?.textContent?.trim() ?? '';
    // Deep Dive exists only for projects with a case-study page: clone the row's real link, else leave none.
    const actions = byId('project-dialog-actions');
    const deepDive = content?.querySelector<HTMLAnchorElement>('a.project-deep-dive');
    actions.replaceChildren(...(deepDive ? [deepDive.cloneNode(true)] : []));
    actions.hidden = !deepDive;
    dialog!.scrollTop = 0;
    bodyOverflow = document.body.style.overflow;
    dialogFocusReturn = true;
    dialog!.showModal();
    document.body.style.overflow = 'hidden';
    closeButton.focus({ preventScroll: true });
  }

  // Only the Preview Project button opens the preview; the rest of the row is not a click or tap target.
  document.querySelectorAll<HTMLElement>('.work-item').forEach((row) => {
    row.querySelector('.project-preview-trigger')?.addEventListener('click', () => openProject(row));
  });

  const closePreview = () => { previewClosedSincePointerMove = true; dialog.close(); };
  closeButton.addEventListener('click', closePreview);
  dialog.addEventListener('cancel', () => { previewClosedSincePointerMove = true; }); // Escape
  dialog.addEventListener('click', (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closePreview();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = bodyOverflow;
    origin?.focus({ preventScroll: true });
    dialogFocusReturn = false;
  });
}

/* ------------------------------------------------------------------ Project card flow pictures (FlowVisual) */
// The page renders the resting state. A play holds the intro title (3s on the once-per-page autoplay, 1.5s on a
// replay), then shows each step for 2.2s (the last for 3s) and returns to rest; triggers are ignored while it plays.
// Autoplay: once per page load, when at least 40% of the picture is on screen. Replays: mouse hover of the row,
// keyboard focus of its Preview button (not the return from the preview), or Play flow (shown only without a fine
// hovering pointer). Activating a step number stops playback and shows that step; leaving the row (or a replay)
// returns to normal. Reduced motion: no autoplay, no motion, no Play flow; the numbers still switch instantly.
// Motion is 2D only (transform, opacity, colour). Nothing that changes is announced: the card and stage are
// aria-hidden and the picture has a fixed visually hidden description.
const FLOW_INTRO_AUTO_MS = 3000;
const FLOW_INTRO_REPLAY_MS = 1500;
const FLOW_STEP_MS = 2200;
const FLOW_LAST_MS = 3000;
const fineHover = matchMedia('(hover: hover) and (pointer: fine)');

document.querySelectorAll<HTMLElement>('[data-flow]').forEach((wrap) => {
  // Showing a state (rest, intro, a step) is shared with the case-study hero: scripts/flow-picture.ts.
  const created = createFlowPicture(wrap);
  if (!created) return;
  const picture = created;
  const visual = wrap.querySelector<HTMLElement>('.work-visual');
  const row = wrap.closest<HTMLElement>('.work-item');
  const playButton = wrap.querySelector<HTMLButtonElement>('[data-flow-play]');
  const trigger = row?.querySelector<HTMLElement>('.project-preview-trigger');
  let timer = 0;
  let playing = false;
  let manual = false;
  let autoplayed = false;

  function rest() {
    clearTimeout(timer);
    timer = 0;
    playing = false;
    manual = false;
    picture.rest();
  }
  function play(introMs: number) {
    if (playing || reducedMotion.matches) return;
    clearTimeout(timer);
    manual = false;
    playing = true;
    picture.showIntro();
    let n = 0;
    const next = () => {
      n += 1;
      if (n > picture.steps) { rest(); return; }
      picture.show(n, manual);
      timer = window.setTimeout(next, n === picture.steps ? FLOW_LAST_MS : FLOW_STEP_MS);
    };
    timer = window.setTimeout(next, introMs);
  }
  const replay = () => play(FLOW_INTRO_REPLAY_MS);

  // Step numbers: show that step (also with reduced motion, instantly). They never open the preview.
  picture.onNumber((n) => {
    clearTimeout(timer);
    timer = 0;
    playing = false;
    manual = true;
    picture.show(n, manual);
  });
  const leave = () => { if (manual) rest(); };
  row?.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') leave(); });
  document.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' && row && !row.contains(e.target as Node)) leave(); });
  row?.addEventListener('focusout', (e) => { const to = e.relatedTarget as Node | null; if (to && !row.contains(to)) leave(); });

  const syncButton = () => { if (playButton) playButton.hidden = fineHover.matches || reducedMotion.matches; };
  syncButton();
  fineHover.addEventListener('change', syncButton);
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches && playing) rest(); syncButton(); });

  // Once per page load, when at least 40% of the picture is on screen.
  if (visual && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      seen.disconnect();
      if (autoplayed || manual) return;
      autoplayed = true;
      play(FLOW_INTRO_AUTO_MS);
    }, { threshold: 0.4 });
    seen.observe(visual);
  }
  playButton?.addEventListener('click', replay);
  row?.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse' && fineHover.matches && !previewClosedSincePointerMove) replay();
  });
  trigger?.addEventListener('focus', () => {
    if (dialogFocusReturn) return;
    let keyboard = true;
    try { keyboard = trigger.matches(':focus-visible'); } catch { /* selector unsupported: treat as keyboard */ }
    if (keyboard) replay();
  });
});

/* ------------------------------------------------------------------ Work Experience role cards */
// Locked: automatic reveal after 1200ms of eligible desktop hover; never while over a button/link;
// a fresh delay starts only after returning to a non-interactive area of the same card.
const ROLE_HOVER_DELAY = 1200;
const ROLE_LEAVE_DEBOUNCE = 160; // existing prototype behaviour, preserved
const hoverOK = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)');

document.querySelectorAll<HTMLElement>('.role-entry').forEach((entry) => {
  const trigger = entry.querySelector<HTMLButtonElement>('.role-trigger')!;
  const panel = document.getElementById(trigger.getAttribute('aria-controls')!)!;
  const summary = entry.querySelector<HTMLElement>('.role-face--summary')!;
  const close = panel.querySelector<HTMLButtonElement>('.role-close')!;
  let pinned = false, dismissed = false, openTimer = 0, closeTimer = 0;
  let pointerInside = false, overAction = false;

  // Initial state (script running): responsibilities face hidden and inert.
  panel.setAttribute('aria-hidden', 'true');
  panel.inert = true;
  summary.setAttribute('aria-hidden', 'false');

  const isOpen = () => panel.getAttribute('aria-hidden') === 'false';
  const clearTimers = () => { clearTimeout(openTimer); clearTimeout(closeTimer); openTimer = 0; closeTimer = 0; };
  const cancelOpen = () => { clearTimeout(openTimer); openTimer = 0; };

  function setOpen(open: boolean) {
    const focusOnPanel = panel.contains(document.activeElement);
    panel.setAttribute('aria-hidden', String(!open));
    panel.inert = !open;
    summary.setAttribute('aria-hidden', String(open));
    summary.inert = open;
    trigger.setAttribute('aria-expanded', String(open));
    entry.classList.toggle('is-active', open);
    entry.classList.toggle('is-pinned', open && pinned);
    if (!open && focusOnPanel) trigger.focus({ preventScroll: true });
  }

  const interactive = (t: EventTarget | null) =>
    t instanceof Element && Boolean(t.closest('button,a,input,select,textarea,[role="button"],[role="link"]'));

  function scheduleOpen() {
    if (openTimer || !hoverOK.matches || !pointerInside || overAction || pinned || dismissed || isOpen()
      || summary.contains(document.activeElement)) return;
    openTimer = window.setTimeout(() => {
      openTimer = 0;
      if (hoverOK.matches && pointerInside && !overAction && !pinned && !dismissed && !isOpen()
        && !summary.contains(document.activeElement)) setOpen(true);
    }, ROLE_HOVER_DELAY);
  }
  function updatePointer(e: PointerEvent) {
    if (!hoverOK.matches || e.pointerType === 'touch') return;
    pointerInside = true;
    if (interactive(e.target)) { overAction = true; cancelOpen(); return; }
    if (overAction) { overAction = false; cancelOpen(); }
    scheduleOpen();
  }

  entry.addEventListener('pointerenter', (e) => { clearTimers(); updatePointer(e); });
  entry.addEventListener('pointermove', updatePointer);
  entry.addEventListener('pointerover', updatePointer);
  entry.addEventListener('focusin', (e) => { if (summary.contains(e.target as Node)) cancelOpen(); });
  entry.addEventListener('pointerleave', () => {
    pointerInside = false; overAction = false; clearTimers(); dismissed = false;
    if (!pinned) closeTimer = window.setTimeout(() => setOpen(false), ROLE_LEAVE_DEBOUNCE);
  });

  trigger.addEventListener('click', () => {
    clearTimers(); pinned = true; dismissed = false; setOpen(true);
    close.focus({ preventScroll: true });
  });
  close.addEventListener('click', () => {
    clearTimers(); pinned = false; dismissed = true; setOpen(false);
    trigger.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || dialog?.open) return;
    if (isOpen() || entry.matches(':hover')) {
      clearTimers(); pinned = false; dismissed = true; setOpen(false);
      if (entry.contains(document.activeElement)) { e.preventDefault(); trigger.focus({ preventScroll: true }); }
    }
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
  const onscreen = (el: Element) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  // Hero: content 500ms with 65ms stagger; portrait 540ms.
  document.querySelectorAll('.hero .copy > *').forEach((el, i) => {
    if (onscreen(el)) entrance(el, { duration: 500, delay: i * 65, dy: 8, opacity: 0.9 });
  });
  const portrait = document.querySelector('.hero .portrait');
  if (portrait && onscreen(portrait)) entrance(portrait, { duration: 540, dy: 0, opacity: 0.91 });
  if (!('IntersectionObserver' in window)) return;
  // Sections below the fold: once-only 460ms entrance.
  observer = new IntersectionObserver((items) => {
    for (const item of items) {
      if (!item.isIntersecting) continue;
      observer?.unobserve(item.target);
      entrance(item.target, { duration: 460, dy: 8, opacity: 0.88 });
    }
  }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
  document
    .querySelectorAll('.work-heading-row,.work-item,.role-intro,.about-heading,.about-bio h3,.about-portrait,.about-bio-copy,.about-capabilities h3,.about-cap-item,.contact-title,.contact-panel')
    .forEach((el) => { if (el.getBoundingClientRect().top >= innerHeight) observer!.observe(el); });
}
// A change of the reduced-motion preference (even mid-animation) stops all non-essential motion.
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    observer?.disconnect(); observer = null; stopAll(); root.dataset.motion = 'reduced';
    // Jump any in-flight CSS transition/animation to its end state.
    document.getAnimations?.().forEach((a) => { try { a.finish(); } catch { a.cancel(); } });
  }
  else root.dataset.motion = 'subtle';
});
beginMotion();
export {};
