// Interaction for the response comparison and charts on www.humlab.co/visualizations/nyc-heatwave/ (copied there as charts.js by
// scripts/build_site_nyc_heatwave.py). Plain JavaScript, no library. The static SVGs are complete without it.
//   1. Temperature curve (#hw-curve): hover, tap or arrow keys pick a temperature; the readout shows the change in calls
//      and its 95% CI, and the 18 call-type panels (.deck-mini-chart) move to the same temperature.
//   2. Day-by-day chart (#hw-days): hover, tap or arrow keys pick a day; a tooltip shows that day's numbers.
// Values come from the JSON block #hw-data, which the builder writes from the asserted sources.
(() => {
  'use strict';
  const D = JSON.parse(document.getElementById('hw-data').textContent);
  // The per-call results have one heat contrast, independent of the temperature slider.
  const picker = document.getElementById('call-type');
  const outcomes = document.querySelectorAll('#type-results .type-result');
  function showOutcome() {
    outcomes.forEach((row, index) => { row.hidden = index !== picker.selectedIndex; });
  }
  picker.value = 'Cardiac Arrest';
  picker.addEventListener('change', showOutcome);
  showOutcome();
  picker.parentElement.hidden = false;

  const NS = 'http://www.w3.org/2000/svg';
  const MINUS = '−';
  const live = document.getElementById('hw-live');

  const round = (v, nd) => { const q = 10 ** nd; return Math.sign(v) * Math.round(Math.abs(v) * q) / q; };
  const signed = (v, nd) => { const x = round(v, nd); return (x > 0 ? '+' : x < 0 ? MINUS : '') + Math.abs(x).toFixed(nd); };
  const pct = rr => 100 * (rr - 1);
  const degF = t => Math.round(t * 9 / 5 + 32);
  const tLabel = t => (t < 0 ? MINUS : '') + Math.abs(t).toFixed(t % 1 ? 1 : 0);
  const svgPoint = (svg, ev) => { const p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  const idx = t => Math.round((t - D.curve.t0) / D.curve.step);

  // ------------------------------------------------------------------ 1. curve + linked call-type panels
  const curve = document.getElementById('hw-curve');
  const C = D.curve;
  const cx = t => C.px0 + (t - C.t0) / (C.t1 - C.t0) * (C.px1 - C.px0);
  const cy = p => C.py0 - (p - C.ylo) / (C.yhi - C.ylo) * (C.py0 - C.py1);
  const mx = t => C.mx0 + (t - C.t0) / (C.t1 - C.t0) * (C.mx1 - C.mx0);
  const my = p => C.my0 - (p - C.mylo) / (C.myhi - C.mylo) * (C.my0 - C.my1);
  const snap = t => Math.min(C.t1, Math.max(C.t0, Math.round(t / C.step) * C.step));
  const cur = curve.querySelector('.hw-cur');
  const read = curve.querySelectorAll('.hw-read text');
  const total = document.getElementById('daily-total');
  const minis = [...document.querySelectorAll('.deck-mini-chart[data-type]')].map(svg => ({
    daily: svg.closest('figure').querySelector('.hw-daily'),
    svg, type: svg.dataset.type, g: svg.querySelector('.hw-cur'),
    val: document.querySelector(`.hw-val[data-type="${CSS.escape(svg.dataset.type)}"]`)
  }));
  let tNow = C.tDefault;

  function setT(t, announce) {
    tNow = snap(t);
    const i = idx(tNow), s = C.total;
    const p = pct(s.rr[i]), lo = pct(s.lo[i]), hi = pct(s.hi[i]);
    cur.setAttribute('visibility', 'visible');
    cur.querySelector('line').setAttribute('x1', cx(tNow)); cur.querySelector('line').setAttribute('x2', cx(tNow));
    cur.querySelector('circle').setAttribute('cx', cx(tNow)); cur.querySelector('circle').setAttribute('cy', cy(p));
    read[0].textContent = `At ${tLabel(tNow)} °C (${degF(tNow)} °F)`;
    read[1].textContent = `${signed(p, 1)}% calls`;
    read[2].textContent = `95% CI ${signed(lo, 1)}% to ${signed(hi, 1)}%`;
    const count = round((s.rr[i] - 1) * s.mean, 0);
    const direction = count > 0 ? 'more' : 'fewer';
    total.textContent = tNow === 20
      ? '20 °C is the reference temperature. The difference is zero calls per day.'
      : `At ${tLabel(tNow)} °C versus 20 °C, about ${Math.abs(count)} ${direction} calls per day.`;
    curve.classList.toggle('hw-moved', tNow !== C.tDefault);
    for (const m of minis) {
      const v = pct(C.types[m.type].rr[i]);
      const delta = (C.types[m.type].rr[i] - 1) * C.types[m.type].mean;
      const digits = Math.abs(delta) < 1 ? 1 : 0;
      const amount = round(delta, digits);
      const unit = Math.abs(amount) === 1 ? 'call' : 'calls';
      m.daily.textContent = amount === 0 ? '≈0 calls/day' : `≈${signed(delta, digits)} ${unit}/day`;
      const precision = Math.abs(v) < 0.5 ? 1 : 0;
      const w = round(v, precision);
      m.val.textContent = `${w === 0 ? '±0' : signed(v, precision)}% at ${tLabel(tNow)} °C`;
      m.g.setAttribute('visibility', 'visible');
      m.g.querySelector('line').setAttribute('x1', mx(tNow)); m.g.querySelector('line').setAttribute('x2', mx(tNow));
      m.g.querySelector('circle').setAttribute('cx', mx(tNow)); m.g.querySelector('circle').setAttribute('cy', my(v));
      m.svg.classList.toggle('hw-moved', tNow !== C.tDefault);
    }
    if (announce && live) live.textContent = `${read[0].textContent}: ${read[1].textContent}, ${read[2].textContent}. ${total.textContent}`;
  }

  function bindCurve(svg, toT) {
    svg.addEventListener('pointermove', ev => { if (ev.pointerType === 'mouse') setT(toT(svgPoint(svg, ev).x)); });
    svg.addEventListener('pointerdown', ev => setT(toT(svgPoint(svg, ev).x), true));
    svg.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') setT(C.tDefault); });
  }
  bindCurve(curve, x => C.t0 + (x - C.px0) / (C.px1 - C.px0) * (C.t1 - C.t0));
  for (const m of minis) bindCurve(m.svg, x => C.t0 + (x - C.mx0) / (C.mx1 - C.mx0) * (C.t1 - C.t0));
  curve.addEventListener('keydown', ev => {
    const step = { ArrowLeft: -C.step, ArrowRight: C.step, ArrowDown: -C.step, ArrowUp: C.step }[ev.key];
    if (step === undefined) return;
    ev.preventDefault(); setT(tNow + step, true);
  });
  curve.querySelector('.hw-read').setAttribute('visibility', 'visible');
  setT(C.tDefault);

  // ------------------------------------------------------------------ 2. day-by-day tooltip
  const days = document.getElementById('hw-days');
  const tip = document.getElementById('hw-day-tip');
  const box = days.querySelector('.hw-day-box');
  const fig = days.closest('figure');
  let dNow = -1;

  function showDay(i, announce) {
    dNow = Math.max(0, Math.min(D.days.length - 1, i));
    const d = D.days[dNow];
    box.setAttribute('x', D.dayX0 + dNow * D.dayW + 2); box.setAttribute('visibility', 'visible');
    tip.innerHTML =
      `<p class="hw-tip-h">${d.label}${d.hw ? ' <span>heat wave</span>' : ''}</p>` +
      `<p>High ${d.tmax.toFixed(1)} °C (${degF(d.tmax)} °F), daily average ${d.tmean.toFixed(1)} °C</p>` +
      `<p>${d.calls.toLocaleString('en-US')} calls, ${signed(d.pct, 0)}% vs 11–13 July</p>` +
      `<p>${d.held.toLocaleString('en-US')} held (${d.share.toFixed(1)}% of calls)</p>`;
    tip.hidden = false;
    const fr = fig.getBoundingClientRect(), sr = days.getBoundingClientRect();
    const colX = sr.left - fr.left + (D.dayX0 + (dNow + 0.5) * D.dayW) / D.dayVW * sr.width + fig.scrollLeft;
    const w = tip.offsetWidth;
    const lo = fig.scrollLeft, hi = fig.scrollLeft + fig.clientWidth - w;      // keep inside the visible part of the figure
    let left = colX + 14 + w > fig.scrollLeft + fig.clientWidth ? colX - 14 - w : colX + 14;
    left = Math.max(lo, Math.min(hi, left));
    tip.style.left = `${left}px`;
    tip.style.top = `${sr.top - fr.top + 0.30 * sr.height}px`;
    if (announce && live) live.textContent = tip.textContent;
  }
  function hideDay() { tip.hidden = true; box.setAttribute('visibility', 'hidden'); dNow = -1; }
  const dayAt = ev => Math.floor((svgPoint(days, ev).x - D.dayX0) / D.dayW);
  days.addEventListener('pointermove', ev => { if (ev.pointerType === 'mouse') { const i = dayAt(ev); if (i >= 0 && i < D.days.length && i !== dNow) showDay(i); } });
  days.addEventListener('pointerdown', ev => { const i = dayAt(ev); if (i >= 0 && i < D.days.length) (i === dNow && ev.pointerType !== 'mouse') ? hideDay() : showDay(i, true); });
  days.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') hideDay(); });
  days.addEventListener('keydown', ev => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[ev.key];
    if (ev.key === 'Escape') return hideDay();
    if (step === undefined) return;
    ev.preventDefault(); showDay(dNow < 0 ? (step > 0 ? 0 : D.days.length - 1) : dNow + step, true);
  });
  days.addEventListener('blur', hideDay);
})();
