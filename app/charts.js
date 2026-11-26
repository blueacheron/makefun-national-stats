// 手写 SVG 图表：折线图与柱状图，不用任何图表库。
// 每个数据点都是可点击的 <circle>/<rect>，带 data-year，点击后与数据表联动。

const NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs, text) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== undefined) node.textContent = text;
  return node;
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const tick = nice * mag;
  const start = Math.floor(min / tick) * tick;
  const out = [];
  for (let v = start; v <= max + tick * 0.5; v += tick) out.push(v);
  return out;
}

function frame(width, height) {
  const svg = el('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': '数据图表',
    class: 'chart-svg',
  });
  return svg;
}

// 折线图：series 是 [{year, value}]，format 是数值格式化函数。
export function lineChart(series, format, selectedYear) {
  const W = 640;
  const H = 300;
  const pad = { l: 64, r: 16, t: 18, b: 34 };
  const values = series.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const span = max - min || 1;
  min -= span * 0.15;
  max += span * 0.15;
  const x = (i) => pad.l + (i * (W - pad.l - pad.r)) / (series.length - 1);
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);
  const svg = frame(W, H);

  for (const t of niceTicks(min, max, 4)) {
    const yy = y(t);
    svg.appendChild(el('line', { x1: pad.l, y1: yy, x2: W - pad.r, y2: yy, class: 'grid' }));
    svg.appendChild(el('text', { x: pad.l - 8, y: yy + 4, class: 'axis', 'text-anchor': 'end' }, format(t)));
  }
  const points = series.map((p, i) => `${x(i)},${y(p.value)}`).join(' ');
  svg.appendChild(el('polyline', { points, class: 'line', fill: 'none' }));
  series.forEach((p, i) => {
    const cx = x(i);
    const cy = y(p.value);
    const dot = el('circle', {
      cx, cy, r: p.year === selectedYear ? 7 : 5,
      class: p.year === selectedYear ? 'dot selected' : 'dot',
      'data-year': p.year,
      tabindex: '0',
      role: 'button',
      'aria-label': `${p.year} 年 ${format(p.value)}`,
    });
    dot.appendChild(el('title', {}, `${p.year} 年：${format(p.value)}`));
    svg.appendChild(dot);
    svg.appendChild(el('text', { x: cx, y: H - 10, class: 'axis', 'text-anchor': 'middle' }, String(p.year)));
    if (p.year === selectedYear) {
      // 选中点的数值标签：首尾两点居中会超出画布，左右各留半个标签宽。
      const labelX = Math.max(52, Math.min(W - 52, cx));
      svg.appendChild(el('text', { x: labelX, y: cy - 14, class: 'point-label', 'text-anchor': 'middle' }, format(p.value)));
    }
  });
  return svg;
}

// 柱状图：series 是 [{year, value}]，format 是数值格式化函数。
export function barChart(series, format, selectedYear) {
  const W = 640;
  const H = 300;
  const pad = { l: 64, r: 16, t: 26, b: 34 };
  const values = series.map((p) => p.value);
  const max = Math.max(...values) * 1.08;
  const min = Math.min(0, Math.min(...values));
  const slot = (W - pad.l - pad.r) / series.length;
  const barW = Math.min(64, slot * 0.6);
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);
  const svg = frame(W, H);

  for (const t of niceTicks(min, max, 4)) {
    const yy = y(t);
    svg.appendChild(el('line', { x1: pad.l, y1: yy, x2: W - pad.r, y2: yy, class: 'grid' }));
    svg.appendChild(el('text', { x: pad.l - 8, y: yy + 4, class: 'axis', 'text-anchor': 'end' }, format(t)));
  }
  series.forEach((p, i) => {
    const cx = pad.l + slot * i + slot / 2;
    const top = y(Math.max(p.value, 0));
    const bottom = y(Math.min(p.value, 0));
    const rect = el('rect', {
      x: cx - barW / 2,
      y: top,
      width: barW,
      height: Math.max(1, bottom - top),
      class: p.year === selectedYear ? 'bar selected' : 'bar',
      'data-year': p.year,
      tabindex: '0',
      role: 'button',
      'aria-label': `${p.year} 年 ${format(p.value)}`,
    });
    rect.appendChild(el('title', {}, `${p.year} 年：${format(p.value)}`));
    svg.appendChild(rect);
    svg.appendChild(el('text', { x: cx, y: H - 10, class: 'axis', 'text-anchor': 'middle' }, String(p.year)));
    svg.appendChild(el('text', { x: cx, y: top - 6, class: 'point-label', 'text-anchor': 'middle' }, format(p.value)));
  });
  return svg;
}
