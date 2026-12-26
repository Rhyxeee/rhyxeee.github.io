// Project 05 (Daily Workflow Tracker) demonstration behaviour (components/demonstrations/P05Demonstration.astro). Same
// pattern as the Project 01 to 04 demonstrations (scripts/p01-demonstration.ts to p04-demonstration.ts), kept separate so
// those pages' built output stays unchanged. Progressive enhancement: the HTML shows everything, with the checklist in its
// starting state and the boxes locked. html.js (set in the layout head) lets the CSS show the interactive state from the
// first paint; this script wires it up and unlocks the boxes.
// - Tabs: WAI-ARIA tabs with arrow keys, Home and End; #checklist opens the second tab.
// - A shift's journey: one step at a time (numbers, Back, Next) or all steps ("Read all steps").
// - Try the checklist: tick tasks; "Reset for next shift" unticks all. Nothing is saved; reloading restores the start.
// Nothing changes by itself. Changes that follow a button press are announced through a polite status line.
export {};

const root = document.querySelector<HTMLElement>('[data-p5-root]');
if (root) {
  /* ------------------------------------------------------------------ Tabs */
  const tablist = root.querySelector<HTMLElement>('[data-p5-tablist]');
  const tabs = tablist ? [...tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]')] : [];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls') ?? ''));

  function select(index: number, focus: boolean) {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      const panel = panels[i];
      if (panel) { if (on) panel.dataset.p5Active = ''; else delete panel.dataset.p5Active; }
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

  /* ------------------------------------------------------------------ A shift's journey */
  const journey = root.querySelector<HTMLElement>('#journey');
  if (journey) {
    const steps = [...journey.querySelectorAll<HTMLElement>('[data-p5-step]')];
    const numbers = [...journey.querySelectorAll<HTMLButtonElement>('[data-p5-goto]')];
    const back = journey.querySelector<HTMLButtonElement>('[data-p5-back]');
    const next = journey.querySelector<HTMLButtonElement>('[data-p5-next]');
    const all = journey.querySelector<HTMLButtonElement>('[data-p5-all]');
    const status = journey.querySelector<HTMLElement>('[data-p5-step-status]');
    let current = 1;

    const title = (n: number) => steps[n - 1]?.querySelector('h3')?.textContent ?? '';
    function show(n: number, announce: boolean) {
      current = Math.min(Math.max(n, 1), steps.length);
      steps.forEach((s, i) => { if (i + 1 === current) s.dataset.p5Current = ''; else delete s.dataset.p5Current; });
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
      const reading = journey.dataset.p5Steps === 'all';
      journey.dataset.p5Steps = reading ? 'one' : 'all';
      all.textContent = reading ? 'Read all steps' : 'One step at a time';
      if (status) status.textContent = reading ? `One step at a time. Step ${current} of ${steps.length}: ${title(current)}` : `All ${steps.length} steps shown.`;
    });
    show(1, false);
  }

  /* ------------------------------------------------------------------ Try the checklist */
  const checklist = root.querySelector<HTMLElement>('[data-p5-checklist]');
  if (checklist) {
    const rows = [...checklist.querySelectorAll<HTMLElement>('[data-p5-task]')];
    const boxes = rows.map((r) => r.querySelector<HTMLInputElement>('input[type="checkbox"]'));
    const summary = checklist.querySelector<HTMLElement>('[data-p5-summary]');
    const bar = checklist.querySelector<HTMLElement>('[data-p5-bar]');
    const reset = checklist.querySelector<HTMLButtonElement>('[data-p5-reset]');

    if (boxes.every(Boolean)) {
      const total = boxes.length;
      const render = () => {
        let done = 0;
        boxes.forEach((box, i) => { if (box!.checked) done += 1; rows[i].dataset.p5Done = String(box!.checked); });
        const text = done === total ? `All ${total} done.` : `${done} of ${total} done, ${total - done} left.`;
        // Only a change is written, so the status line is not announced when the page loads.
        if (summary && summary.textContent !== text) summary.textContent = text;
        if (bar) bar.style.width = `${Math.round((done / total) * 100)}%`;
      };
      // Start from the sample state even if the browser restored ticks on reload: nothing is saved.
      boxes.forEach((box) => {
        box!.checked = box!.dataset.p5Initial === 'true';
        box!.disabled = false;
        box!.addEventListener('change', render);
      });
      reset?.addEventListener('click', () => {
        boxes.forEach((box) => { box!.checked = false; });
        render();
      });
      render();
    }
  }
}
