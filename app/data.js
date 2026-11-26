// 数据：全部取自国家统计局公开的发布，每处数字都标明来源与年份。
// 核实于 2026-11-26：2024 年公报全文与 2025 年三季度发布均在国家统计局官网核对过；
// 失业率 2020、2021 年均值见国家统计局 2021 年 1 月 18 日与 2022 年 1 月 17 日年度发布。
// 2021–2023 年 GDP 为第五次全国经济普查修订后数据。

export const SOURCES = [
  {
    id: 'bulletin-2024',
    label: '国家统计局《2024 年国民经济和社会发展统计公报》',
    date: '2025-02-28',
  },
  {
    id: 'q3-2025',
    label: '国家统计局《前三季度经济运行稳中有进 高质量发展取得积极成效》',
    date: '2025-10-20',
  },
  {
    id: 'annual-2021',
    label: '国家统计局 2021 年国民经济运行情况年度发布',
    date: '2022-01-17',
  },
  {
    id: 'annual-2020',
    label: '国家统计局 2020 年国民经济运行情况年度发布',
    date: '2021-01-18',
  },
];

export const INDICATORS = [
  {
    id: 'gdp',
    name: '国内生产总值',
    en: 'Gross Domestic Product',
    unit: '亿元',
    latestYear: 2024,
    latest: 1349084,
    latestLabel: '1,349,084 亿元',
    change: '+5.0%',
    changeLabel: '比上年增长 5.0%',
    intro: '五年里经济总量从 101.4 万亿元爬到 134.9 万亿元，年均实际增长约 5.9%。',
    // 2021–2023 年为经普修订后数据。
    series: [
      { year: 2020, value: 1013567, growth: 2.2 },
      { year: 2021, value: 1149237, growth: 8.6 },
      { year: 2022, value: 1204724, growth: 3.0 },
      { year: 2023, value: 1294272, growth: 5.2 },
      { year: 2024, value: 1349084, growth: 5.0 },
    ],
    breakdown: [
      { label: '第一产业', value: '91,414 亿元', note: '增长 3.5%，占 GDP 6.8%' },
      { label: '第二产业', value: '492,087 亿元', note: '增长 5.3%，占 GDP 36.5%' },
      { label: '第三产业', value: '765,583 亿元', note: '增长 5.0%，占 GDP 56.7%' },
      { label: '人均 GDP', value: '95,749 元', note: '比上年增长 5.1%' },
    ],
    update: '2025 年前三季度 GDP 1,015,036 亿元，同比增长 5.2%（一季度 5.4%、二季度 5.2%、三季度 4.8%）。',
    sourceId: 'bulletin-2024',
    updateSourceId: 'q3-2025',
  },
  {
    id: 'cpi',
    name: '居民消费价格',
    en: 'Consumer Price Index',
    unit: '%',
    latestYear: 2024,
    latest: 0.2,
    latestLabel: '+0.2%',
    change: '+0.2%',
    changeLabel: '比上年上涨 0.2%',
    intro: '物价五年温和运行：2022 年涨 2.0% 是高点，2023、2024 年连续两年只涨 0.2%。',
    series: [
      { year: 2020, value: 2.5, growth: null },
      { year: 2021, value: 0.9, growth: null },
      { year: 2022, value: 2.0, growth: null },
      { year: 2023, value: 0.2, growth: null },
      { year: 2024, value: 0.2, growth: null },
    ],
    breakdown: [
      { label: '食品烟酒', value: '−0.8%', note: '2025 年前三季度价格同比' },
      { label: '衣着', value: '+1.5%', note: '2025 年前三季度价格同比' },
      { label: '交通通信', value: '−2.8%', note: '2025 年前三季度价格同比' },
      { label: '核心 CPI', value: '+0.6%', note: '2025 年前三季度扣除食品和能源后上涨 0.6%，涨幅比上半年扩大 0.2 个百分点' },
      { label: '工业生产者出厂价格', value: '−2.2%', note: '2024 年 PPI 比上年下降 2.2%' },
    ],
    update: '2025 年前三季度 CPI 同比下降 0.1%，其中 9 月份核心 CPI 同比上涨 1.0%。',
    sourceId: 'bulletin-2024',
    updateSourceId: 'q3-2025',
  },
  {
    id: 'population',
    name: '年末人口',
    en: 'Year-end Population',
    unit: '万人',
    latestYear: 2024,
    latest: 140828,
    latestLabel: '140,828 万人',
    change: '−139 万人',
    changeLabel: '比上年末减少 139 万人',
    intro: '人口在 2021 年见顶后连续三年减少，2024 年出生 954 万人、死亡 1,093 万人。',
    series: [
      { year: 2020, value: 141178, growth: null },
      { year: 2021, value: 141260, growth: null },
      { year: 2022, value: 141175, growth: null },
      { year: 2023, value: 140967, growth: null },
      { year: 2024, value: 140828, growth: null },
    ],
    breakdown: [
      { label: '城镇常住人口', value: '94,350 万人', note: '常住人口城镇化率 67.00%，比上年末提高 0.84 个百分点' },
      { label: '全年出生人口', value: '954 万人', note: '出生率 6.77‰' },
      { label: '全年死亡人口', value: '1,093 万人', note: '死亡率 7.76‰' },
      { label: '人口自然增长率', value: '−0.99‰', note: '出生减死亡，2024 年自然减少 139 万人' },
    ],
    update: '2024 年末全国人口 140,828 万人，城镇化率 67.00%。',
    sourceId: 'bulletin-2024',
    updateSourceId: 'bulletin-2024',
  },
  {
    id: 'employment',
    name: '城镇调查失业率',
    en: 'Urban Surveyed Unemployment Rate',
    unit: '%',
    latestYear: 2024,
    latest: 5.1,
    latestLabel: '5.1%',
    change: '−0.1 个百分点',
    changeLabel: '比上年平均值下降 0.1 个百分点',
    intro: '失业率均值从 2022 年的 5.6% 回落到 2024 年的 5.1%，城镇新增就业连续四年超 1,200 万人。',
    series: [
      { year: 2020, value: 5.6, growth: null },
      { year: 2021, value: 5.1, growth: null },
      { year: 2022, value: 5.6, growth: null },
      { year: 2023, value: 5.2, growth: null },
      { year: 2024, value: 5.1, growth: null },
    ],
    breakdown: [
      { label: '城镇新增就业', value: '1,256 万人', note: '2024 年，比上年多增 12 万人' },
      { label: '年末城镇调查失业率', value: '5.1%', note: '2024 年 12 月末' },
      { label: '全国就业人员', value: '73,439 万人', note: '其中城镇就业人员 47,345 万人，占 64.5%' },
      { label: '农民工总量', value: '29,973 万人', note: '2024 年，比上年增长 0.6%' },
    ],
    update: '2025 年前三季度城镇调查失业率平均值 5.2%，9 月份为 5.2%。',
    sourceId: 'bulletin-2024',
    updateSourceId: 'q3-2025',
  },
];

export function sourceById(id) {
  return SOURCES.find((s) => s.id === id);
}

export function indicatorById(id) {
  return INDICATORS.find((i) => i.id === id);
}

export function formatValue(indicator, value) {
  if (indicator.id === 'gdp' || indicator.id === 'population') {
    return value.toLocaleString('en-US');
  }
  return (value > 0 ? '+' : '') + value.toFixed(1) + '%';
}
