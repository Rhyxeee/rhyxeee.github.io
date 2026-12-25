// Project 01 (CRM) demonstration behaviour (components/demonstrations/P01Demonstration.astro).
// Progressive enhancement: the HTML shows everything. html.js (set in the layout head) lets the CSS show the interactive
// state from the first paint; this script wires it up.
// - Tabs: WAI-ARIA tabs with arrow keys, Home and End; #callable opens the second tab.
// - A lead's journey: one step at a time (numbers, Back, Next) or all steps ("Read all steps").
// - Who can be called: "Before the rule" or "With the rule".
// Nothing changes by itself. Changes that follow a button press are announced through a polite status line.
export {};

const root = document.querySelector<HTMLElement>('[data-dm-root]');
if (root) {
  /* ------------------------------------------------------------------ Tabs */
  const tablist = root.querySelector<HTMLElement>('[data-dm-tablist]');
  const tabs = tablist ? [...tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]')] : [];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls') ?? ''));

  function select(index: number, focus: boolean) {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      const panel = panels[i];
      if (panel) { if (on) panel.dataset.dmActive = ''; else delete panel.dataset.dmActive; }
    });
    if (focus) tabs[index].focus();
  }

  if (tabs.length && panels.every(Boolean)) {
    panels.forEach((panel, i) => {
      panel!.setAttribute('role', 'tabpanel');
      panel!.setAttribute('aria-labelledby', tabs[i].id);
    });
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i, false));
      tab.addEventListener('keydown', (e) => {
        const last = tabs.length - 1;
        const to = e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
          : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
          : e.key === 'Home' ? 0
          : e.key === 'End' ? last
          : -1;
        if (to < 0) return;
        e.preventDefault();
        select(to, true);
      });
    });
    const fromHash = panels.findIndex((p) => location.hash === `#${p!.id}`);
    select(fromHash > 0 ? fromHash : 0, false);
  }

  /* ------------------------------------------------------------------ A lead's journey */
  const journey = root.querySelector<HTMLElement>('#journey');
  if (journey) {
    const steps = [...journey.querySelectorAll<HTMLElement>('[data-dm-step]')];
    const numbers = [...journey.querySelectorAll<HTMLButtonElement>('[data-dm-goto]')];
    const back = journey.querySelector<HTMLButtonElement>('[data-dm-back]');
    const next = journey.querySelector<HTMLButtonElement>('[data-dm-next]');
    const all = journey.querySelector<HTMLButtonElement>('[data-dm-all]');
    const status = journey.querySelector<HTMLElement>('[data-dm-step-status]');
    let current = 1;

    const title = (n: number) => steps[n - 1]?.querySelector('h3')?.textContent ?? '';
    function show(n: number, announce: boolean) {
      current = Math.min(Math.max(n, 1), steps.length);
      steps.forEach((s, i) => { if (i + 1 === current) s.dataset.dmCurrent = ''; else delete s.dataset.dmCurrent; });
      numbers.forEach((b, i) => { if (i + 1 === current) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      // aria-disabled (not disabled) keeps focus on the button at either end.
      back?.setAttribute('aria-disabled', String(current === 1));
      next?.setAttribute('aria-disabled', String(current === steps.length));
      if (announce && status) status.textContent = `Step ${current} of ${steps.length}: ${title(current)}`;
    }
    numbers.forEach((b, i) => b.addEventListener('click', () => show(i + 1, true)));
    back?.addEventListener('click', () => { if (current > 1) show(current - 1, true); });
    next?.addEventListener('click', () => { if (current < steps.length) show(current + 1, true); });
    all?.addEventListener('click', () => {
      const reading = journey.dataset.dmSteps === 'all';
      journey.dataset.dmSteps = reading ? 'one' : 'all';
      all.textContent = reading ? 'Read all steps' : 'One step at a time';
      if (status) status.textContent = reading ? `One step at a time. Step ${current} of ${steps.length}: ${title(current)}` : `All ${steps.length} steps shown.`;
    });
    show(1, false);
  }

  /* ------------------------------------------------------------------ Who can be called */
  const callable = root.querySelector<HTMLElement>('#callable');
  if (callable) {
    const buttons = [...callable.querySelectorAll<HTMLButtonElement>('[data-dm-view-btn]')];
    const status = callable.querySelector<HTMLElement>('[data-dm-view-status]');
    buttons.forEach((button) => button.addEventListener('click', () => {
      const view = button.dataset.dmViewBtn === 'with' ? 'with' : 'before';
      if (callable.dataset.dmView === view) return;
      callable.dataset.dmView = view;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      const note = callable.querySelector(`.dm-note--${view}`)?.textContent ?? '';
      if (status) status.textContent = `${button.textContent}. ${note}`;
    }));
  }
}
