// Date selection and keyboard travel follow the visible axes at both widths.
(() => {
  'use strict';
  const grid = document.getElementById('days');
  const modes = document.querySelector('.nyc-marathon .modes');
  const series = JSON.parse(document.getElementById('outcome-data').textContent);
  const outcomes = document.querySelector('.nyc-marathon .outcomes');
  const picker = document.getElementById('outcome-choice');
  const notes = document.querySelectorAll('#outcome-note p');
  const reading = document.getElementById('reading');
  const label = document.getElementById('selected-date');
  const value = document.getElementById('value');
  const ref = document.getElementById('ref');
  const cells = [...grid.querySelectorAll('.date')];
  const byDate = new Map(cells.map(cell => [cell.dataset.date, cell]));
  const months = 'January February March April May June July August September October November December'.split(' ');
  const compact = matchMedia('(max-width:780px)');
  let selected = grid.querySelector('[aria-pressed="true"]');
  let preview = null;
  let mode = 'all';

  function read(cell) {
    const [m, d] = cell.dataset.date.split('-').map(Number);
    const month = months[m-1];
    const pct = cell.dataset.value;
    label.textContent = month + ' ' + d;
    value.textContent = pct;
    ref.textContent = 'vs. ' + (compact.matches ? month.slice(0,3) : month) + ' 10–24';
    reading.dataset.sign = pct.startsWith('+') ? 'positive' : pct.startsWith('−') ? 'negative' : 'neutral';
  }
  // Keep the chosen date and date filter fixed when comparing call types.
  function setOutcome(key) {
    const data = series[key];
    picker.value = key;
    for (const b of outcomes.querySelectorAll('[data-outcome]')) {
      b.setAttribute('aria-pressed', String(b.dataset.outcome === key));
    }
    for (const note of notes) {
      note.setAttribute('aria-hidden', String(note.dataset.summary !== key));
    }
    grid.setAttribute('aria-label', 'Call type by date, ' + data.label);
    for (const cell of cells) {
      const [percent, fill] = data.values[cell.dataset.date];
      const month = months[Number(cell.dataset.date.split('-')[0]) - 1];
      cell.dataset.value = percent;
      cell.style.background = fill;
      cell.setAttribute('aria-label', cell.dataset.label + ', ' + percent + ' compared with ' + month + ' 10–24');
    }
    read(preview || selected);
  }
  function matches(cell) {
    return mode === 'all' || cell.classList.contains(mode);
  }
  function setMode(next) {
    mode = next;
    grid.dataset.mode = next;
    for (const b of modes.querySelectorAll('button')) {
      b.setAttribute('aria-pressed', String(b.dataset.mode === next));
    }
  }
  function peek(cell) {
    if (preview === cell) return;
    if (preview) preview.classList.remove('peek');
    preview = cell;
    if (preview) preview.classList.add('peek');
    grid.classList.toggle('looking', !!preview);
    read(preview || selected);
  }
  function choose(cell, focus) {
    if (!cell) return;
    if (!matches(cell)) setMode('all');
    peek(null);
    selected.tabIndex = -1;
    selected.setAttribute('aria-pressed','false');
    selected = cell;
    selected.tabIndex = 0;
    selected.setAttribute('aria-pressed','true');
    read(cell);
    if (focus) cell.focus();
  }

  outcomes.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.dataset.outcome) return setOutcome(button.dataset.outcome);
    const index = (picker.selectedIndex + Number(button.dataset.step) + picker.length) % picker.length;
    setOutcome(picker.options[index].value);
  });
  picker.addEventListener('change', () => setOutcome(picker.value));
  modes.addEventListener('click', e => {
    if (!e.target.dataset.mode) return;
    setMode(e.target.dataset.mode);
    choose(byDate.get({all:'7-4', early:'11-1', holiday:'1-1'}[mode]), false);
  });
  grid.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const cell = e.target.closest('.date');
    if (cell) peek(matches(cell) ? cell : null);
  });
  grid.addEventListener('pointerleave', () => peek(null));
  grid.addEventListener('click', e => choose(e.target.closest('.date'), false));
  grid.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const [m, d] = selected.dataset.date.split('-').map(Number);
    const horizontal = e.key === 'ArrowLeft' || e.key === 'ArrowRight';
    const vertical = e.key === 'ArrowUp' || e.key === 'ArrowDown';
    let next;
    if (horizontal || vertical) {
      const step = e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 1;
      const changeMonth = compact.matches ? horizontal : vertical;
      const mm = m + (changeMonth ? step : 0);
      let dd = d + (changeMonth ? 0 : step);
      // Preserve the day when possible. A shorter month ends at its last valid date.
      if (changeMonth && mm >= 1 && mm <= 12) {
        while (dd > 28 && !byDate.has(mm + '-' + dd)) dd--;
      }
      next = byDate.get(mm + '-' + dd);
    } else if (e.key === 'Home' || e.key === 'End') {
      next = e.key === 'Home' ? cells[0] : cells[cells.length - 1];
    } else return;
    e.preventDefault();
    choose(next, true);
  });
  read(selected);
  compact.addEventListener('change', () => read(preview || selected));
  modes.hidden = false;
  outcomes.hidden = false;
})();
