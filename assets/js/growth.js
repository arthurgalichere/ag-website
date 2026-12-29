/*
  Last edited: 2026-12-29 21:46 UTC (Claude, economics chat)
  Pages Economic Growth and Development (economic-growth.html) and Growth
  (growth.html). Both read one JSON file made by growth_data.py. The page is
  the one named in data-dashboard; each figure is a function in CHARTS, named
  in data-chart. Charts drawn with the Penn World Table follow the version
  switch at the top of the page.
*/
(() => {
  const body = document.querySelector('[data-dashboard="economic-growth"], [data-dashboard="growth"]');
  if (!body) return;
  const A = window.AGDashboards;
  const { formatNumber, siteUrl, svg, cssVar } = A;
  /* Six colours that readers with a colour-vision deficiency can tell apart,
     every pair (checked with the simulations of Machado, Oliveira and Fernandes,
     2009); then the first four again, dashed. */
  const COLOURS = ['#3b5a75', '#e07000', '#3f9fdc', '#1c1c1e', '#a24fc8', '#8a1a1a'];
  const STYLES = [...COLOURS.map(color => ({ color })), ...COLOURS.slice(0, 4).map(color => ({ color, dash: '7 5' }))];
  const MAX_COUNTRIES = STYLES.length;
  /* The benchmark countries keep the same style on every chart. */
  const BENCHMARKS = ['USA', 'GBR', 'FRA', 'DEU', 'JPN', 'ARG', 'CHN', 'IND', 'GHA', 'ZAF'];
  const WORLD = { color: '#2ca02c', dash: '7 5' };
  const state = { data: null, version: '11.0', live: new Map() };
  const base = body.dataset.siteBase;
  const name = code => (code === 'USA' ? 'United States' : state.data.names[code] || code);
  const pwt = () => state.data.pwt[state.version];
  const usd = year => `${year} USD, PPP`;

  /* ---------- parts of a card ---------- */
  const part = (card, role) => card.querySelector(`[data-role="${role}"]`);

  function legend(card, items) {
    const list = part(card, 'chart-legend');
    list.textContent = '';
    items.forEach(item => {
      const li = document.createElement('li');
      const swatch = svg('svg', { class: 'legend-swatch', viewBox: '0 0 28 10', 'aria-hidden': 'true' }, li);
      if (item.dot) svg('circle', { cx: 14, cy: 5, r: 4, fill: item.color }, swatch);
      else svg('line', { x1: 0, x2: 28, y1: 5, y2: 5, stroke: item.color, 'stroke-width': 2.4, 'stroke-dasharray': item.dash || 'none' }, swatch);
      li.append(item.label);
      list.append(li);
    });
    list.hidden = items.length < 2;
  }

  /* Country choice: one button per chosen country (removes it) and a list. */
  function picker(card, codes, available, redraw) {
    const box = part(card, 'chart-controls');
    const field = document.createElement('div');
    field.className = 'country-picker';
    const chosen = codes.filter(code => available().includes(code));
    /* Each country keeps its style while others are added or removed. */
    const slots = new Map();
    const settle = () => {
      [...slots.keys()].filter(code => !chosen.includes(code)).forEach(code => slots.delete(code));
      const used = () => [...slots.values()];
      chosen.filter(code => !slots.has(code) && BENCHMARKS.includes(code) && !used().includes(BENCHMARKS.indexOf(code)))
        .forEach(code => slots.set(code, BENCHMARKS.indexOf(code)));
      chosen.filter(code => !slots.has(code)).forEach(code => slots.set(code, STYLES.findIndex((_, i) => !used().includes(i))));
    };
    const draw = () => {
      field.textContent = '';
      chosen.forEach(code => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'country-chip';
        button.textContent = `${name(code)} ×`;
        button.setAttribute('aria-label', `Remove ${name(code)}`);
        button.disabled = chosen.length === 1;
        button.addEventListener('click', () => { chosen.splice(chosen.indexOf(code), 1); draw(); redraw(); });
        field.append(button);
      });
      const select = document.createElement('select');
      select.setAttribute('aria-label', 'Add a country');
      select.add(new Option('Add a country…', ''));
      available().filter(code => !chosen.includes(code)).sort((a, b) => name(a).localeCompare(name(b)))
        .forEach(code => select.add(new Option(name(code), code)));
      select.disabled = chosen.length >= MAX_COUNTRIES;
      select.addEventListener('change', () => { if (select.value) { chosen.push(select.value); draw(); redraw(); } });
      field.append(select);
    };
    draw();
    box.append(field);
    return {
      get codes() { return chosen.filter(code => available().includes(code)); },
      style(code) { settle(); return STYLES[slots.get(code)]; },
      refresh: draw,
    };
  }

  function choice(card, label, options, value, onChange) {
    const box = part(card, 'chart-controls');
    const field = document.createElement('div');
    field.className = 'segmented-field';
    const group = document.createElement('div');
    group.className = 'segmented';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    options.forEach(([key, text]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.value = key;
      button.textContent = text;
      button.setAttribute('aria-pressed', String(key === value));
      group.append(button);
    });
    field.append(group);
    box.append(field);
    return A.segmented(field, onChange);
  }

  /* ---------- drawing ---------- */
  function draw(card, make) {
    state.live.get(card)?.destroy();
    part(card, 'chart-status')?.remove();
    /* A fresh frame, without the listeners of the previous chart. */
    const old = part(card, 'chart-frame');
    const frame = old.cloneNode(false);
    old.replaceWith(frame);
    frame.hidden = false;
    state.live.set(card, make(frame));
  }

  /* Distance between the years on the axis, for the width of the chart. */
  const yearStep = (xs, frame) => {
    const least = (xs[xs.length - 1] - xs[0]) / Math.max(3, frame.clientWidth / 85);
    return [5, 10, 20, 25, 50, 100, 200, 250, 500].find(step => step >= least) || 500;
  };

  /* series: [{label, color, x: [years], y: [values], dash}] on any years. */
  function lines(card, series, options) {
    const from = options.from ?? -Infinity;
    const xs = [...new Set(series.flatMap(item => item.x))].filter(x => x >= from).sort((a, b) => a - b);
    const items = series.map((item, i) => {
      const map = new Map(item.x.map((x, k) => [x, item.y[k]]));
      return { label: item.label, color: item.color || STYLES[i].color, dash: item.color ? item.dash : item.dash || STYLES[i].dash, values: xs.map(x => map.get(x) ?? null) };
    });
    part(card, 'chart-subtitle').textContent = options.subtitle;
    legend(card, items);
    draw(card, frame => A.lineChart(frame, {
      xValues: xs, xLabel: year => `Year ${year}`, series: items, yTitle: options.yTitle, digits: options.digits ?? 0,
      ratio: options.ratio, connect: true, xStep: yearStep(xs, frame), readBy: 'year', yRange: options.ratio ? undefined : options.yRange,
      zeroLine: options.zeroLine, readout: part(card, 'chart-readout'), label: options.label,
    }));
  }

  /* Panels next to each other (one under the other on phones), one series each. */
  function pair(card, subtitle, panels) {
    part(card, 'chart-subtitle').textContent = subtitle;
    legend(card, []);
    draw(card, frame => {
      frame.classList.add('chart-pair');
      const charts = panels.map(panel => {
        const box = document.createElement('div');
        const title = document.createElement('p');
        title.className = 'panel-title';
        title.textContent = panel.title;
        const area = document.createElement('div');
        area.className = 'chart-frame';
        box.append(title, area);
        frame.append(box);
        const { x: xs, y } = panel.data;
        return A.lineChart(area, {
          xValues: xs, xLabel: year => `Year ${year}`, series: [{ label: panel.title, color: COLOURS[0], values: y }], yTitle: panel.yTitle, digits: panel.digits ?? 0,
          connect: true, xStep: Math.max(50, yearStep(xs, area)), readBy: 'year', yRange: panel.yRange, readout: part(card, 'chart-readout'), label: panel.label,
        });
      });
      return { destroy() { charts.forEach(chart => chart.destroy()); } };
    });
  }

  /* Ticks of a ratio axis inside [min, max]: powers of 2, or 1, 2, 5, 10, 20, 50... */
  const ratioTicks = (min, max, kind) => {
    const all = [];
    if (kind === 2) for (let k = -20; k <= 20; k += 1) all.push(2 ** k);
    else for (let power = 1e-6; power < 1e12; power *= 10) all.push(power, 2 * power, 5 * power);
    return all.filter(v => v >= min * 0.999 && v <= max * 1.001);
  };
  const fraction = value => (value >= 1 ? String(Math.round(value)) : `1/${Math.round(1 / value)}`);

  /* points: [{code, x, y}]; axes: {title, log: 2 or 0, ticks, format}. */
  function scatter(frame, options) {
    const { points, xAxis, yAxis, labels = [], readout } = options;
    frame.textContent = '';
    frame.setAttribute('tabindex', '0');
    frame.setAttribute('role', 'group');
    frame.setAttribute('aria-roledescription', 'interactive chart');
    frame.setAttribute('aria-label', `${options.label}. Use the left and right arrow keys to read the countries.`);
    const root = svg('svg', { class: 'chart-svg', 'aria-hidden': 'true', focusable: 'false' }, frame);
    const order = points.slice().sort((a, b) => a.x - b.x);
    let geometry = null;
    let current = null;

    const scale = (axis, values, count) => {
      const min = Math.min(...values);
      const max = Math.max(...values);
      if (axis.log) {
        const pad = (max / min) ** 0.03;
        const [lo, hi] = [min / pad, max * pad];
        return { t: ratioTicks(lo, hi, axis.log), lo, hi, f: v => Math.log(v / lo) / Math.log(hi / lo) };
      }
      const from = axis.zero ? Math.min(0, min) : min;
      const step = A.niceStep(max - from, count);
      const lo = Math.floor(from / step) * step;
      const hi = Math.ceil(max / step) * step;
      return { t: A.ticks(lo, hi, step), lo, hi, f: v => (v - lo) / (hi - lo), digits: A.stepDecimals(step) };
    };
    const text = (axis, s, value) => (axis.format ? axis.format(value) : formatNumber(value, s.digits ?? 0));

    function paint() {
      const width = Math.max(280, frame.clientWidth);
      const height = Math.round(Math.min(480, Math.max(300, width * 0.56)));
      const compact = width < 560;
      const size = compact ? 12 : 13;
      const X = scale(xAxis, points.map(p => p.x), compact ? 4 : 7);
      const Y = scale(yAxis, points.map(p => p.y), compact ? 5 : 7);
      const chars = Math.max(...Y.t.map(v => text(yAxis, Y, v).length));
      const titles = A.splitTitle(yAxis.title, (height - 57) / (size * 0.52));
      const margin = { top: 14, right: compact ? 12 : 22, bottom: compact ? 62 : 46, left: Math.max(30, 12 + chars * size * 0.52) + titles.length * (size + 3) };
      const plotW = width - margin.left - margin.right;
      const plotH = height - margin.top - margin.bottom;
      const x = v => margin.left + X.f(v) * plotW;
      const y = v => margin.top + (1 - Y.f(v)) * plotH;
      root.setAttribute('viewBox', `0 0 ${width} ${height}`);
      root.setAttribute('width', width);
      root.setAttribute('height', height);
      root.textContent = '';
      const ink = cssVar(frame, '--chart-ink', '#3a3a3c');
      const grid = cssVar(frame, '--chart-grid', 'rgba(28,28,30,0.08)');
      const zero = cssVar(frame, '--chart-zero', 'rgba(28,28,30,0.45)');
      const axis = svg('g', { class: 'chart-axis', 'font-size': size, fill: ink }, root);
      const put = (attributes, content, parent = axis) => { svg('text', attributes, parent).textContent = content; };
      Y.t.forEach(v => {
        const strong = v === 0 && !yAxis.log;
        svg('line', { x1: margin.left, x2: margin.left + plotW, y1: y(v), y2: y(v), stroke: strong ? zero : grid }, axis);
        put({ x: margin.left - 6, y: y(v) + 4, 'text-anchor': 'end' }, text(yAxis, Y, v));
      });
      const every = Math.ceil(X.t.length / (plotW / (compact ? 48 : 56)));
      X.t.forEach((v, i) => {
        if ((X.t.length - 1 - i) % every) return;
        svg('line', { x1: x(v), x2: x(v), y1: margin.top + plotH, y2: margin.top + plotH + 4, stroke: zero }, axis);
        put({ x: x(v), y: margin.top + plotH + 17, 'text-anchor': 'middle' }, text(xAxis, X, v));
      });
      svg('line', { x1: margin.left, x2: margin.left + plotW, y1: margin.top + plotH, y2: margin.top + plotH, stroke: zero }, axis);
      titles.forEach((line, i) => put({
        class: 'chart-y-title', 'text-anchor': 'middle',
        transform: `translate(${size - 1 + i * (size + 2)} ${margin.top + plotH / 2}) rotate(-90)`,
      }, line));
      /* The copyright on the left, on its own line if the chart is narrow. */
      const footer = margin.top + plotH + 37;
      put({ x: margin.left + plotW / 2, y: footer, 'text-anchor': 'middle' }, xAxis.title);
      put({ class: 'chart-copyright', x: margin.left, y: compact ? footer + 17 : footer, 'text-anchor': 'start', fill: cssVar(frame, '--chart-copyright', 'rgba(28,28,30,0.55)') }, '© Arthur Galichère');
      if (options.diagonal) {
        const lo = Math.max(X.lo, Y.lo);
        const hi = Math.min(X.hi, Y.hi);
        svg('line', { x1: x(lo), y1: y(lo), x2: x(hi), y2: y(hi), stroke: zero, 'stroke-width': 1.4 }, root);
      }
      const dots = svg('g', {}, root);
      points.forEach(p => svg('circle', { cx: x(p.x), cy: y(p.y), r: compact ? 2.8 : 3.4, fill: p.color || COLOURS[0], 'fill-opacity': 0.62 }, dots));
      /* Labels of the main countries, only where they fit. */
      const taken = [];
      labels.map(code => points.find(p => p.code === code)).filter(Boolean).forEach(p => {
        const label = name(p.code);
        const w = label.length * size * 0.5;
        const px = x(p.x);
        const right = px + 7 + w < margin.left + plotW;
        const boxes = [[right ? px + 6 : px - 6 - w, y(p.y) + 4], [px - w / 2, y(p.y) - 7], [px - w / 2, y(p.y) + 16]];
        const spot = boxes.find(([bx, by]) => bx > margin.left && bx + w < margin.left + plotW && by > margin.top + 8 && by < margin.top + plotH
          && !taken.some(t => bx < t[0] + t[2] && bx + w > t[0] && Math.abs(by - t[1]) < size));
        if (!spot) return;
        taken.push([...spot, w]);
        put({ x: spot[0], y: spot[1], 'font-size': size - 1, fill: ink }, label, root);
      });
      const ring = svg('circle', { r: 6, fill: 'none', stroke: ink, 'stroke-width': 1.6, visibility: 'hidden' }, root);
      geometry = { x, y, ring };
      if (current) show(current);
    }

    function show(point) {
      current = point;
      if (!point) { geometry.ring.setAttribute('visibility', 'hidden'); return; }
      geometry.ring.setAttribute('cx', geometry.x(point.x));
      geometry.ring.setAttribute('cy', geometry.y(point.y));
      geometry.ring.setAttribute('visibility', 'visible');
      readout.textContent = `${name(point.code)} · ${options.read(point)}`;
    }
    root.addEventListener('pointermove', event => {
      const rect = root.getBoundingClientRect();
      const k = rect.width / root.viewBox.baseVal.width;
      const px = (event.clientX - rect.left) / k;
      const py = (event.clientY - rect.top) / k;
      const gap = p => (geometry.x(p.x) - px) ** 2 + (geometry.y(p.y) - py) ** 2;
      const best = points.reduce((a, b) => (gap(b) < gap(a) ? b : a));
      show(gap(best) < 900 ? best : null);
    });
    root.addEventListener('pointerleave', () => { if (document.activeElement !== frame) show(null); });
    frame.addEventListener('keydown', event => {
      const step = { ArrowRight: 1, ArrowLeft: -1, PageUp: 10, PageDown: -10 }[event.key];
      if (!step) return;
      event.preventDefault();
      show(order[Math.max(0, Math.min(order.length - 1, (current ? order.indexOf(current) : -1) + step))]);
    });
    frame.addEventListener('blur', () => show(null));
    let timer = null;
    const observer = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(paint, 80); });
    observer.observe(frame);
    paint();
    return { destroy() { observer.disconnect(); } };
  }

  /* Vertical bars with their values, as in the lecture. */
  function bars(frame, options) {
    frame.textContent = '';
    frame.setAttribute('role', 'img');
    frame.setAttribute('aria-label', `${options.label}: ${options.items.map(i => `${i.label} ${formatNumber(i.value, 0)}`).join(', ')}.`);
    const root = svg('svg', { class: 'chart-svg', 'aria-hidden': 'true', focusable: 'false' }, frame);
    function paint() {
      const width = Math.max(280, frame.clientWidth);
      const compact = width < 560;
      const size = compact ? 11 : 13;
      const height = Math.round(Math.min(440, Math.max(280, width * 0.48)));
      const step = A.niceStep(Math.max(...options.items.map(i => i.value)), compact ? 5 : 7);
      const top = Math.ceil(Math.max(...options.items.map(i => i.value)) / step) * step;
      const margin = { top: 22, right: 8, bottom: compact ? 62 : 48, left: 12 + formatNumber(top, 0).length * size * 0.52 + size + 3 };
      const plotW = width - margin.left - margin.right;
      const plotH = height - margin.top - margin.bottom;
      const y = v => margin.top + (1 - v / top) * plotH;
      root.setAttribute('viewBox', `0 0 ${width} ${height}`);
      root.setAttribute('width', width);
      root.setAttribute('height', height);
      root.textContent = '';
      const ink = cssVar(frame, '--chart-ink', '#3a3a3c');
      const zero = cssVar(frame, '--chart-zero', 'rgba(28,28,30,0.45)');
      const axis = svg('g', { class: 'chart-axis', 'font-size': size, fill: ink }, root);
      const put = (attributes, content) => { svg('text', attributes, axis).textContent = content; };
      A.ticks(0, top, step).forEach(v => {
        svg('line', { x1: margin.left, x2: width - margin.right, y1: y(v), y2: y(v), stroke: v ? cssVar(frame, '--chart-grid', 'rgba(28,28,30,0.08)') : zero }, axis);
        put({ x: margin.left - 6, y: y(v) + 4, 'text-anchor': 'end' }, formatNumber(v, 0));
      });
      put({ class: 'chart-y-title', 'text-anchor': 'middle', transform: `translate(${size - 1} ${margin.top + plotH / 2}) rotate(-90)` }, options.yTitle);
      const slot = plotW / options.items.length;
      const w = Math.min(70, slot * 0.62);
      options.items.forEach((item, i) => {
        const cx = margin.left + slot * (i + 0.5);
        svg('rect', { x: cx - w / 2, y: y(item.value), width: w, height: margin.top + plotH - y(item.value), fill: COLOURS[0] }, axis);
        put({ x: cx, y: y(item.value) - 5, 'text-anchor': 'middle', 'font-size': size - 1 }, formatNumber(item.value, 0));
        const slanted = item.label.length * size * 0.52 > slot;
        put(slanted
          ? { 'text-anchor': 'end', transform: `translate(${cx + 4} ${margin.top + plotH + 14}) rotate(-30)`, 'font-size': size - 1 }
          : { x: cx, y: margin.top + plotH + 17, 'text-anchor': 'middle' }, item.label);
      });
      put({ class: 'chart-copyright', x: margin.left, y: height - 5, 'text-anchor': 'start', fill: cssVar(frame, '--chart-copyright', 'rgba(28,28,30,0.55)') }, '© Arthur Galichère');
    }
    let timer = null;
    const observer = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(paint, 80); });
    observer.observe(frame);
    paint();
    return { destroy() { observer.disconnect(); frame.textContent = ''; } };
  }

  /* ---------- the charts ---------- */
  const maddison = code => ({ label: name(code), ...state.data.maddison.data[code] });
  const pwtLine = (code, key = 'y') => ({ label: name(code), x: pwt().years, y: pwt()[key][code] });
  const MAIN = ['USA', 'GBR', 'FRA', 'DEU', 'JPN', 'ARG', 'CHN', 'IND', 'GHA'];
  const MARKED = ['USA', 'CHN', 'IND', 'FRA', 'GBR', 'BRA', 'NGA', 'JPN', 'ZAF', 'ETH', 'QAT', 'DEU', 'KOR', 'ARG', 'GHA', 'BDI', 'NOR', 'RWA', 'VNM'];

  function longRun(card, codes, from, options) {
    let ratio = 'level';
    const redraw = () => {
      lines(card, pick.codes.map(code => ({ ...maddison(code), ...pick.style(code) })), {
        from, ratio: ratio === 'ratio', yRange: [0, 0], yTitle: state.data.maddison.unit,
        subtitle: `Real GDP per capita, ${state.data.maddison.unit}${ratio === 'ratio' ? ', ratio scale' : ''}`, label: options.label,
      });
      papers(card.dataset.chart, pick.codes);
    };
    choice(card, 'Vertical axis', [['level', 'Standard scale'], ['ratio', 'Ratio scale']], ratio, value => { ratio = value; redraw(); });
    const pick = picker(card, codes, () => Object.keys(state.data.maddison.data), redraw);
    redraw();
  }

  /* The database asks to cite the original papers of the countries shown. */
  const shown = new Map();
  function papers(chart, codes) {
    shown.set(chart, codes);
    const list = body.querySelector('[data-role="maddison-papers"]');
    if (!list) return;
    list.textContent = '';
    [...new Set([...shown.values()].flat())].sort((a, b) => name(a).localeCompare(name(b))).forEach(code => {
      const sources = state.data.maddison.papers[code];
      if (!sources) return;
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = `${name(code)}. `;
      li.append(strong, sources.join(' '));
      list.append(li);
    });
  }

  function wellbeing(card, key, yTitle, digits) {
    const redraw = () => {
      const year = pwt().years.at(-1);
      const points = Object.entries(pwt()[key]).map(([code, [x, y]]) => ({ code, x, y }));
      part(card, 'chart-subtitle').textContent = `${yTitle} against real GDP per capita (${usd(pwt().base)}, ratio scale), ${points.length} countries, ${year}`;
      draw(card, frame => scatter(frame, {
        points, labels: MARKED, label: `${yTitle} and GDP per capita across countries`, readout: part(card, 'chart-readout'),
        xAxis: { title: `GDP per Capita, ${usd(pwt().base)}`, log: 10, format: v => formatNumber(v, 0) }, yAxis: { title: yTitle },
        read: p => `GDP per capita: ${formatNumber(p.x, 0)} · ${yTitle}: ${formatNumber(p.y, digits)}`,
      }));
    };
    redraw();
    return redraw;
  }

  const plain = (card, series, options) => lines(card, series, options);
  const INCOME = { WLD: 'World', HIC: 'High-income countries', LMY: 'Low- and middle-income countries', LIC: 'Low-income countries' };
  const INCOME_STYLES = { WLD: WORLD, HIC: STYLES[0], LMY: STYLES[1], LIC: STYLES[3] };
  const income = (data, codes) => codes.map(code => ({ label: INCOME[code], ...INCOME_STYLES[code], ...data[code] }));

  const accountingYears = () => Object.keys(pwt().accounting);
  let accountingYear = '2019';
  const accounting = () => pwt().accounting[accountingYear] || pwt().accounting[accountingYears().at(-1)];

  const CHARTS = {
    'very-long-run': card => longRun(card, ['USA', 'GBR', 'FRA', 'JPN', 'ARG', 'CHN', 'GHA'], 1, { label: 'GDP per capita over the very long run' }),
    'united-states': card => lines(card, [maddison('USA')], {
      from: 1870, yRange: [0, 0], yTitle: state.data.maddison.unit, subtitle: `Real GDP per capita, ${state.data.maddison.unit}`, label: 'GDP per capita of the United States since 1870',
    }),
    'long-run': card => longRun(card, ['USA', 'GBR', 'FRA', 'DEU', 'JPN', 'ARG', 'ZAF', 'CHN'], 1870, { label: 'GDP per capita since 1870' }),
    'post-war': card => {
      const redraw = () => lines(card, pick.codes.map(code => ({ ...pwtLine(code), ...pick.style(code) })), {
        yRange: [0, 0], yTitle: usd(pwt().base), subtitle: `Real GDP per capita, ${usd(pwt().base)}, Penn World Table ${state.version}`, label: 'GDP per capita since 1950',
      });
      const pick = picker(card, MAIN, () => Object.keys(pwt().y), redraw);
      redraw();
      return () => { pick.refresh(); redraw(); };
    },
    'one-year': card => {
      const box = part(card, 'chart-controls');
      const select = document.createElement('select');
      select.className = 'year-select';
      select.setAttribute('aria-label', 'Year');
      const fill = () => {
        const keep = select.value || '2015';
        select.textContent = '';
        pwt().years.slice().reverse().forEach(year => select.add(new Option(String(year), String(year))));
        select.value = pwt().years.includes(+keep) ? keep : String(pwt().years.at(-1));
      };
      fill();
      box.append(select);
      const redraw = () => {
        const at = pwt().years.indexOf(+select.value);
        const items = pick.codes.map(code => ({ label: name(code), value: pwt().y[code][at] })).filter(i => Number.isFinite(i.value)).sort((a, b) => a.value - b.value);
        part(card, 'chart-subtitle').textContent = `Real GDP per capita in ${select.value}, ${usd(pwt().base)}, Penn World Table ${state.version}`;
        const ratio = items.length > 1 ? items.at(-1).value / items[0].value : null;
        part(card, 'chart-readout').textContent = ratio ? `${items.at(-1).label} / ${items[0].label} = ${formatNumber(ratio, 1)}` : '';
        draw(card, frame => bars(frame, { items, yTitle: usd(pwt().base), label: `GDP per capita in ${select.value}` }));
      };
      select.addEventListener('change', redraw);
      const pick = picker(card, ['GHA', 'IND', 'CHN', 'ARG', 'FRA', 'GBR', 'USA'], () => Object.keys(pwt().y), redraw);
      redraw();
      return () => { fill(); pick.refresh(); redraw(); };
    },
    'growth-rates': card => plain(card, [['WLD', 'World', WORLD], ['ADV', 'Advanced economies', STYLES[0]], ['OTH', 'Other economies', STYLES[1]]].map(([k, label, style]) => ({ label, ...style, ...state.data.growth[k] })), {
      zeroLine: true, digits: 1, yTitle: 'Percent', subtitle: 'Growth of real GDP per capita, percent a year', label: 'Growth of GDP per capita, advanced and other economies',
    }),
    hdi: card => wellbeing(card, 'hdi', 'Human Development Index', 3),
    satisfaction: card => wellbeing(card, 'satisfaction', 'Life Satisfaction (0 to 10)', 1),
    'poverty-long': card => {
      const { long_run: share, long_run_people: people } = state.data.poverty;
      pair(card, 'People who cannot afford basic needs', [
        ...(people ? [{ title: 'Number of people', data: people, yRange: [0, 0], yTitle: 'Millions of People', label: 'Number of people in extreme poverty since 1820' }] : []),
        { title: 'Share of the world population', data: share, yRange: [0, 100], digits: 1, yTitle: 'Percent of World Population', label: 'Share of the world population in extreme poverty since 1820' },
      ]);
    },
    'poverty-lines': card => plain(card, [['300', '$3.00 a day'], ['420', '$4.20 a day'], ['830', '$8.30 a day']].map(([k, label]) => ({ label, ...state.data.poverty.lines[k] })), {
      yRange: [0, 0], digits: 1, yTitle: 'Percent of World Population', subtitle: 'Share of the world population below three poverty lines, percent (2021 PPP)', label: 'Poverty in the world at three poverty lines',
    }),
    'poverty-people': card => plain(card, [{ label: 'World', ...state.data.poverty.people }], {
      yRange: [0, 0], yTitle: 'Millions of People', subtitle: 'People living on less than $3.00 a day (2021 PPP), millions', label: 'Number of people in extreme poverty',
    }),
    life: card => plain(card, income(state.data.life, ['WLD', 'HIC', 'LMY', 'LIC']), { digits: 1, yTitle: 'Years', subtitle: 'Life expectancy at birth, years', label: 'Life expectancy by income group' }),
    mortality: card => plain(card, income(state.data.mortality, ['WLD', 'HIC', 'LMY', 'LIC']), {
      yRange: [0, 0], digits: 1, yTitle: 'Deaths per 1,000 Births', subtitle: 'Deaths under the age of five per 1,000 live births', label: 'Child mortality by income group',
    }),

    /* Page Growth */
    'accounting-output': card => accountingChart(card, 1, 'Predicted Output per Person', true, 'Output per person predicted by capital alone, and observed'),
    'accounting-tfp': card => accountingChart(card, 3, 'Implied TFP', false, 'Total factor productivity implied by the model, against output per person'),
    'convergence-oecd': card => convergence(card, code => state.data.oecd.includes(code), 'the 24 members of the OECD in 1973'),
    'convergence-world': card => convergence(card, () => true, 'all countries with data since 1960'),
    investment: card => averages(card, 1, 'Investment Rate, Percent of GDP', 'Average investment rate'),
    depreciation: card => averages(card, 2, 'Depreciation Rate, Percent', 'Average depreciation rate'),
    labour: card => {
      const redraw = () => lines(card, pick.codes.map(code => ({ ...pick.style(code), label: name(code), x: pwt().years, y: pwt().labour[code].map(v => (v == null ? null : 100 * v)) })), {
        digits: 1, yTitle: 'Percent of GDP', subtitle: `Labour compensation, percent of GDP, Penn World Table ${state.version}`, label: 'Labour share across countries',
      });
      const pick = picker(card, ['USA', 'SWE', 'CAN', 'JPN', 'FRA'], () => Object.keys(pwt().labour), redraw);
      redraw();
      return () => { pick.refresh(); redraw(); };
    },
    scale: card => cross(card, () => ({
      points: Object.entries(pwt().scale).map(([code, [x, y]]) => ({ code, x, y })), xTitle: 'Population in 1970, Millions', yTitle: 'Growth, Percent a Year',
      subtitle: 'Average growth of GDP per capita, 1970 to 2010, against population in 1970 (ratio scale)', log: 10,
      format: v => (v < 1 ? formatNumber(v, v < 0.1 ? 3 : 2) : formatNumber(v, 0)),
      read: p => `Population: ${formatNumber(p.x, 1)} million · growth: ${formatNumber(p.y, 1)}% a year`,
    })),
    measures: card => {
      const box = part(card, 'chart-controls');
      const select = document.createElement('select');
      select.className = 'year-select';
      select.setAttribute('aria-label', 'Country');
      const fill = () => {
        const keep = select.value || 'ARG';
        select.textContent = '';
        Object.keys(pwt().y).sort((a, b) => name(a).localeCompare(name(b))).forEach(code => select.add(new Option(name(code), code)));
        select.value = pwt().y[keep] ? keep : 'ARG';
      };
      fill();
      box.append(select);
      const redraw = () => lines(card, [{ ...pwtLine(select.value), label: 'National-accounts growth (rgdpna)' }, { ...pwtLine(select.value, 'ye'), label: 'Chained PPPs (rgdpe)' }], {
        yRange: [0, 0], yTitle: usd(pwt().base), subtitle: `Real GDP per capita of ${name(select.value)}, ${usd(pwt().base)}, Penn World Table ${state.version}`, label: 'Two measures of real GDP per capita',
      });
      select.addEventListener('change', redraw);
      redraw();
      return () => { fill(); redraw(); };
    },
  };

  /* A cross-section, with its correlation (on the scales of the axes). */
  function cross(card, make) {
    const redraw = () => {
      const o = make();
      const f = o.log ? Math.log : v => v;
      const g = o.yLog ? Math.log : v => v;
      const mean = list => list.reduce((a, b) => a + b, 0) / list.length;
      const xs = o.points.map(p => f(p.x));
      const ys = o.points.map(p => g(p.y));
      const [mx, my] = [mean(xs), mean(ys)];
      const corr = xs.reduce((sum, v, i) => sum + (v - mx) * (ys[i] - my), 0)
        / Math.sqrt(xs.reduce((sum, v) => sum + (v - mx) ** 2, 0) * ys.reduce((sum, v) => sum + (v - my) ** 2, 0));
      part(card, 'chart-subtitle').textContent = `${o.subtitle}; ${o.points.length} countries, correlation ${formatNumber(corr, 2)}, Penn World Table ${state.version}`;
      draw(card, frame => scatter(frame, {
        points: o.points, labels: o.labels || MARKED, label: o.subtitle, readout: part(card, 'chart-readout'), diagonal: o.diagonal, read: o.read,
        xAxis: { title: o.xTitle, log: o.log, format: o.format }, yAxis: { title: o.yTitle, log: o.yLog, format: o.yFormat, zero: o.yZero },
      }));
    };
    redraw();
    return redraw;
  }

  function accountingChart(card, column, yTitle, diagonal, subtitle) {
    return cross(card, () => ({
      points: Object.entries(accounting()).map(([code, v]) => ({ code, x: v[2], y: v[column] })), xTitle: 'Observed Output per Person (US = 1)', yTitle: `${yTitle} (US = 1)`,
      subtitle: `${subtitle}, ${accountingYear}, ratio scales`, log: 2, yLog: 2, format: fraction, yFormat: fraction, diagonal,
      labels: [...state.data.lecture, 'FRA', 'NOR', 'LUX', 'QAT', 'ETH', 'NGA', 'KOR'],
      read: p => `observed output: ${formatNumber(p.x, 3)} · ${yTitle.toLowerCase().replace('tfp', 'TFP')}: ${formatNumber(p.y, 3)}`,
    }));
  }

  function convergence(card, keep, sample) {
    return cross(card, () => ({
      points: Object.entries(pwt().convergence).filter(([code]) => keep(code)).map(([code, [x, y]]) => ({ code, x, y })),
      xTitle: `GDP per Capita in 1960, ${usd(pwt().base)}`, yTitle: 'Growth, Percent a Year', log: 10, format: v => formatNumber(v, 0),
      subtitle: `Average growth of GDP per capita, 1960 to ${pwt().last}, against GDP per capita in 1960 (ratio scale); ${sample}`,
      labels: [...MARKED, 'IRL', 'CHE', 'TUR', 'ESP', 'LUX', 'NZL', 'VEN'],
      read: p => `GDP per capita in 1960: ${formatNumber(p.x, 0)} · growth: ${formatNumber(p.y, 1)}% a year`,
    }));
  }

  function averages(card, column, yTitle, what) {
    return cross(card, () => ({
      points: Object.entries(pwt().investment).map(([code, v]) => ({ code, x: v[0], y: v[column] })),
      xTitle: `GDP per Capita in ${pwt().last}, ${usd(pwt().base)}`, yTitle, log: 10, format: v => formatNumber(v, 0), yZero: true,
      subtitle: `${what}, 1980 to ${pwt().last}, against GDP per capita in ${pwt().last} (ratio scale)`,
      read: p => `GDP per capita: ${formatNumber(p.x, 0)} · ${what.toLowerCase()}: ${formatNumber(p.y, 1)}%`,
    }));
  }

  /* ---------- table of the development accounting ---------- */
  let everyCountry = 'lecture';
  function accountingTable() {
    const box = body.querySelector('[data-table="accounting"]');
    if (!box) return;
    const rows = Object.entries(accounting()).filter(([code]) => everyCountry === 'all' || state.data.lecture.includes(code)).sort((a, b) => b[1][2] - a[1][2]);
    box.textContent = '';
    const wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    const table = document.createElement('table');
    table.className = 'data-table shares-table bc-table';
    const caption = table.createCaption();
    caption.className = 'visually-hidden';
    caption.textContent = `Development accounting, ${accountingYear}, relative to the United States`;
    const head = table.createTHead().insertRow();
    ['Country', 'Capital per person', 'Predicted output', 'Observed output', 'Implied TFP'].forEach(title => {
      const th = document.createElement('th');
      th.scope = 'col';
      th.textContent = title;
      head.append(th);
    });
    const content = table.createTBody();
    rows.forEach(([code, values]) => {
      const row = content.insertRow();
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = name(code);
      row.append(th);
      values.forEach(value => { row.insertCell().textContent = formatNumber(value, 3); });
    });
    wrap.append(table);
    box.append(wrap);
  }

  /* ---------- picture for slides ---------- */
  /* The panels of a pair as one drawing, each under its title. */
  function sideBySide(card, sources) {
    const titles = [...card.querySelectorAll('.panel-title')].map(p => p.textContent);
    const sizes = sources.map(s => s.viewBox.baseVal);
    const [gap, top] = [24, 26];
    const width = sizes.reduce((sum, b) => sum + b.width, 0) + gap * (sizes.length - 1);
    const all = svg('svg', { viewBox: `0 0 ${width} ${top + Math.max(...sizes.map(b => b.height))}` });
    let at = 0;
    sources.forEach((s, i) => {
      const g = svg('g', { transform: `translate(${at} ${top})` }, all);
      svg('text', { x: sizes[i].width / 2, y: -8, 'text-anchor': 'middle', 'font-size': 15, fill: '#3a3a3c' }, g).textContent = titles[i];
      [...s.childNodes].forEach(node => g.append(node.cloneNode(true)));
      at += sizes[i].width + gap;
    });
    return all;
  }

  let fontRule = null;
  async function picture(card) {
    const sources = [...part(card, 'chart-frame').querySelectorAll('svg')];
    if (!sources.length) return;
    const source = sources.length > 1 ? sideBySide(card, sources) : sources[0];
    if (fontRule === null) {
      try {
        const bytes = new Uint8Array(await (await fetch(siteUrl(base, '/assets/fonts/chart-serif-latin-greek.woff2'))).arrayBuffer());
        fontRule = `@font-face{font-family:"ChartPicture";src:url(data:font/woff2;base64,${btoa(bytes.reduce((s, b) => s + String.fromCharCode(b), ''))}) format("woff2")}`;
      } catch { fontRule = ''; }
    }
    const [w, h] = [source.viewBox.baseVal.width, source.viewBox.baseVal.height];
    const items = [...part(card, 'chart-legend').children].filter(() => !part(card, 'chart-legend').hidden);
    /* Legend under the chart, in as many rows as needed. */
    const rows = [[]];
    let used = 0;
    items.forEach(li => {
      const length = 52 + li.textContent.length * 7.4;
      if (used + length > w && rows.at(-1).length) { rows.push([]); used = 0; }
      rows.at(-1).push([li, length]);
      used += length;
    });
    const height = h + (items.length ? rows.length * 20 + 8 : 0);
    const copy = source.cloneNode(true);
    copy.setAttribute('viewBox', `0 0 ${w} ${height}`);
    copy.setAttribute('width', w * 3);
    copy.setAttribute('height', height * 3);
    copy.setAttribute('style', 'font-family:ChartPicture,"CMU Serif","Latin Modern Roman",serif');
    copy.querySelectorAll('.chart-marker').forEach(marker => marker.remove());
    const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    style.textContent = fontRule;
    copy.prepend(style);
    if (items.length) rows.forEach((row, r) => {
      let at = (w - row.reduce((sum, [, length]) => sum + length, 0)) / 2;
      row.forEach(([li, length]) => {
        const mark = li.querySelector('svg').firstElementChild.cloneNode();
        const g = svg('g', { transform: `translate(${at} ${h + 4 + r * 20})` }, copy);
        g.append(mark);
        svg('text', { x: 34, y: 9, 'font-size': 14, fill: '#3a3a3c' }, g).textContent = li.textContent;
        at += length;
      });
    });
    const image = new Image();
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = w * 3;
    canvas.height = height * 3;
    const context = canvas.getContext('2d');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0);
    const link = document.createElement('a');
    link.download = `${card.dataset.chart}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  /* ---------- start ---------- */
  async function start() {
    const status = part(body, 'page-status');
    try {
      const response = await fetch(body.dataset.dataUrl, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      state.data = await response.json();
      const updates = [];
      body.querySelectorAll('[data-chart]').forEach(card => {
        const update = CHARTS[card.dataset.chart](card);
        if (typeof update === 'function') updates.push(update);
        const button = part(card, 'save-picture');
        button.hidden = false;
        button.addEventListener('click', () => picture(card));
      });
      const refresh = () => { updates.forEach(update => update()); accountingTable(); };
      const version = body.querySelector('[data-control="version"]');
      if (version) A.segmented(version, value => {
        state.version = value;
        if (yearSelect) fillYears();
        refresh();
      });
      const yearSelect = body.querySelector('[data-role="accounting-year"]');
      const fillYears = () => {
        yearSelect.textContent = '';
        accountingYears().forEach(year => yearSelect.add(new Option(year, year)));
        if (!accountingYears().includes(accountingYear)) accountingYear = accountingYears().at(-1);
        yearSelect.value = accountingYear;
      };
      if (yearSelect) {
        fillYears();
        yearSelect.addEventListener('change', () => { accountingYear = yearSelect.value; refresh(); });
        A.segmented(body.querySelector('[data-control="countries"]'), value => { everyCountry = value; accountingTable(); });
        accountingTable();
      }
      body.querySelectorAll('[data-download]').forEach(link => { link.href = siteUrl(base, state.data.downloads[link.dataset.download]); });
      const downloads = part(body, 'downloads');
      if (downloads) downloads.hidden = false;
      const note = part(body, 'update-note');
      if (note) {
        note.textContent = `Data updated on ${new Date(state.data.generated_at_utc).toLocaleDateString('en-GB')}`;
        note.hidden = false;
      }
      status.remove();
    } catch (error) {
      console.error(error);
      status.textContent = 'The data could not be loaded. Please try again later.';
      status.classList.add('render-error');
      body.querySelectorAll('[data-role="chart-status"]').forEach(item => item.remove());
    }
    document.body.classList.remove('is-loading');
  }
  start();
})();
