# @erp/report-ui

ERP Agent 分析报告专用 UI 库。扁平极简 SVG 图表，API 见技能包 `sdk/` 目录。

## 安装

在 monorepo 中通过 workspace 引用，或：

```bash
pnpm add @erp/report-ui --filter your-app
```

## 使用

```tsx
import { ReportThemeProvider, Stack, H1, LineChart, Card, CardBody } from "@erp/report-ui";

export function ReportPage() {
  return (
    <ReportThemeProvider mode="light">
      <MyAgentReport />
    </ReportThemeProvider>
  );
}
```

## 已实现组件

- 布局：`Stack` `Row` `Grid` `Divider`
- 排版：`H1` `H2` `H3` `Text`
- 容器：`Card` `CardHeader` `CardBody` `Stat` `Table` `Button` `Pill`
- 图表：`LineChart` `BarChart` `PieChart`（纯 SVG）
- Recipes：`PopulationPyramid` `ScatterPlot` `DividendTimeline`
- Hooks：`useReportTheme` `useReportState`

## Agent 规范

见技能包根目录 `SKILL.md`。
