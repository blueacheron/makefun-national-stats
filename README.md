[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/blueacheron/makefun-national-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/blueacheron/makefun-national-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# 数读中国 · China in Numbers

国家统计数据浏览站：国内生产总值（GDP）、居民消费价格（CPI）、年末人口与城镇调查失业率，四个指标的五年公开数据，全部来自国家统计局的发布。

纯静态站，无构建步骤，零网络请求：打开 `app/index.html` 即可用。

## 看什么

- **概览页**：2024 年 GDP 1,349,084 亿元（+5.0%）、CPI +0.2%、年末人口 140,828 万人、城镇调查失业率均值 5.1%，加五年 GDP 柱状图与搜索框。
- **四个指标详情页**（hash 路由）：GDP、物价 CPI、人口、就业。每个指标有最新数、五年走势图（手写 SVG）、同比变化、关键分项、来源与年份、一句话解读。
- **真的能用的控件**：指标切换、年份切换、搜索框、数据表与图表联动（点图表上的点或表里的一行，另一边跟着高亮）。
- **手机排版**：单列卡片、表格精简列，390px 宽正常使用。

## 数据来源

- 国家统计局《2024 年国民经济和社会发展统计公报》（2025-02-28）
- 国家统计局《前三季度经济运行稳中有进 高质量发展取得积极成效》（2025-10-20）
- 国家统计局 2020、2021 年国民经济运行情况年度发布

2021–2023 年 GDP 为第五次全国经济普查修订后数据。数字以国家统计局发布为准；本站不复制国家统计局官网的品牌、文字或图片。

## 本地运行

```sh
node serve.ts        # http://localhost:8080
```

## 提交产物

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # 生成 out/dossier.json
```

入口程序 `main.ts`（Node 22，只用标准库）把 `app/` 与 `screenshots/` 复制到输出目录，并用 `vendor/makefun-frontend.ts` 写 `dossier.json`。截图在 `screenshots/`：概览页桌面版、GDP 详情页桌面版、手机版各一张，均为本站代码在浏览器里的真实渲染。
