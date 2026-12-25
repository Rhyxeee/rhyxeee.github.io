// Case-study hero loops (CaseStudyHero.astro): the record-card picture and the "In short" box each loop by
// themselves, independently. Progressive enhancement: the HTML is the full resting state (final card values and
// stamp; no highlighted row), which is also what shows without JavaScript and with reduced motion.
//
// Picture: resting card 2.5s, then steps 1-7 (2.2s each, the last 3s), then again. There is no Play flow button.
// "In short": one row at a time is highlighted for 2.8s (copper bar, tinted band, 2px lift), then 1.5s with none;
// every row stays fully visible and readable.
// Both run only while on screen (and the tab is visible). Each pauses on mouse hover and on keyboard focus (itself or
// a control inside it) and resumes when the pointer or focus leaves; a tap or click on it, or Enter/Space while it
// has focus, toggles a pause that stays. Activating a step number shows that step and pauses until such a toggle.
// Reduced motion: no looping and no motion; the numbers still switch steps (instantly).
// Motion is 2D only (transform, opacity, colour) and every height is fixed, so nothing shifts. Nothing is announced:
// the picture's card and stage are aria-hidden and the box only changes a data attribute.
import { createFlowPicture } from './flow-picture';

const PICTURE_REST_MS = 2500;
const PICTURE_STEP_MS = 2200;
const PICTURE_LAST_MS = 3000;
const SUMMARY_ROW_MS = 2800;
const SUMMARY_NONE_MS = 1500;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

type Phase = { ms: number; enter: () => void };

/** A self-running loop over `phases`, paused while off screen, hovered, keyboard-focused or held by the visitor. */
function createLoop(el: HTMLElement, phases: Phase[], reset: () => void) {
  let index = -1; // phase on show; -1 = the resting state from the HTML
  let remaining = 0;
  let startedAt = 0;
  let timer = 0;
  let onScreen = false;
  let hovered = false;
  let focused = false;
  let held = false;

  const canRun = () => !reducedMotion.matches && onScreen && !document.hidden && !hovered && !focused && !held;
  function schedule() {
    startedAt = performance.now();
    timer = window.setTimeout(() => {
      timer = 0;
      index = (index + 1) % phases.length;
      phases[index].enter();
      remaining = phases[index].ms;
      schedule();
    }, remaining);
  }
  function update() {
    if (canRun()) {
      if (timer) return;
      if (index < 0) { index = 0; phases[0].enter(); remaining = phases[0].ms; }
      schedule();
    } else if (timer) {
      clearTimeout(timer);
      timer = 0;
      remaining = Math.max(0, remaining - (performance.now() - startedAt));
    }
  }
  function toggle() {
    held = !held;
    if (!held && reducedMotion.matches) { index = -1; reset(); }
    update();
  }
  function syncMotion() {
    if (reducedMotion.matches) {
      clearTimeout(timer);
      timer = 0;
      index = -1;
      held = false;
      reset();
      el.removeAttribute('tabindex');
    } else {
      el.tabIndex = 0; // focusable, so keyboard users can pause it
    }
    update();
  }

  el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovered = true; update(); } });
  el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hovered = false; update(); } });
  el.addEventListener('focusin', (e) => {
    let keyboard = true;
    try { keyboard = (e.target as Element).matches(':focus-visible'); } catch { /* selector unsupported: treat as keyboard */ }
    if (keyboard) { focused = true; update(); }
  });
  el.addEventListener('focusout', (e) => {
    const to = e.relatedTarget as Node | null;
    if (!to || !el.contains(to)) { focused = false; update(); }
  });
  el.addEventListener('click', (e) => { if (!(e.target as Element).closest('button')) toggle(); });
  el.addEventListener('keydown', (e) => {
    if (e.target !== el || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    toggle();
  });
  document.addEventListener('visibilitychange', update);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      onScreen = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      update();
    }, { threshold: [0, 0.2] }).observe(el);
  } else {
    onScreen = true;
  }
  reducedMotion.addEventListener('change', syncMotion);
  syncMotion();

  return {
    /** Show phase `i` (already applied by the caller) and keep it until the visitor toggles the pause. */
    hold(i: number) {
      clearTimeout(timer);
      timer = 0;
      held = true;
      index = i;
      remaining = phases[i].ms;
    },
  };
}

/* ------------------------------------------------------------------ Record-card picture */
document.querySelectorAll<HTMLElement>('[data-flow-loop]').forEach((wrap) => {
  const picture = createFlowPicture(wrap);
  const visual = wrap.querySelector<HTMLElement>('.work-visual');
  if (!picture || !visual) return;
  const phases: Phase[] = [
    { ms: PICTURE_REST_MS, enter: () => picture.rest() },
    ...Array.from({ length: picture.steps }, (_, i) => ({
      ms: i + 1 === picture.steps ? PICTURE_LAST_MS : PICTURE_STEP_MS,
      enter: () => picture.show(i + 1, false),
    })),
  ];
  const loop = createLoop(visual, phases, () => picture.rest());
  // A step number shows that step (phase n) and holds it.
  picture.onNumber((n) => {
    picture.show(n, true);
    loop.hold(n);
  });
});

/* ------------------------------------------------------------------ "In short" box */
document.querySelectorAll<HTMLElement>('[data-cs-summary]').forEach((box) => {
  const rows = [...box.querySelectorAll<HTMLElement>('.cs-summary-row')];
  if (!rows.length) return;
  const highlight = (active: number) => rows.forEach((row, i) => {
    if (i === active) row.dataset.active = ''; else delete row.dataset.active;
  });
  createLoop(box, [
    ...rows.map((_, i) => ({ ms: SUMMARY_ROW_MS, enter: () => highlight(i) })),
    { ms: SUMMARY_NONE_MS, enter: () => highlight(-1) },
  ], () => highlight(-1));
});
