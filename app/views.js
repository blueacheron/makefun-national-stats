// 页面模板：概览页与四个指标详情页。所有数值都从 data.js 来，模板只负责排版。

import { INDICATORS, SOURCES, formatValue, sourceById } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function sourceLine(indicator) {
  const main = sourceById(indicator.sourceId);
  const upd = sourceById(indicator.updateSourceId);
  const extra = upd && upd.id !== main.id ? `；最新动态：${escape(upd.label)}（${escape(upd.date)}）` : '';
  return `<p class="source">来源：${escape(main.label)}（${escape(main.date)}）${extra}。数字以国家统计局发布为准。</p>`;
}

function indicatorCard(indicator) {
  return `<article class="card" data-name="${escape(indicator.name)} ${escape(indicator.en.toLowerCase())}">
  <h3><a href="#/${indicator.id}">${escape(indicator.name)}</a></h3>
  <p class="en">${escape(indicator.en)}</p>
  <p class="big">${escape(indicator.latestLabel)}</p>
  <p class="change">${escape(indicator.changeLabel)} · ${indicator.latestYear} 年</p>
  <p class="card-intro">${escape(indicator.intro)}</p>
  <p><a class="more" href="#/${indicator.id}">看五年走势 →</a></p>
</article>`;
}

export function overview() {
  const gdp = INDICATORS.find((i) => i.id === 'gdp');
  const cards = INDICATORS.map(indicatorCard).join('');
  return `<section class="hero">
  <p class="kicker">中国 · 国家统计数据</p>
  <h1>数读中国 <span class="hero-en">China in Numbers</span></h1>
  <p class="lede">四个关键指标，五年公开数据：经济总量、物价、人口与就业，全部来自国家统计局的发布，点开任何一个数字都能看到它的五年走势和出处。</p>
  <div class="search-row">
    <label for="search">搜指标</label>
    <input id="search" type="search" placeholder="输入 GDP、CPI、人口、就业……" autocomplete="off">
    <p class="search-hint" id="search-count"></p>
  </div>
</section>
<section aria-label="五年经济总量">
  <h2>五年经济总量 <span class="sub">GDP · 亿元</span></h2>
  <div class="chart-slot" data-chart="gdp-bar"></div>
  <p class="caption">2024 年 GDP 1,349,084 亿元，比上年增长 5.0%。2021–2023 年为第五次全国经济普查修订后数据。来源：国家统计局 2024 年统计公报。点柱子可看那一年的数字。</p>
</section>
<section aria-label="最新关键数字">
  <h2>最新关键数字</h2>
  <div class="cards" id="cards">${cards}</div>
  <p class="empty" id="no-result" hidden>没有找到匹配的指标，换个词试试。</p>
</section>
<section aria-label="最新动态">
  <h2>最新动态</h2>
  <ul class="updates">
    <li><strong>2025 年前三季度 GDP</strong> 1,015,036 亿元，同比增长 5.2%（国家统计局，2025-10-20）。</li>
    <li><strong>2025 年前三季度 CPI</strong> 同比下降 0.1%，核心 CPI 上涨 0.6%（国家统计局，2025-10-20）。</li>
    <li><strong>2025 年前三季度城镇调查失业率</strong> 平均值 5.2%（国家统计局，2025-10-20）。</li>
  </ul>
</section>
<section aria-label="数据来源">
  <h2>数据来源</h2>
  <ul class="sources">
    ${SOURCES.map((s) => `<li>${escape(s.label)}（${escape(s.date)}）</li>`).join('')}
  </ul>
  <p class="note">本站为数据浏览页，不复制国家统计局官网的品牌、文字或图片；全部数字均可在上述发布中查到原文。</p>
</section>`;
}

function yearButtons(indicator, selectedYear) {
  return indicator.series
    .map(
      (p) =>
        `<button type="button" class="year-btn${p.year === selectedYear ? ' active' : ''}" data-year="${p.year}" aria-pressed="${p.year === selectedYear}">${p.year}</button>`,
    )
    .join('');
}

function dataTable(indicator, selectedYear) {
  const rows = indicator.series
    .map((p) => {
      const growth = p.growth === null ? '—' : (p.growth > 0 ? '+' : '') + p.growth.toFixed(1) + '%';
      return `<tr data-year="${p.year}" class="${p.year === selectedYear ? 'selected' : ''}" tabindex="0">
      <td>${p.year} 年</td>
      <td>${formatValue(indicator, p.value)}${indicator.unit === '%' ? '' : ' ' + escape(indicator.unit)}</td>
      <td>${growth}</td>
    </tr>`;
    })
    .join('');
  const growthHead = indicator.series.some((p) => p.growth !== null) ? '<th>同比增速</th>' : '<th>同比变化</th>';
  return `<table class="data-table">
  <thead><tr><th>年份</th><th>数值</th>${growthHead}</tr></thead>
  <tbody>${rows}</tbody>
</table>`;
}

export function detail(indicator, selectedYear) {
  const selected = indicator.series.find((p) => p.year === selectedYear) || indicator.series.at(-1);
  const selYear = selected.year;
  const tabs = INDICATORS.map(
    (i) =>
      `<a class="tab${i.id === indicator.id ? ' active' : ''}" href="#/${i.id}" aria-current="${i.id === indicator.id ? 'page' : 'false'}">${escape(i.name)}</a>`,
  ).join('');
  const breakdown = indicator.breakdown
    .map((b) => `<li><strong>${escape(b.label)}</strong><span>${escape(b.value)}</span><p>${escape(b.note)}</p></li>`)
    .join('');
  return `<nav class="tabs" aria-label="切换指标">${tabs}</nav>
<section class="detail-head">
  <p class="kicker">${escape(indicator.en)}</p>
  <h1>${escape(indicator.name)}</h1>
  <p class="lede">${escape(indicator.intro)}</p>
  <div class="stat-row">
    <div class="stat"><span class="stat-label">最新（${indicator.latestYear} 年）</span><span class="stat-value">${escape(indicator.latestLabel)}</span></div>
    <div class="stat"><span class="stat-label">同比</span><span class="stat-value">${escape(indicator.changeLabel)}</span></div>
  </div>
</section>
<section aria-label="五年走势">
  <h2 class="tight">五年走势 <span class="sub">${indicator.latestYear - 4}–${indicator.latestYear} 年</span></h2>
  <div class="year-switch" role="group" aria-label="选择年份">${yearButtons(indicator, selYear)}</div>
  <div class="chart-slot" data-chart="${indicator.id}" data-selected="${selYear}"></div>
  <p class="readout" id="readout" aria-live="polite">${selYear} 年：${formatValue(indicator, selected.value)}${indicator.unit === '%' ? '' : ' ' + escape(indicator.unit)}${selected.growth === null ? '' : '，同比 ' + (selected.growth > 0 ? '+' : '') + selected.growth.toFixed(1) + '%'}</p>
  <p class="caption">点图表上的点或下表的一行，查看那一年的数字；年份按钮也可以切换。</p>
</section>
<section aria-label="数据表">
  <h2>数据表</h2>
  ${dataTable(indicator, selYear)}
  <p class="caption">点击一行，高亮图表上对应的点。2021–2023 年 GDP 为第五次全国经济普查修订后数据。</p>
</section>
<section aria-label="关键分项">
  <h2>关键分项</h2>
  <ul class="breakdown">${breakdown}</ul>
</section>
<section aria-label="最新动态">
  <h2>最新动态</h2>
  <p>${escape(indicator.update)}</p>
  ${sourceLine(indicator)}
</section>`;
}

export function missing(path) {
  return `<h1>没有这个页面</h1>
<p>地址 ${escape(path)} 没有对应的指标。<a href="#/">回概览页</a>，或从上面四个指标里选一个。</p>`;
}
