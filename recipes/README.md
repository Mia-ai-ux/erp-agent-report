# 图表菜谱（Chart Recipes）

视觉标准以 **`@erp/report-ui` 及 `examples/` 范例** 为准。本目录记录复杂图表的规范与用法；**运行时实现**在 `report-ui/src/charts/recipes/` 中。

## 原则

| 场景 | 做法 |
|------|------|
| 折线、条形、饼图、表格、Card | 直接 `import` 自 `@erp/report-ui` |
| 人口金字塔、散点图、红利时间轴等 | `import` recipe 组件，**禁止**每次重画 SVG |
| recipe 未覆盖的新图 | 复制最接近的 recipe 改数据，仍用 `useReportTheme()` 取色 |

## 可用菜谱

| 组件 | import |
|------|--------|
| `PopulationPyramid` | `@erp/report-ui` |
| `ScatterPlot` | `@erp/report-ui` |
| `DividendTimeline` | `@erp/report-ui` |
| `computeDividendWindow` | `@erp/report-ui` |
| `incomeGroupColors` | `@erp/report-ui` |

## 用法示例

```tsx
import {
  PopulationPyramid,
  ScatterPlot,
  DividendTimeline,
  computeDividendWindow,
  incomeGroupColors,
  defaultPyramidCountryColors,
} from "@erp/report-ui";

// 金字塔：每国一色，男 70% / 女 40% 透明度
<PopulationPyramid data={pyramidData} country="中国" color={defaultPyramidCountryColors[0]} />

// 散点图：传入 data + groupColors + groupLabels
<ScatterPlot
  data={points}
  groupColors={incomeGroupColors}
  groupLabels={{ High: "高收入", "Upper-middle": "中高收入", ... }}
  xLabel="城市化率（%）"
  yLabel="总和生育率（孩/妇）"
  referenceLine={{ value: 2.1, label: "更替水平：2.1" }}
/>

// 红利时间轴
<DividendTimeline rows={[
  { label: "中国", window: computeDividendWindow(years, shares) },
  ...
]} />
```

完整报告范例见 `examples/population-structure-full.example.tsx`。

## 同步规则

- `report-ui/src/charts/recipes/` 为**唯一实现**
- 修改视觉后，先改 report-ui recipes，再更新本 README
- `examples/global-population-report.html` 仅作浏览器预览，须与 recipes 保持同步
