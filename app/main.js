// 路由与交互：hash 路由、搜索过滤、年份切换、图表与数据表联动。
//
//   #/               概览
//   #/gdp           国内生产总值
//   #/cpi           居民消费价格
//   #/population    年末人口
//   #/employment    城镇调查失业率
//
// window.__shotReady 在一页渲染完后为 true，截图脚本据此判断可以拍摄。

import { INDICATORS, formatValue, indicatorById } from './data.js';
import { barChart, lineChart } from './charts.js';
import { detail, missing, overview } from './views.js';

const app = document.getElementById('app');

// 当前详情页选中的年份：每个指标默认最新一年。
const selectedYears = {};
for (const indicator of INDICATORS) selectedYears[indicator.id] = indicator.latestYear;

function mountChart(slot) {
  const indicator = indicatorById(slot.dataset.chart === 'gdp-bar' ? 'gdp' : slot.dataset.chart);
  if (!indicator) return;
  const selectedYear = Number(slot.dataset.selected || indicator.latestYear);
  const format = (v) => formatValue(indicator, v);
  const svg =
    slot.dataset.chart === 'gdp-bar'
      ? barChart(indicator.series, format, selectedYear)
      : lineChart(indicator.series, format, selectedYear);
  slot.replaceChildren(svg);
}

function readoutFor(indicator, year) {
  const point = indicator.series.find((p) => p.year === year);
  if (!point) return '';
  const growth = point.growth === null ? '' : `，同比 ${(point.growth > 0 ? '+' : '') + point.growth.toFixed(1)}%`;
  return `${point.year} 年：${formatValue(indicator, point.value)}${indicator.unit === '%' ? '' : ' ' + indicator.unit}${growth}`;
}

function selectYear(indicator, year) {
  selectedYears[indicator.id] = year;
  const slot = document.querySelector(`.chart-slot[data-chart="${indicator.id}"]`);
  if (slot) {
    slot.dataset.selected = String(year);
    mountChart(slot);
  }
  document.querySelectorAll('.year-btn').forEach((b) => {
    const active = Number(b.dataset.year) === year;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.data-table tbody tr').forEach((row) => {
    row.classList.toggle('selected', Number(row.dataset.year) === year);
  });
  const readout = document.getElementById('readout');
  if (readout) readout.textContent = readoutFor(indicator, year);
}

function wireDetail(indicator) {
  document.querySelectorAll('.year-btn').forEach((button) => {
    button.addEventListener('click', () => selectYear(indicator, Number(button.dataset.year)));
  });
  // 图表点是每次选年份后重新生成的，所以把点击委托给图表容器本身，
  // 重挂载后依然有效；键盘操作同样走委托。
  document.querySelectorAll('.chart-slot').forEach((slot) => {
    slot.addEventListener('click', (event) => {
      const point = event.target.closest('[data-year]');
      if (point) selectYear(indicator, Number(point.dataset.year));
    });
    slot.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const point = event.target.closest('[data-year]');
      if (point) {
        event.preventDefault();
        selectYear(indicator, Number(point.dataset.year));
      }
    });
  });
  document.querySelectorAll('.data-table tbody tr').forEach((row) => {
    const pick = () => selectYear(indicator, Number(row.dataset.year));
    row.addEventListener('click', pick);
    row.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        pick();
      }
    });
  });
}

function wireOverview() {
  const search = document.getElementById('search');
  const cards = [...document.querySelectorAll('#cards .card')];
  const count = document.getElementById('search-count');
  const empty = document.getElementById('no-result');
  // 概览图柱子可点：点哪年就跳到 GDP 详情页的那一年。
  document.querySelectorAll('.chart-slot').forEach((slot) => {
    slot.addEventListener('click', (event) => {
      const bar = event.target.closest('[data-year]');
      if (!bar) return;
      selectedYears.gdp = Number(bar.dataset.year);
      location.hash = '#/gdp';
    });
  });
  if (!search) return;
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    for (const card of cards) {
      const hit = !q || card.dataset.name.includes(q);
      card.hidden = !hit;
      if (hit) shown += 1;
    }
    empty.hidden = shown > 0;
    count.textContent = q ? `找到 ${shown} 个指标` : '';
  };
  search.addEventListener('input', apply);
  apply();
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const match = hash.match(/^#\/([a-z]+)\/?$/);
  let indicator = null;
  if (match) indicator = indicatorById(match[1]);
  if (hash === '#/' || hash === '' || hash === '#') {
    document.title = '数读中国 · China in Numbers';
    app.innerHTML = overview();
    document.querySelectorAll('.chart-slot').forEach(mountChart);
    wireOverview();
  } else if (indicator) {
    document.title = `${indicator.name} | 数读中国`;
    app.innerHTML = detail(indicator, selectedYears[indicator.id]);
    document.querySelectorAll('.chart-slot').forEach(mountChart);
    wireDetail(indicator);
  } else {
    document.title = '没有这个页面 | 数读中国';
    app.innerHTML = missing(hash);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
