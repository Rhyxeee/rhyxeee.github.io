export {};

const initialised = new WeakSet<HTMLElement>();

function initialiseChecklist(container: HTMLElement) {
  if (initialised.has(container)) return;

  const tasks = Array.from(container.querySelectorAll<HTMLElement>('.p5-task')).map((row) => ({
    row,
    box: row.querySelector<HTMLInputElement>('input[type="checkbox"]'),
    status: row.querySelector<HTMLElement>('.p5-status'),
  }));
  const summary = container.querySelector<HTMLElement>('[data-p5-summary]');
  const meter = container.querySelector<HTMLProgressElement>('[data-p5-meter]');
  const progress = container.querySelector<HTMLElement>('[data-p5-progress]');
  const controls = container.querySelector<HTMLElement>('[data-p5-controls]');
  const reset = container.querySelector<HTMLButtonElement>('[data-p5-reset]');
  if (!tasks.length || !summary || !meter || !progress || !controls || !reset) return;

  const validTasks = tasks.flatMap(({ row, box, status }) =>
    box && status ? [{ row, box, status }] : [],
  );
  if (validTasks.length !== tasks.length) return;

  initialised.add(container);
  const total = validTasks.length;

  const render = (message = '') => {
    let done = 0;
    for (const { row, box, status } of validTasks) {
      if (box.checked) done++;
      row.dataset.done = String(box.checked);
      status.textContent = box.checked ? 'Done' : 'Outstanding';
    }
    const percent = Math.round(done / total * 100);
    summary.textContent = `${done} of ${total} complete (${percent}%) · ${total - done} outstanding${message}`;
    meter.max = total;
    meter.value = done;
    meter.textContent = `${percent}%`;
  };

  for (const { box } of validTasks) {
    box.checked = box.dataset.initial === 'true';
    box.disabled = false;
    box.addEventListener('change', () => render());
  }
  reset.addEventListener('click', () => {
    for (const { box } of validTasks) box.checked = false;
    render(' · Completion reset — all tasks are unchecked.');
  });

  render();
  progress.hidden = false;
  controls.hidden = false;
}

function initialiseChecklists() {
  document.querySelectorAll<HTMLElement>('[data-p05-checklist]').forEach(initialiseChecklist);
}

// The active case-study layout uses normal document navigation. This also
// handles a newly swapped component if reached via Astro's legacy router.
initialiseChecklists();
document.addEventListener('astro:page-load', initialiseChecklists);
