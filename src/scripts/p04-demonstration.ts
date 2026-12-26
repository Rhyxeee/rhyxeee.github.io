// Project 04 (KPI) demonstration behaviour (components/demonstrations/P04Demonstration.astro). Same pattern as the
// Project 01 to 03 demonstrations (scripts/p01-demonstration.ts to p03-demonstration.ts), kept separate so those pages'
// built output stays unchanged. Progressive enhancement: the HTML shows everything. html.js (set in the layout head) lets
// the CSS show the interactive state from the first paint; this script wires it up.
// - Tabs: WAI-ARIA tabs with arrow keys, Home and End; #blank opens the second tab.
// - A week's journey: one step at a time (numbers, Back, Next) or all steps ("Read all steps").
// - Blank is not zero: three days.
// Nothing changes by itself. Changes that follow a button press are announced through a polite status line.
export {};

const root = document.querySelector<HTMLElement>('[data-p4-root]');
if (root) {
  /* ------------------------------------------------------------------ Tabs */
  const tablist = root.querySelector<HTMLElement>('[data-p4-tablist]');
  const tabs = tablist ? [...tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]')] : [];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls') ?? ''));

  function select(index: number, focus: boolean) {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      const panel = panels[i];
      if (panel) { if (on) panel.dataset.p4Active = ''; else delete panel.dataset.p4Active; }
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

  /* ------------------------------------------------------------------ A week's journey */
  const journey = root.querySelector<HTMLElement>('#journey');
  if (journey) {
    const steps = [...journey.querySelectorAll<HTMLElement>('[data-p4-step]')];
    const numbers = [...journey.querySelectorAll<HTMLButtonElement>('[data-p4-goto]')];
    const back = journey.querySelector<HTMLButtonElement>('[data-p4-back]');
    const next = journey.querySelector<HTMLButtonElement>('[data-p4-next]');
    const all = journey.querySelector<HTMLButtonElement>('[data-p4-all]');
    const status = journey.querySelector<HTMLElement>('[data-p4-step-status]');
    let current = 1;

    const title = (n: number) => steps[n - 1]?.querySelector('h3')?.textContent ?? '';
    function show(n: number, announce: boolean) {
      current = Math.min(Math.max(n, 1), steps.length);
      steps.forEach((s, i) => { if (i + 1 === current) s.dataset.p4Current = ''; else delete s.dataset.p4Current; });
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
      const reading = journey.dataset.p4Steps === 'all';
      journey.dataset.p4Steps = reading ? 'one' : 'all';
      all.textContent = reading ? 'Read all steps' : 'One step at a time';
      if (status) status.textContent = reading ? `One step at a time. Step ${current} of ${steps.length}: ${title(current)}` : `All ${steps.length} steps shown.`;
    });
    show(1, false);
  }

  /* ------------------------------------------------------------------ Blank is not zero */
  const blank = root.querySelector<HTMLElement>('#blank');
  if (blank) {
    const buttons = [...blank.querySelectorAll<HTMLButtonElement>('[data-p4-day-btn]')];
    const days = [...blank.querySelectorAll<HTMLElement>('[data-p4-day]')];
    const status = blank.querySelector<HTMLElement>('[data-p4-day-status]');
    // Names each blank as "Foreclosure, County C" from its column and row headers.
    function blanks(day: HTMLElement | undefined) {
      if (!day) return '';
      const heads = [...day.querySelectorAll('thead th')].map((th) => th.textContent ?? '');
      const found = [...day.querySelectorAll<HTMLTableCellElement>('[data-p4-blank]')].map((td) => {
        const row = td.parentElement?.querySelector('th')?.textContent ?? '';
        return `${heads[td.cellIndex] ?? ''}, ${row}`;
      });
      return found.length ? ` Blank: ${found.join('; ')}.` : '';
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      days.forEach((d, j) => { if (j === i) d.dataset.p4Current = ''; else delete d.dataset.p4Current; });
      const result = days[i]?.querySelector('.p4-result')?.textContent ?? '';
      if (status) status.textContent = `${button.textContent}. ${result}${blanks(days[i])}`;
    }));
  }
}
