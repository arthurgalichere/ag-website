/* Last edited: 2026-12-23 00:28 UTC (Claude, economics chat) */
/* =========================================================
   business-dynamics.js: /economics/business-dynamics.html
   Renders business-dynamics.json (built by the private
   business_dynamics.py): annual series of the Census Bureau's Business
   Dynamics Statistics and quarterly series of the BLS Business Employment
   Dynamics, as chart cards (data-block: annual | quarterly; data-keys;
   data-cycles: HP cycles drawn with the cycle of real GDP), the size-class
   table, the statistics for calibration, the value of entrants
   (entry_value: data-table="entry-value"), the statistics of each series
   and their cycle statistics. Charts are drawn when they come into view.
   Uses AGDashboards (dashboards.js) and AGSite (site.js).
   ========================================================= */
(() => {
  'use strict';

  const D = window.AGDashboards;
  const S = window.AGSite;
  /* Also drives Investor Sentiment and Equity Issuance (same payload layout:
     blocks annual and/or quarterly, variables, recessions, downloads, and a
     targets table), and Bank Rates, Returns and Leverage (banks-credit.json:
     reference lines, the bbr targets on several samples and their checks),
     and Labour Market Indicators (labour-market.json: quarterly series and
     their HP cycles, the Beveridge curve, the facts of the lecture, the
     cyclical moments, and the data and steady state of the model lsm). */
  const body = document.querySelector('[data-dashboard="business-dynamics"], [data-dashboard="investor-sentiment"], [data-dashboard="banks-credit"], [data-dashboard="labour-market"]');
  if (!body || !D || !S) return;

  const COLOURS = ['--chart-1', '--series-1', '--series-2', '--series-4'];
  const BENCHMARK_DASH = '8 4 0.1 4';
  const GDP = { annual: 'gdp_a', quarterly: 'gdp_q' };
  const state = { payload: null, charts: new Map() };
  const cards = Array.from(body.querySelectorAll('.chart-card[data-keys], .chart-card[data-chart="beveridge"]'));
  const esc = text => S.escapeHTML(String(text == null ? '' : text));
  const token = name => getComputedStyle(body).getPropertyValue(name).trim() || '#3b5a75';
  const fmt = (v, d = 2) => (v == null || !Number.isFinite(Number(v)) ? '–' : D.formatNumber(Number(v), d));
  const variable = key => state.payload.variables[key] || { label: key, units: '', digits: 2 };
  const label = key => variable(key).label;

  function setHTML(element, html) {
    const MJ = window.MathJax;
    if (MJ && MJ.typesetClear) MJ.typesetClear([element]);
    element.innerHTML = html;
    if (MJ && MJ.startup && MJ.startup.promise) MJ.startup.promise.then(() => MJ.typesetPromise([element])).catch(() => {});
  }

  /* Chart cards ------------------------------------------- */

  function renderCard(card) {
    const role = name => card.querySelector(`[data-role="${name}"]`);
    const block = state.payload[card.dataset.block];
    if (!block) return;
    const annual = card.dataset.block === 'annual';
    const cycles = card.dataset.cycles === 'true';
    const keys = card.dataset.keys.split(',').map(k => k.trim()).filter(k => (cycles ? block.cycles : block.values)[k]);
    const source = cycles ? block.cycles : block.values;
    /* Reference lines (variables flagged reference: a constant or a sample
       mean): dash-dot, in the colour of the series they refer to (ref_of) or
       the benchmark colour; not counted in the colours or the trimming. */
    const isRef = key => !cycles && variable(key).reference;
    const data = keys.filter(k => !isRef(k));
    const colourOf = key => token(data.length === 1 ? '--chart-1' : COLOURS[data.indexOf(key) % COLOURS.length]);
    const series = keys.map(key => (isRef(key)
      ? { label: label(key), reference: true, dash: BENCHMARK_DASH, under: true, values: source[key],
        color: variable(key).ref_of && data.includes(variable(key).ref_of) ? colourOf(variable(key).ref_of) : token('--chart-reference') }
      : { label: label(key), color: colourOf(key), values: source[key] }));
    if (cycles && source[GDP[card.dataset.block]]) {
      series.push({ label: 'Real GDP', color: token('--chart-benchmark'), dash: BENCHMARK_DASH, under: true,
        values: source[GDP[card.dataset.block]] });
    }
    /* Trim leading and trailing periods without any value. */
    const has = i => series.some(s => !s.reference && s.values[i] != null);
    let first = 0;
    let last = block.dates.length - 1;
    while (first < last && !has(first)) first += 1;
    while (last > first && !has(last)) last -= 1;
    const dates = block.dates.slice(first, last + 1);
    series.forEach(s => { s.values = s.values.slice(first, last + 1); });

    const periodLabel = annual ? D.yearLabel : D.quarterLabel;
    const units = cycles
      ? (block.cycle_units || 'Cycles: percentage points (rates), percent (counts, GDP)')
      : Array.from(new Set(keys.filter(k => !isRef(k)).map(k => variable(k).units))).join('; ');
    role('chart-subtitle').textContent = `${units} · ${annual ? 'annual' : 'quarterly'} · ${periodLabel(dates[0])}–${periodLabel(dates[dates.length - 1])}`;

    const prev = state.charts.get(card);
    if (prev) prev.destroy();
    role('chart-status').hidden = true;
    role('chart-frame').hidden = false;
    state.charts.set(card, D.lineChart(role('chart-frame'), {
      dates,
      series,
      period: annual ? 1 : 0.25,
      recessions: state.payload.recessions ? state.payload.recessions.intervals : [],
      zeroLine: card.dataset.zeroLine === 'true',
      digits: Math.min(...keys.map(k => variable(k).digits ?? 2), 2),
      yTitle: cycles ? 'Percentage Deviation' : D.unitTitle(keys.filter(k => !isRef(k)).map(k => variable(k).units)),
      readout: role('chart-readout'),
      label: `${card.querySelector('.chart-title').textContent}${cycles ? ', cyclical components' : ''}, with recessions shaded`,
    }));

    const swatch = item => `
      <li><svg class="legend-swatch" viewBox="0 0 28 10" aria-hidden="true" focusable="false">
        <line x1="1" y1="5" x2="27" y2="5" stroke="${item.color}" stroke-width="2.2"
          stroke-dasharray="${item.dash || 'none'}" stroke-linecap="round"/></svg>${esc(item.label)}</li>`;
    role('chart-legend').innerHTML = series.map(swatch).join('');
    role('chart-legend').hidden = false;
    role('chart-readout').textContent = `Hover over the chart, or focus it and use the arrow keys, to read values by ${annual ? 'year' : 'quarter'}.`;
    const sources = Array.from(new Set([...keys, ...(cycles ? [GDP[card.dataset.block]] : [])].map(k => variable(k).source)));
    role('chart-source').textContent = `Source: ${sources.join('; ')}.${cycles ? ' Cycles: author’s calculations.' : ''}`;
  }

  /* Beveridge curve (labour-market.json, beveridge): vacancy rate against
     the unemployment rate, one colour per period; dots joined in time. */
  function renderBeveridge(card) {
    const bv = state.payload.beveridge;
    const frame = card.querySelector('[data-role="chart-frame"]');
    if (!bv || !frame) return;
    const groups = [['1951–1969', 1951, 1969, '--series-4'], ['1970–1984', 1970, 1984, '--series-1'], ['1985–2000', 1985, 2000, '--series-2'],
      ['2001–2019 (JOLTS)', 2001, 2019, '--chart-1'], ['2020–latest (JOLTS)', 2020, 9999, '--series-3']];
    const pts = bv.dates.map((d, i) => ({ d, y: Number(d.slice(0, 4)), u: bv.u[i], v: bv.v[i] })).filter(p => p.u != null && p.v != null);
    const W = 640; const H = 420; const m = { l: 56, r: 16, t: 14, b: 60 };
    const umax = Math.ceil(Math.max(...pts.map(p => p.u)) + 0.5); const vmax = Math.ceil(Math.max(...pts.map(p => p.v)) * 10 + 2) / 10;
    const umin = Math.max(0, Math.floor(Math.min(...pts.map(p => p.u)) - 0.5)); const vmin = Math.max(0, Math.floor(Math.min(...pts.map(p => p.v)) * 10 - 2) / 10);
    const X = u => m.l + (u - umin) / (umax - umin) * (W - m.l - m.r);
    const Y = v => H - m.b - (v - vmin) / (vmax - vmin) * (H - m.t - m.b);
    const ink = token('--chart-ink') || '#555';
    let svgText = `<svg viewBox="0 0 ${W} ${H}" class="chart-svg" style="max-width: 760px" role="img" aria-label="Beveridge curve: vacancy rate against the unemployment rate, quarterly, by period">`;
    for (let u = umin; u <= umax; u += 1) svgText += `<line x1="${X(u)}" x2="${X(u)}" y1="${m.t}" y2="${H - m.b}" stroke="${ink}" stroke-opacity="0.12"/><text x="${X(u)}" y="${H - m.b + 16}" font-size="13" text-anchor="middle" fill="${ink}">${u}</text>`;
    const vstep = (vmax - vmin) > 4 ? 1 : 0.5;
    for (let v = Math.ceil(vmin / vstep) * vstep; v <= vmax + 1e-9; v += vstep) svgText += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${ink}" stroke-opacity="0.12"/><text x="${m.l - 6}" y="${Y(v) + 4}" font-size="13" text-anchor="end" fill="${ink}">${D.formatNumber(v, vstep < 1 ? 1 : 0)}</text>`;
    svgText += `<text x="${(W + m.l) / 2}" y="${H - 25}" font-size="13" text-anchor="middle" fill="${ink}">Unemployment Rate, Percent of the Labour Force</text>`;
    svgText += `<text transform="translate(14 ${(H - m.b + m.t) / 2}) rotate(-90)" font-size="13" text-anchor="middle" fill="${ink}">Vacancy Rate, Percent of the Labour Force</text>`;
    groups.forEach(([, a, b, colour]) => {
      const g = pts.filter(p => p.y >= a && p.y <= b);
      if (!g.length) return;
      const c = token(colour);
      svgText += `<polyline fill="none" stroke="${c}" stroke-opacity="0.45" stroke-width="1" points="${g.map(p => `${X(p.u).toFixed(1)},${Y(p.v).toFixed(1)}`).join(' ')}"/>`;
      svgText += g.map(p => `<circle cx="${X(p.u).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="2.6" fill="${c}"><title>${esc(D.quarterLabel(p.d))}: U ${fmt(p.u, 1)}%, v ${fmt(p.v, 2)}%</title></circle>`).join('');
    });
    svgText += `<text x="${m.l}" y="${H - 4}" font-size="13" fill="${ink}" fill-opacity="0.8">© Arthur Galichère</text></svg>`;
    frame.innerHTML = svgText;
    frame.hidden = false;
    card.querySelector('[data-role="chart-status"]').hidden = true;
    const legend = card.querySelector('[data-role="chart-legend"]');
    legend.innerHTML = groups.map(([label, , , colour]) => `<li><svg class="legend-swatch" viewBox="0 0 28 10" aria-hidden="true" focusable="false"><circle cx="14" cy="5" r="4" fill="${token(colour)}"/></svg>${esc(label)}</li>`).join('');
    legend.hidden = false;
    const first = pts[0]; const last = pts[pts.length - 1];
    card.querySelector('[data-role="chart-subtitle"]').textContent = `Percent of the labour force · quarterly · ${D.quarterLabel(first.d)}–${D.quarterLabel(last.d)}`;
    card.querySelector('[data-role="chart-source"]').textContent = `Source: ${variable('v_rate').source}; unemployment: ${variable('unrate').source}. Hover over a dot to read its quarter.`;
  }

  /* Tables ------------------------------------------------- */

  const table = (caption, head, rows, extra = '') => `<div class="table-scroll"><table class="data-table shares-table bc-table ${extra}">
    <caption class="visually-hidden">${esc(caption)}</caption><thead>${head}</thead><tbody>${rows}</tbody></table></div>`;

  function renderSize() {
    const target = body.querySelector('[data-table="size"]');
    const rows = state.payload.annual && state.payload.annual.size_table;
    if (!target || !rows) return;
    const head = `<tr><th scope="col" class="component-head">Firm size</th><th scope="col">Share of firms<br><span class="unit-label">(%)</span></th>
      <th scope="col">Share of employment<br><span class="unit-label">(%)</span></th><th scope="col">Job creation rate<br><span class="unit-label">(%)</span></th>
      <th scope="col">Job destruction rate<br><span class="unit-label">(%)</span></th><th scope="col">Net job creation rate<br><span class="unit-label">(%)</span></th></tr>`;
    const body_ = rows.map(r => `<tr><th scope="row">${esc(r.label)}</th><td>${fmt(r.firms, 1)}<br><span class="unit-label">latest ${fmt(r.firms_latest, 1)}</span></td>
      <td>${fmt(r.emp, 1)}<br><span class="unit-label">latest ${fmt(r.emp_latest, 1)}</span></td><td>${fmt(r.jc)}</td><td>${fmt(r.jd)}</td><td>${fmt(r.net_jc)}</td></tr>`).join('');
    target.innerHTML = table('Firm size classes', head, body_)
      + '<p class="table-note">Averages of the annual values over the whole sample; “latest”: the last year.</p>';
  }

  function renderCalibration() {
    const target = body.querySelector('[data-table="calibration"]');
    const rows = state.payload.calibration || [];
    if (!target) return;
    const head = `<tr><th scope="col" class="component-head">Statistic</th><th scope="col">Mean<br><span class="unit-label">(% per period)</span></th>
      <th scope="col">Per quarter<br><span class="unit-label">(%)</span></th><th scope="col">Per year<br><span class="unit-label">(%)</span></th>
      <th scope="col">Sample</th><th scope="col" class="source-col">Note</th></tr>`;
    const body_ = rows.map(r => {
      const q = r.freq === 'Q' ? r.mean : r.quarterly;
      const a = r.freq === 'A' ? r.mean : r.annual;
      return `<tr><th scope="row">${esc(label(r.key))}<br><span class="unit-label">${r.freq === 'A' ? 'annual, BDS' : 'quarterly, BED'}</span></th>
        <td>${fmt(r.mean)}</td><td>${fmt(q)}</td><td>${fmt(a)}</td><td>${esc(r.sample)}</td><td class="source-cell">${esc(r.note)}</td></tr>`;
    }).join('');
    setHTML(target, table('Statistics for calibration', head, body_, 'calibration-page-table')
      + '<p class="table-note">Per quarter and per year: the mean converted with \\(1-(1-s)^{1/4}\\) or \\(1-(1-s)^{4}\\) for probabilities of entry and exit; job flows are not converted.</p>');
  }

  function renderStats(name) {
    const target = body.querySelector(`[data-table="stats-${name}"]`);
    const block = state.payload[name];
    if (!target || !block) return;
    const growth = block.stats.some(r => r.growth_mean != null);
    const head = `<tr><th scope="col" class="component-head">Series</th><th scope="col">Mean</th><th scope="col">Standard deviation</th>
      <th scope="col">Minimum</th><th scope="col">Maximum</th><th scope="col">Last 10 years</th><th scope="col">Latest</th>
      ${growth ? '<th scope="col">Growth rate<br><span class="unit-label">(% a year, mean)</span></th>' : ''}</tr>`;
    const body_ = block.stats.map(r => {
      const d = variable(r.key).digits ?? 2;
      return `<tr><th scope="row">${esc(label(r.key))}<br><span class="unit-label">${esc(variable(r.key).units)}, ${esc(r.start)}–${esc(r.end)}</span></th>
        <td>${fmt(r.mean, d)}</td><td>${fmt(r.sd, d)}</td>
        <td>${fmt(r.min, d)}<br><span class="unit-label">${esc(r.min_period)}</span></td><td>${fmt(r.max, d)}<br><span class="unit-label">${esc(r.max_period)}</span></td>
        <td>${fmt(r.mean_10, d)}</td><td>${fmt(r.latest, d)}<br><span class="unit-label">${esc(r.latest_period)}</span></td>
        ${growth ? `<td>${r.growth_mean == null ? '' : fmt(r.growth_mean)}</td>` : ''}</tr>`;
    }).join('');
    target.innerHTML = table(`Statistics of the ${name} series`, head, body_);
  }

  function lagText(k, unit) {
    if (k == null) return '–';
    if (k === 0) return 'coincident';
    return k < 0 ? `leads by ${-k} ${unit}` : `lags by ${k} ${unit}`;
  }

  function renderCycleStats(name) {
    const target = body.querySelector(`[data-table="cycles-${name}"]`);
    const block = state.payload[name];
    if (!target || !block) return;
    const { lags, rows } = block.cycle_stats;
    const unit = name === 'annual' ? 'year' : 'quarter';
    const unitPl = k => (Math.abs(k) === 1 ? unit : `${unit}s`);
    const head = `<tr><th scope="col" rowspan="2" class="component-head">Series x</th><th scope="col" rowspan="2">Standard deviation</th>
      <th scope="col" rowspan="2">Relative to GDP</th><th scope="col" rowspan="2">Autocorrelation</th>
      <th scope="colgroup" colspan="${lags.length}">Correlation of \\(x_{t+k}\\) with real GDP \\(y_t\\)</th><th scope="col" rowspan="2">Peak</th></tr>
      <tr>${lags.map(k => `<th scope="col">\\(k = ${k > 0 ? '+' : ''}${k}\\)</th>`).join('')}</tr>`;
    const body_ = rows.map(r => `<tr><th scope="row">${esc(label(r.key))}<br><span class="unit-label">${esc(r.start)}–${esc(r.end)}</span></th>
      <td>${fmt(r.sd)}</td><td>${r.rel_sd == null ? '–' : fmt(r.rel_sd)}</td><td>${fmt(r.ar1)}</td>
      ${r.corr.map((v, i) => `<td${lags[i] === r.peak_lag ? ' class="is-peak"' : ''}>${fmt(v)}</td>`).join('')}
      <td class="peak-lag">${lagText(r.peak_lag, unitPl(r.peak_lag || 0))}</td></tr>`).join('');
    setHTML(target, table(`Cycle statistics, ${name}`, head, body_, 'cross-table')
      + `<p class="table-note">Hodrick–Prescott filter, λ = ${D.formatNumber(block.cycle_stats.lambda, name === 'annual' ? 2 : 0)}. Standard deviations in percentage points for rates and in percent for counts; relative standard deviations for counts and employment only.</p>`);
  }

  function renderSurvival() {
    const surv = state.payload.survival || {};
    const steadyEl = body.querySelector('[data-table="survival-steady"]');
    const dynEl = body.querySelector('[data-table="survival-dynamics"]');
    if (steadyEl && surv.steady) {
      const head = `<tr><th scope="col" class="component-head">Unit and source</th><th scope="col">Survival per quarter<br><span class="unit-label">\\(s\\) (%)</span></th>
        <th scope="col">Exit per quarter<br><span class="unit-label">(%)</span></th><th scope="col">Exit per year<br><span class="unit-label">(%)</span></th>
        <th scope="col">Sample</th><th scope="col" class="source-col">Definition</th></tr>`;
      const rows = surv.steady.map(r => `<tr><th scope="row">${esc(r.label)}</th><td>${fmt(r.survival_q, 3)}</td><td>${fmt(r.exit_q, 3)}</td>
        <td>${fmt(r.exit_annual)}</td><td>${esc(r.sample)}</td><td class="source-cell">${esc(r.note)}</td></tr>`).join('');
      setHTML(steadyEl, table('Steady-state survival rate', head, rows, 'calibration-page-table'));
    }
    if (dynEl && surv.dynamics) {
      const head = `<tr><th scope="col" class="component-head">Method</th><th scope="col">Persistence<br><span class="unit-label">\\(\\rho_s\\), quarterly</span></th>
        <th scope="col">Shock s.d.<br><span class="unit-label">\\(\\sigma_s\\), quarterly</span></th><th scope="col">Annual AR(1)<br><span class="unit-label">\\(\\rho\\), \\(\\sigma\\)</span></th>
        <th scope="col">Sample</th><th scope="col" class="source-col">Notes</th></tr>`;
      const tag = r => (r.recommended ? '<br><span class="unit-label">default (HP filter)</span>' : r.alternative ? '<br><span class="unit-label">alternative</span>' : '');
      const rows = surv.dynamics.map(r => `<tr${r.recommended ? ' class="baseline-row"' : ''}><th scope="row">${esc(r.key)}. ${esc(r.label)}${tag(r)}</th>
        <td>${fmt(r.rho, 3)}</td><td>${fmt(r.sigma, 3)}<br><span class="unit-label">${esc(r.units)}</span></td>
        <td>${r.rho_annual == null ? '–' : `${fmt(r.rho_annual, 3)}, ${fmt(r.sigma_annual, 3)}`}</td><td>${esc(r.sample)}</td>
        <td class="source-cell">${esc(r.note)}${r.flag ? ' The annual autocorrelation is not positive: ρ is set to 0.' : ''}</td></tr>`).join('');
      setHTML(dynEl, table('Dynamics of survival', head, rows, 'calibration-page-table')
        + '<p class="table-note">Standard deviations in percent of the survival rate (log points × 100), except C, in percentage points as in the previous approach (almost the same, since s is close to 1).</p>');
    }
  }

  /* Value of entrants (eps = I_0/p^A): per year, per quarter (converted
     year by year), subperiods, sample, formula, note, data key. */
  function renderEntry() {
    const target = body.querySelector('[data-table="entry-value"]');
    const rows = state.payload.entry_value;
    if (!target) return;
    if (!rows || !rows.length) { target.innerHTML = '<p class="empty-message">Not available yet.</p>'; return; }
    const head = `<tr><th scope="col" class="component-head">Statistic</th><th scope="col">Per year<br><span class="unit-label">(% or ratio)</span></th>
      <th scope="col">Per quarter<br><span class="unit-label">(%)</span></th><th scope="col">Subperiods<br><span class="unit-label">(per quarter, %)</span></th>
      <th scope="col">Sample</th><th scope="col" class="source-col">Method and note</th></tr>`;
    const body_ = rows.map(r => `<tr><th scope="row">${esc(r.label)}${r.symbol ? `<br><span class="unit-label">\\(${r.symbol}\\)</span>` : ''}<br><span class="unit-label">data: ${esc(r.data_key)}</span></th>
      <td>${fmt(r.annual, r.digits ?? 3)}</td><td>${r.quarterly == null ? '–' : fmt(r.quarterly, 3)}</td>
      <td>${(r.subperiods || []).map(x => `${fmt(x.quarterly, 3)} <span class="unit-label">(${esc(x.sample)})</span>`).join('<br>') || '–'}</td>
      <td>${esc(r.sample)}</td><td class="source-cell">${esc(r.formula)}. ${esc(r.note)}</td></tr>`).join('');
    setHTML(target, table('Value of entrants', head, body_, 'calibration-page-table')
      + '<p class="table-note">Rates per quarter: \\(1-(1-x)^{1/4}\\) for each year’s rate \\(x\\), then averaged; ratios of nominal values.</p>');
  }

  /* Calibration targets: label, value, units, sample, note. */
  function renderTargets() {
    const target = body.querySelector('[data-table="targets"]');
    const rows = state.payload.targets;
    if (!target || !rows) return;
    const head = `<tr><th scope="col" class="component-head">Statistic</th><th scope="col">Value</th><th scope="col">Sample</th><th scope="col" class="source-col">Note</th></tr>`;
    const body_ = rows.map(r => `<tr><th scope="row">${esc(r.label)}</th><td>${fmt(r.value, r.digits ?? 2)}${r.units ? `<br><span class="unit-label">${esc(r.units)}</span>` : ''}</td>
      <td>${esc(r.sample)}</td><td class="source-cell">${esc(r.note)}</td></tr>`).join('');
    target.innerHTML = table('Statistics for calibration', head, body_, 'calibration-page-table');
  }

  /* bbr: targets on several samples (banks-credit.json, bbr_targets). */
  const ROLE = { targeted: 'targeted', check: 'check', reported: 'reported', input: 'input', external: 'external target' };
  function renderBbr() {
    const target = body.querySelector('[data-table="bbr-targets"]');
    const t = state.payload.bbr_targets;
    if (!target || !t) return;
    const samples = t.samples;
    const sampleHead = s => (s.id === 'replication' ? '1959–2012<br><span class="unit-label">replication</span>'
      : s.id === 'full' ? 'Full sample<br><span class="unit-label">default</span>' : esc(s.id));
    const digits = r => (r.unit_code === 'ratio' ? 3 : 2);
    const cell = (r, s) => {
      const v = r.samples && r.samples[s.id];
      if (!v) return '<td>–</td>';
      return `<td>${fmt(v.value, digits(r))}${v.gross != null ? `<br><span class="unit-label">gross ${fmt(v.gross, 4)}</span>` : ''}<br><span class="unit-label">${esc(v.first)}–${esc(v.last)}</span></td>`;
    };
    const head = `<tr><th scope="col" class="component-head">Target</th><th scope="col">Aoki–Nikolov<br><span class="unit-label">Table 1</span></th>
      ${samples.map(s => `<th scope="col">${sampleHead(s)}</th>`).join('')}<th scope="col" class="source-col">Method</th></tr>`;
    const unit = r => ({ pct_y: '% a year', pp_y: 'pp a year', ratio: 'ratio' }[r.unit_code] || '');
    const rows = t.rows.map(r => `<tr id="bbr-${esc(r.id)}"${r.role === 'targeted' ? ' class="is-target"' : ''}><th scope="row">${esc(r.name).replace(/R\^([dl])/g, '\\(R^$1\\)')}<br><span class="unit-label">${esc(unit(r))}, ${r.freq === 'A' ? 'annual' : 'quarterly'} · ${esc(ROLE[r.role] || r.role)} · ${esc(r.id)}</span></th>
      <td>${r.an_value == null ? '–' : fmt(r.an_value, digits(r))}${r.an_gross != null ? `<br><span class="unit-label">gross ${fmt(r.an_gross, 3)}</span>` : ''}</td>
      ${samples.map(s => cell(r, s)).join('')}<td class="source-cell">${esc(r.method)}.${r.note ? ` ${esc(r.note)}` : ''}</td></tr>`).join('');
    const inputs = (t.inputs || []).map(r => `<tr><th scope="row">${esc(r.name)}<br><span class="unit-label">% a year · input</span></th><td>–</td>
      ${samples.map(s => cell({ ...r, unit_code: 'pct', samples: r.samples }, s)).join('')}<td class="source-cell">sample mean of the quarterly values</td></tr>`).join('');
    target.innerHTML = table('Calibration targets of bbr on several samples', head, rows + inputs, 'calibration-page-table bbr-table')
      + '<p class="table-note">Means of the quarterly values (annual FDIC ratios: means of the years) over each sample; below each value, the first and last period actually used. Gross form: \\(1 + x/100\\), as in Aoki and Nikolov. Highlighted rows: targeted in the calibration of bbr (decided 27 November 2026); ROE is a check.</p>';
    const MJ = window.MathJax;
    if (MJ && MJ.typesetPromise) MJ.typesetPromise([target]).catch(() => {});

    const dep = body.querySelector('[data-table="deposit-overlap"]');
    const o = state.payload.deposit_overlap;
    if (dep && o) {
      dep.innerHTML = `<p class="table-note">Overlap ${esc(o.first)}–${esc(o.last)} (${o.n} quarters): mean M2 own rate ${fmt(o.mean_m2own)}%, mean FDIC deposit cost ${fmt(o.mean_fdic)}%; mean gap (FDIC − M2 own rate) ${fmt(o.mean_gap)} pp, standard deviation ${fmt(o.sd_gap)} pp; correlation ${fmt(o.corr, 3)}.</p>`;
    }
    const cons = body.querySelector('[data-table="consistency"]');
    const c = state.payload.consistency;
    if (cons && c) {
      const h = `<tr><th scope="col" class="component-head">Data</th><th scope="col">Loan rate<br><span class="unit-label">\\(R^l\\), gross</span></th>
        <th scope="col">Deposit rate<br><span class="unit-label">\\(R^d\\), gross</span></th><th scope="col">Leverage<br><span class="unit-label">\\(D/N\\)</span></th>
        <th scope="col">ROE<br><span class="unit-label">gross</span></th><th scope="col">Lower bound of ROE<br><span class="unit-label">\\(\\gamma = 1\\)</span></th>
        <th scope="col">Implied<br><span class="unit-label">\\(\\gamma\\)</span></th><th scope="col">Consistent</th></tr>`;
      const b = c.map(x => `<tr><th scope="row">${esc(x.case)}<br><span class="unit-label">${esc(x.roe_concept)}</span></th><td>${fmt(x.R_l, 4)}</td><td>${fmt(x.R_d, 4)}</td>
        <td>${fmt(x.D_N, 2)}</td><td>${fmt(x.ROE, 4)}</td><td>${fmt(x.roe_floor, 4)}</td><td>${x.gamma_implied == null ? '–' : fmt(x.gamma_implied, 2)}</td><td>${x.holds ? 'yes' : 'no'}</td></tr>`).join('');
      setHTML(cons, table('Consistency of the bank targets', h, b, 'calibration-page-table'));
    }
    const brk = body.querySelector('[data-table="h8-breaks"]');
    const k = state.payload.h8_breaks;
    if (brk && k) {
      brk.innerHTML = k.length
        ? `<p class="table-note">Quarters in which H.8 leverage moves by more than 15 percent: ${k.map(x => `${esc(x.quarter)} (${fmt(x.change_pct, 1)}%, ${fmt(x.level_before, 1)} → ${fmt(x.level, 1)}${x.note ? `; ${esc(x.note)}` : ''})`).join('; ')}.</p>`
        : '<p class="table-note">No quarter-to-quarter change of H.8 leverage above 15 percent.</p>';
    }
  }

  /* bbr, π stage 1: crisis frequencies (banks-credit.json, crisis_frequency). */
  function renderCrises() {
    const target = body.querySelector('[data-table="crises"]');
    const c = state.payload.crisis_frequency;
    if (!target) return;
    if (!c || !c.rows || !c.rows.length) { target.innerHTML = '<p class="empty-message">Not available yet.</p>'; return; }
    const head = `<tr><th scope="col" class="component-head">Source and scope</th><th scope="col">Sample</th><th scope="col">Crises</th>
      <th scope="col">Years</th><th scope="col">Frequency<br><span class="unit-label">per year</span></th>
      <th scope="col">1 − frequency<br><span class="unit-label">implied \\(\\pi\\)</span></th><th scope="col">Years per crisis</th></tr>`;
    const rows = c.rows.map(r => `<tr><th scope="row">${esc(r.source)}<br><span class="unit-label">${esc(r.scope)}</span></th><td>${esc(r.sample)}</td>
      <td>${r.crises}</td><td>${r.years == null ? '–' : r.years}</td><td>${r.frequency == null ? '–' : fmt(r.frequency, 4)}</td>
      <td>${r.pi_implied == null ? '–' : fmt(r.pi_implied, 3)}</td><td>${r.years_per_crisis == null ? '–' : fmt(r.years_per_crisis, 1)}</td></tr>`).join('');
    const us = Object.entries(c.us_crises || {}).map(([k, v]) => `${esc(k)}: ${v.map(esc).join(', ')}`).join('; ');
    setHTML(target, table('Frequency of systemic crises', head, rows, 'calibration-page-table')
      + `<p class="table-note">Crises started over years observed; 1 − frequency is the probability that no crisis starts in a year, the counterpart of the bubble’s survival probability \\(\\pi\\) if every burst were a systemic crisis. US crisis start years — ${us}.</p>`);
  }


  /* Labour market (labour-market.json) ----------------------- */

  const fmtv = (v, unit) => {
    if (v == null) return '–';
    const a = Math.abs(v);
    const d = unit === 'percent' || unit === 'hours' ? 2 : a >= 10 ? 2 : a >= 1 ? 3 : 4;
    return fmt(v, d);
  };
  const tex = t => esc(t).replace(/p\^H/g, '\\(p^H\\)').replace(/p\^J/g, '\\(p^J\\)').replace(/z\^m/g, '\\(z^m\\)');

  function renderLmFacts() {
    const target = body.querySelector('[data-table="lm-facts"]');
    const rows = state.payload.lecture_facts;
    if (!target || !rows) return;
    const head = `<tr><th scope="col" class="component-head">Fact</th><th scope="col">Value, up to date</th><th scope="col">Sample</th><th scope="col" class="source-col">In the lecture</th></tr>`;
    const b = rows.map(r => `<tr><th scope="row">${esc(r.fact)}</th><td>${r.value == null ? '–' : fmt(r.value, r.unit ? 2 : 2)}${r.unit ? `<br><span class="unit-label">${esc(r.unit)}</span>` : ''}</td><td>${esc(r.sample)}</td><td class="source-cell">${esc(r.lecture)}</td></tr>`).join('');
    target.innerHTML = table('Facts about the labour market, up to date', head, b, 'calibration-page-table')
      + '<p class="table-note">Cycles: Hodrick–Prescott filter (λ = 1600) on 100 × log of quarterly averages; output: real GDP. Correlations are contemporaneous.</p>';
  }

  function renderLmTargets() {
    const target = body.querySelector('[data-table="lm-targets"]');
    const t = state.payload.lsm_targets;
    if (!target || !t) return;
    const head = `<tr><th scope="col" class="component-head">Data</th>${t.samples.map(s => `<th scope="col">${s.id === 'full' ? 'Full sample<br><span class="unit-label">default</span>' : esc(s.id)}</th>`).join('')}<th scope="col" class="source-col">In the model; literature</th></tr>`;
    const cell = (r, s) => { const v = r.samples[s.id]; return v ? `<td>${fmtv(v.value, r.unit)}<br><span class="unit-label">${esc(v.first)}–${esc(v.last)}</span></td>` : '<td>–</td>'; };
    const b = t.rows.map(r => `<tr id="lsm-${esc(r.id)}"${r.role === 'targeted' ? ' class="is-target"' : ''}><th scope="row">${tex(r.name)}<br><span class="unit-label">${esc(r.unit)} · ${esc(r.role)} · ${esc(r.id)}</span></th>
      ${t.samples.map(s => cell(r, s)).join('')}<td class="source-cell">${r.model && r.model !== '—' ? tex(r.model) : ''}${r.model && r.model !== '—' && r.lit ? '. ' : ''}${esc(r.lit || '')}</td></tr>`).join('');
    setHTML(target, table('Data for the model lsm on several samples', head, b, 'calibration-page-table bbr-table')
      + '<p class="table-note">Means of the quarterly values over each sample; below each value, the first and last quarter actually used. Highlighted rows: targeted in the calibration of lsm (decided 3 December 2026). The filling probability \\(p^J\\) is still open: its value is chosen from these data (L5).</p>');
  }

  function renderLmMatching() {
    const target = body.querySelector('[data-table="lm-matching"]');
    const rows = state.payload.matching_function;
    if (!target || !rows) return;
    const head = `<tr><th scope="col" class="component-head">Specification</th><th scope="col">Sample</th><th scope="col">\\(\\omega\\)<br><span class="unit-label">(s.e.)</span></th><th scope="col">\\(\\mu\\)<br><span class="unit-label">(s.e.)</span></th><th scope="col">\\(R^2\\)</th><th scope="col">Quarters</th></tr>`;
    const b = rows.map(r => `<tr${r.id === 'baseline' ? ' class="is-target"' : ''}><th scope="row">${esc(r.note)}<br><span class="unit-label">${esc(r.estimator)} · ${esc(r.id)}</span></th><td>${esc(r.sample)}</td>
      <td>${fmt(r.omega, 3)}<br><span class="unit-label">(${fmt(r.omega_se, 3)})</span></td><td>${fmt(r.mu, 3)}<br><span class="unit-label">(${fmt(r.mu_se, 3)})</span></td><td>${r.r2 == null ? '–' : fmt(r.r2, 3)}</td><td>${r.n}</td></tr>`).join('');
    setHTML(target, table('Matching-function regressions', head, b, 'calibration-page-table')
      + '<p class="table-note">\\(\\ln p^H_t = c + (1-\\omega)\\ln x_t + \\mu \\hat Y_t + e_t\\), quarterly, with \\(\\ln x_t\\) and \\(\\hat Y_t\\) (log real GDP) in deviation from a linear trend over each sample; Newey–West standard errors (4 lags). In the literature: Shimer (2005) 0.72; Petrongolo and Pissarides (2001) 0.5–0.7; Barnichon (2010) 0.58. A descriptive estimate: matching-efficiency shocks also move tightness, which biases OLS.</p>');
  }

  function renderLmShocks() {
    const target = body.querySelector('[data-table="lm-shocks"]');
    const s = state.payload.shock_processes;
    if (!target || !s) return;
    const head = `<tr><th scope="col" class="component-head">Series</th><th scope="col">\\(\\rho\\)<br><span class="unit-label">(s.e.)</span></th><th scope="col">95% range</th><th scope="col">\\(\\rho\\), small-sample corrected</th><th scope="col">\\(\\sigma\\)</th><th scope="col">Sample</th></tr>`;
    const b = Object.values(s).filter(Boolean).map(p => `<tr><th scope="row">${tex(p.label)}<br><span class="unit-label">${esc(p.transform)}</span></th><td>${fmt(p.rho, 3)}<br><span class="unit-label">(${fmt(p.rho_se, 3)})</span></td>
      <td>${fmt(p.rho_low, 3)}–${fmt(p.rho_high, 3)}</td><td>${fmt(p.rho_kendall, 3)}</td><td>${fmt(p.sigma, 3)}</td><td>${esc(p.sample)}</td></tr>`).join('');
    setHTML(target, table('Shock processes measured in the data', head, b, 'calibration-page-table')
      + '<p class="table-note">AR(1) without constant on deviations from a linear trend, quarterly (the rule used for technology shocks); \\(\\sigma\\): standard deviation of the innovations, in percent (log points × 100) for series in logs, in log points for the matching residual. Small-sample correction: Kendall (1954), \\(\\hat\\rho + (1 + 3\\hat\\rho)/T\\).</p>');
  }

  const SS_LABELS = {
    U: 'U', pH: 'p^H', pJ: 'p^J', omega: '\\omega', h: 'h', b_over_wh: 'b/(wh)', varsig: '\\varsigma', beta: '\\beta', g_x: 'g_X', alpha: '\\alpha', delta: '\\delta',
    theta: '\\theta', b: 'b', kappa: '\\kappa', s: 's', m: 'm',
    hire_cost_over_qwage: '\\kappa/p^J \\div wh', hiring_cost_share_Y: '\\kappa v/Y', labour_share: 'whn/Y', wh_over_MPL: 'wh/MPL', z_over_MPL: 'z/MPL',
    leisure_over_MPL: '\\text{leisure}/MPL', z_over_wh: 'z/wh', fundamental_surplus: '(MPL - z)/MPL',
  };
  const ssRow = (title, obj, digits) => `<tr><th scope="row">${title}</th>${Object.entries(obj).filter(([k]) => k !== 'feasible').map(([k, v]) => `<td><span class="unit-label">\\(${SS_LABELS[k] || esc(k)}\\)</span><br>${v == null ? '–' : fmt(v, digits)}</td>`).join('')}</tr>`;

  function renderLmSteady() {
    const target = body.querySelector('[data-table="lm-steady"]');
    const lsm = state.payload.lsm;
    if (!target) return;
    const ss = lsm && lsm.steady_state;
    if (!ss) { target.innerHTML = `<p class="empty-message">Not available yet${lsm && lsm.note ? ` (${esc(lsm.note)})` : ''}.</p>`; return; }
    const wrap = (cap, html) => `<div class="table-scroll"><table class="data-table shares-table bc-table calibration-page-table"><caption class="visually-hidden">${esc(cap)}</caption><tbody>${html}</tbody></table></div>`;
    let html = wrap('Inputs of the steady state', ssRow('Inputs', ss.inputs, 4))
      + wrap('Parameters implied', ssRow('Parameters', ss.parameters, 4))
      + wrap('Checks', ssRow(`Checks <br><span class="unit-label">${ss.checks.feasible ? 'feasible: z &lt; wh &lt; MPL' : 'not feasible'}</span>`, ss.checks, 3));
    html += `<p class="table-note">Choices: ${Object.entries(ss.choices).map(([k, v]) => `${esc(k)}: ${esc(v)}`).join('; ')}.</p>`;
    const alts = lsm.alternatives || [];
    if (alts.length) {
      const keys = ['theta', 'b', 'kappa', 's', 'm'];
      const ck = ['hire_cost_over_qwage', 'hiring_cost_share_Y', 'labour_share', 'z_over_MPL', 'fundamental_surplus'];
      const head = `<tr><th scope="col" class="component-head">Alternative</th>${keys.concat(ck).map(k => `<th scope="col">\\(${SS_LABELS[k]}\\)</th>`).join('')}<th scope="col">Feasible</th></tr>`;
      const b = alts.map(a => `<tr><th scope="row">${tex(a.label)}</th>${keys.map(k => `<td>${fmt(a.parameters[k], 4)}</td>`).join('')}${ck.map(k => `<td>${fmt(a.checks[k], 3)}</td>`).join('')}<td>${a.checks.feasible ? 'yes' : 'no'}</td></tr>`).join('');
      html += `<p class="table-note"><strong>Sensitivity to the open choices.</strong></p>` + table('Steady state under alternative choices', head, b, 'calibration-page-table');
    }
    const o = lsm.original || {};
    if (o.tex) {
      html += `<p class="table-note">Original values in the model folder (3 December 2026, kept for the record): tex — ${Object.entries(o.tex).map(([k, v]) => `${esc(k)} ${fmt(v, 3)}`).join(', ')}; code — ${Object.entries(o.code).map(([k, v]) => `${esc(k)} ${fmt(v, 3)}`).join(', ')}. The tex targets (b/(wh) = 0.47 and a labour share of 0.6) are not feasible: the outside option would exceed the wage.</p>`;
    }
    setHTML(target, html);
  }

  function renderLmDebate() {
    const target = body.querySelector('[data-table="lm-debate"]');
    const d = state.payload.lsm && state.payload.lsm.open_for_debate;
    if (!target || !d) return;
    setHTML(target, `<ul class="callout-list">${d.map(x => `<li>${tex(x.item)} <span class="unit-label">(${esc(x.status)})</span></li>`).join('')}</ul>`);
  }

  const momentState = { filter: 'hp1600', sample: 'full' };
  function renderLmMoments() {
    const target = body.querySelector('[data-table="lm-moments"]');
    const mo = state.payload.moments;
    if (!target || !mo) return;
    const label = Object.fromEntries(mo.variables.map(v => [v.key, v.label]));
    const btn = (group, id, text) => `<button type="button" data-moment-${group}="${esc(id)}" aria-pressed="${momentState[group] === id}">${esc(text)}</button>`;
    const controls = `<div class="dashboard-controls moment-controls"><div class="segmented-field"><span class="segmented-label">Filter</span><div class="segmented" role="group" aria-label="Filter">${btn('filter', 'hp1600', 'HP, λ = 1600 (default)')}${btn('filter', 'hp1e5', 'HP, λ = 10⁵ (Shimer)')}</div></div>
      <div class="segmented-field"><span class="segmented-label">Sample</span><div class="segmented" role="group" aria-label="Sample">${mo.samples.map(s => btn('sample', s.id, s.id === 'full' ? `${s.from}–latest` : s.id)).join('')}</div></div></div>`;
    const rows = mo.tables[`${momentState.filter}|${momentState.sample}`] || [];
    const head = `<tr><th scope="col" class="component-head">Series</th><th scope="col">Standard deviation<br><span class="unit-label">(percent)</span></th><th scope="col">Relative to output</th><th scope="col">Autocorrelation</th>
      <th scope="col">Correlation with output</th><th scope="col">Correlation with output per worker</th><th scope="col">Correlation with output per hour</th></tr>`;
    const b = rows.map(r => `<tr><th scope="row">${tex(label[r.key] || r.key)}<br><span class="unit-label">${esc(r.sample)}</span></th><td>${fmt(r.sd, 2)}</td><td>${fmt(r.rel_sd_gdp, 2)}</td><td>${fmt(r.ar1, 3)}</td>
      <td>${fmt(r.corr_gdp, 3)}</td><td>${fmt(r.corr_prod_worker, 3)}</td><td>${fmt(r.corr_prod_hour, 3)}</td></tr>`).join('');
    setHTML(target, controls + table('Cyclical moments of the labour market', head, b, 'cross-table')
      + '<p class="table-note">Cycles of 100 × log of quarterly averages, each sample filtered on its own. Hornstein, Krusell and Violante (2005, Table 1), 1951–2004: standard deviations 0.13 (u), 0.14 (v), 0.26 (v/u) with λ = 1600 and 0.20, 0.23, 0.38 with λ = 10⁵ (in log points: 13, 14 and 26 percent); correlation of u with output per worker −0.29 and −0.40.</p>');
    target.querySelectorAll('button[data-moment-filter], button[data-moment-sample]').forEach(b2 => b2.addEventListener('click', () => {
      if (b2.dataset.momentFilter) momentState.filter = b2.dataset.momentFilter;
      if (b2.dataset.momentSample) momentState.sample = b2.dataset.momentSample;
      renderLmMoments();
    }));
  }

  function renderTables() {
    renderLmFacts();
    renderLmTargets();
    renderLmMatching();
    renderLmShocks();
    renderLmSteady();
    renderLmDebate();
    renderLmMoments();
    renderTargets();
    renderBbr();
    renderCrises();
    renderEntry();
    renderSize();
    renderCalibration();
    renderSurvival();
    renderStats('annual');
    renderStats('quarterly');
    renderCycleStats('annual');
    renderCycleStats('quarterly');
  }

  /* Page ---------------------------------------------------- */

  function updatePage() {
    const p = state.payload;
    const links = p.downloads || {};
    body.querySelectorAll('[data-download]').forEach(link => {
      const path = links[link.dataset.download];
      link.hidden = !path;
      if (path) link.href = D.siteUrl(body.dataset.siteBase, path);
    });
    const downloads = body.querySelector('[data-role="downloads"]');
    if (downloads) downloads.hidden = false;
    const note = body.querySelector('[data-role="update-note"]');
    if (note && p.generated_at_utc) {
      note.textContent = `Data updated on ${new Date(p.generated_at_utc).toLocaleDateString('en-GB')}`;
      note.hidden = false;
    }
    const vintage = body.querySelector('[data-role="bds-vintage"]');
    if (vintage && p.annual) vintage.textContent = `the ${p.annual.vintage} vintage (1978–${p.annual.dates[p.annual.dates.length - 1].slice(0, 4)})`;
    const bds = body.querySelector('[data-role="bds-note"]');
    if (bds && p.annual) {
      const y = Number(p.annual.dates[p.annual.dates.length - 1].slice(0, 4));
      bds.textContent = `Annual data (Business Dynamics Statistics, ${p.annual.vintage} release): a year runs from March of the previous year to March (employment on 12 March), so ${y} is March ${y - 1} to March ${y}.`;
    }
  }

  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || !state.payload) return;
        if (entry.target.dataset.chart === 'beveridge') renderBeveridge(entry.target);
        else renderCard(entry.target);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '300px 0px' })
    : null;

  async function load() {
    const status = body.querySelector('[data-role="page-status"]');
    try {
      const response = await S.fetchFresh(body.dataset.dataUrl.replace('{country}', 'us'));
      state.payload = await response.json();
      if (!state.payload || !(state.payload.annual || state.payload.quarterly)) throw new Error('The data file does not contain the expected series.');
      status.hidden = true;
      updatePage();
      renderTables();
      cards.forEach(card => {
        if (observer) observer.observe(card);
        else if (card.dataset.chart === 'beveridge') renderBeveridge(card);
        else renderCard(card);
      });
    } catch (error) {
      status.hidden = false;
      status.className = 'render-error';
      status.innerHTML = '<span class="render-error-title">The data could not be loaded.</span>'
        + 'Please try again later. If the problem persists, please let me know.'
        + `<span class="render-error-message">${esc(error.message)}</span>`;
    } finally {
      S.releaseReveal();
    }
  }

  /* Links that open and scroll to a ribbon. */
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-open-ribbon]');
    const target = link && document.getElementById(link.getAttribute('href').slice(1));
    if (!target || target.tagName !== 'DETAILS') return;
    event.preventDefault();
    target.open = true;
    target.scrollIntoView({ block: 'start' });
  });

  load();
})();
