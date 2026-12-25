// Shared core of the animated record-card picture (components/home/FlowVisual.astro; data in flow-pictures.ts).
// It only applies a state to the DOM: the resting state, the intro, or one step (card values as of that step, the
// spotlight, the stamp, the travelling number and the stage text). Timing and triggers belong to the callers:
// home.ts (homepage cards: play once, hover replay, Play flow) and case-study-hero.ts (case-study hero: loop).
// Motion is 2D only (transform, opacity, colour) and skipped with reduced motion. Nothing that changes is announced:
// the card and stage are aria-hidden and the picture has a fixed visually hidden description.

const FLOW_TRAVEL_MS = 550; // the number's trip to the stage (flow-picture.css); the stage text follows it
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

type FlowData = {
  intro: { title: string; text: string };
  steps: { name: string; sentence: string; changes: { row: string; value: string; tone?: string }[]; stamp: boolean }[];
};

export interface FlowPictureView {
  /** Number of steps. */
  steps: number;
  /** Show step n (1-based). `manual`: chosen by the visitor, so the number is marked aria-current="step". */
  show(n: number, manual: boolean): void;
  showIntro(): void;
  rest(): void;
  /** Enable the step numbers and call `handler(n)` when one is activated. */
  onNumber(handler: (n: number) => void): void;
}

export function createFlowPicture(wrap: HTMLElement): FlowPictureView | null {
  let data: FlowData;
  try { data = JSON.parse(wrap.dataset.flowData ?? ''); } catch { return null; }
  const { intro, steps } = data;
  if (!steps?.length) return null;
  const pic = wrap.querySelector<HTMLElement>('.flow-pic');
  const items = [...wrap.querySelectorAll<HTMLElement>('[data-flow-num]')];
  const buttons = items.map((li) => li.querySelector<HTMLButtonElement>('button')!);
  const homes = items.map((li) => li.querySelector<HTMLElement>('.flow-num-home')!);
  const slot = wrap.querySelector<HTMLElement>('[data-flow-slot]');
  const copy = wrap.querySelector<HTMLElement>('[data-flow-copy]');
  const stageName = wrap.querySelector<HTMLElement>('[data-flow-name]');
  const stageText = wrap.querySelector<HTMLElement>('[data-flow-text]');
  const cardRows = new Map([...wrap.querySelectorAll<HTMLElement>('[data-flow-row]')].map((el) => [el.dataset.flowRow!, el]));
  const values = new Map([...cardRows].map(([key, el]) => [key, el.querySelector('dd')!]));
  const restValues = new Map([...values].map(([key, dd]) => [key, { value: dd.textContent ?? '', tone: dd.dataset.tone }]));
  const stamp = wrap.querySelector<HTMLElement>('[data-flow-stamp]');
  let current = 0; // the step on the stage; 0 = none

  const animate = (el: Element | null | undefined, frames: Keyframe[], options: KeyframeAnimationOptions) => {
    if (el && typeof el.animate === 'function' && !reducedMotion.matches) el.animate(frames, options);
  };

  // The active number travels from its place in the row to the centre of the stage slot.
  function placeActive() {
    if (!current || !slot) return;
    const home = homes[current - 1].getBoundingClientRect();
    const target = slot.getBoundingClientRect();
    const button = buttons[current - 1];
    button.style.setProperty('--flow-dx', `${target.left + target.width / 2 - (home.left + home.width / 2)}px`);
    button.style.setProperty('--flow-dy', `${target.top + target.height / 2 - (home.top + home.height / 2)}px`);
  }
  function setStage(name: string, text: string, delay: number) {
    if (!stageName || !stageText || (stageName.textContent === name && stageText.textContent === text)) return;
    stageName.textContent = name;
    stageText.textContent = text;
    animate(copy, [{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }],
      { duration: 260, delay, easing: 'ease-out', fill: 'backwards' });
  }
  function setValue(key: string, value: string, tone?: string) {
    const dd = values.get(key);
    if (!dd || (dd.textContent === value && dd.dataset.tone === tone)) return;
    dd.textContent = value;
    if (tone) dd.dataset.tone = tone; else delete dd.dataset.tone;
    animate(dd, [{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }], { duration: 240, easing: 'ease-out' });
  }
  function setNumbers(active: number, manual: boolean) {
    items.forEach((li, i) => { li.dataset.state = i + 1 < active ? 'passed' : i + 1 === active ? 'active' : 'todo'; });
    buttons.forEach((b, i) => { if (manual && i + 1 === active) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  }
  function clearSpotlight() {
    for (const el of cardRows.values()) { delete el.dataset.spot; delete el.dataset.dim; }
  }
  function showRestCard() {
    for (const [key, r] of restValues) setValue(key, r.value, r.tone);
  }

  function show(n: number, manual: boolean) {
    const step = steps[n - 1];
    wrap.dataset.flowMode = 'step';
    current = n;
    setNumbers(n, manual);
    placeActive();
    // Card values as of this step.
    const asOf = new Map<string, { value: string; tone?: string }>();
    for (const s of steps.slice(0, n)) for (const c of s.changes) asOf.set(c.row, c);
    for (const key of values.keys()) { const c = asOf.get(key); setValue(key, c?.value ?? '—', c?.tone); }
    // Spotlight the rows this step changes; a step without changes leaves the card fully visible.
    clearSpotlight();
    const changed = new Map(step.changes.map((c) => [c.row, c]));
    if (changed.size) {
      for (const [key, el] of cardRows) {
        const c = changed.get(key);
        if (c) el.dataset.spot = c.tone ?? 'neutral'; else el.dataset.dim = '';
        if (c?.tone === 'warn') {
          animate(el, [{ translate: '0' }, { translate: '-4px' }, { translate: '4px' }, { translate: '-3px' }, { translate: '2px' }, { translate: '0' }],
            { duration: 420, delay: 120, easing: 'ease-in-out' });
        }
      }
    }
    const stampOn = steps.slice(0, n).some((s) => s.stamp);
    if (stampOn && !('flowStamp' in wrap.dataset)) {
      wrap.dataset.flowStamp = '';
      animate(stamp, [{ opacity: 0, scale: 3 }, { opacity: 1, scale: 0.92, offset: 0.65 }, { opacity: 1, scale: 1 }],
        { duration: 520, easing: 'ease-out' });
    } else if (!stampOn) delete wrap.dataset.flowStamp;
    setStage(step.name, step.sentence, reducedMotion.matches ? 0 : FLOW_TRAVEL_MS - 80);
  }
  function showIntro() {
    wrap.dataset.flowMode = 'intro';
    current = 0;
    setNumbers(0, false);
    clearSpotlight();
    showRestCard();
    delete wrap.dataset.flowStamp;
    setStage(intro.title, intro.text, 0);
  }
  function rest() {
    current = 0;
    wrap.dataset.flowMode = 'rest';
    for (const li of items) delete li.dataset.state;
    for (const b of buttons) b.removeAttribute('aria-current');
    clearSpotlight();
    showRestCard();
    delete wrap.dataset.flowStamp;
    setStage(intro.title, intro.text, 0);
  }
  function onNumber(handler: (n: number) => void) {
    buttons.forEach((button, i) => {
      button.disabled = false;
      button.addEventListener('click', () => handler(i + 1));
    });
  }

  if (pic && 'ResizeObserver' in window) new ResizeObserver(placeActive).observe(pic);
  return { steps: steps.length, show, showIntro, rest, onNumber };
}
