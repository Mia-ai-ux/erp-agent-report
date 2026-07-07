---
name: erp-agent-report
description: >-
  使用 @erp/report-ui 组件生成标准化分析报告。
  当 Agent 需要生成独立的数据分析、仪表盘、指标拆解或多图表报告时使用此 Skill。
  在创建或编辑报告页面前必须先读取本文件。
  禁止在生成的报告中直接使用 DreoV 图表组件、AntV、ECharts 或 Semi Table/Chart。
---

# ERP Agent Report

在宿主应用内生成标准化分析报告。运行时由 `@erp/report-ui` 渲染。

本技能包 **通用**：运营、库存、财务等任意 Agent 均可挂载；业务差异由各 Agent 自行配置，不修改本仓库。

## 1. 何时生成报告

**应生成报告：**
- 用户要求数据分析、可视化、趋势对比、多指标报告
- 查询结果适合用图表 + 表格 + 洞察章节呈现
- 跨系统数据汇总（销售、库存、人口、财务等）

**不应生成报告：**
- 单句问答、代码修复、配置修改
- 用户明确要求使用其他 BI 工具
- 数据尚未获取且无法通过宿主 data service 补齐

## 2. 文件规则

| 规则 | 说明 |
|------|------|
| 输出路径 | 宿主约定的 `src/reports/generated/<kebab-name>.report.tsx` |
| 组件来源 | **仅** `import { ... } from "@erp/report-ui"` |
| 禁止 | DreoV 图表、`@antv/g2`、ECharts、手写全局 CSS 文件 |
| 导出 | `export default function XxxReport()` |
| 数据 | 通过 props 或 `useReportData()` hook 获取；**允许**调用宿主内部 data service |

详细运行时约束见 [RUNTIME.md](./RUNTIME.md)。章节结构见 [REPORT-SCHEMA.md](./REPORT-SCHEMA.md)。

## 3. 报告页面结构（固定骨架）

```tsx
import { Stack, H1, H2, Text, Card, CardHeader, CardBody, Divider, Stat, LineChart } from "@erp/report-ui";

export default function MyReport() {
  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 900 }}>
      <div>
        <H1>报告标题</H1>
        <Text tone="secondary">数据来源 · 时间范围 · 生成说明</Text>
      </div>

      <Card>
        <CardHeader>数据来源与方法论</CardHeader>
        <CardBody>{/* Stat 指标卡 + 说明文字 */}</CardBody>
      </Card>

      <Divider />

      <div>
        <H2>1. 第一个分析章节</H2>
        <Text tone="secondary" size="small">章节说明</Text>
        <Card><CardBody>{/* 图表 */}</CardBody></Card>
      </div>

      {/* 更多章节… */}

      <Text tone="quaternary" size="small" style={{ textAlign: "center" }}>
        数据来源脚注
      </Text>
    </Stack>
  );
}
```

## 4. 图表标注（必须）

每个图表/表格必须自描述：
- **具体标题**（非「指标」「图表」）
- **轴标签与单位**
- **多系列图例**
- **数据来源与时间范围** caption

无数据则 **整段省略**，禁止 placeholder / "No data" / TODO。

## 5. 视觉规范

### 层级
- 页面级：`H1` 一次；章节：`H2`；子节：`H3`
- 主内容用 Card 或开放区块 **混排**，避免清一色 Card 墙
- 主指标用 `Stat` + accent；辅助说明用 `Text tone="secondary"`

### 颜色
- 使用 `useReportTheme()` Token，**禁止硬编码 hex**（自定义 SVG 除外且须用 `theme.category` 或 `chartColorSequence`）
- 语义色：`tone="success|danger|warning|info"` 与 Stat/Pill/Chart 一致

### 禁止（Slop patterns，出现 2 条以上需重做）
- 渐变、阴影、emoji 装饰
- 彩虹配色（每元素一色）
- CardHeader 内塞 H2/Button/多 Pill
- 字号超过 H1（24px）
- 装饰性彩色边框

### 交付前自检
1. 是否有视觉焦点？
2. 版式是否有变化（非单列同质块）？
3. 是否踩了 Slop 禁忌？
4. 是否只 import 了 `@erp/report-ui`？

## 6. 组件 API

完整 props 以 `sdk/` 目录下 `.d.ts` 为准。编写前读取：
- `sdk/index.d.ts` — 导出列表
- `sdk/chart-primitives.d.ts` — LineChart / BarChart / PieChart
- `sdk/ui-primitives.d.ts` — Card / Table / Stat / Button
- `sdk/hooks.d.ts` — useReportTheme / useReportState
- `sdk/report-tokens.d.ts` — 颜色 Token
- `sdk/recipes.d.ts` — PopulationPyramid / ScatterPlot / DividendTimeline

### 复杂图表（必须用菜谱）

标准库未覆盖时（人口金字塔、散点图、红利时间轴等）：

```tsx
// ✅ 从 @erp/report-ui 导入 recipe
import { PopulationPyramid, ScatterPlot, DividendTimeline } from "@erp/report-ui";

// ❌ 禁止每次从零手写 SVG
function MyCustomPyramid() { /* 即兴绘制 */ }
```

菜谱说明见 [recipes/README.md](./recipes/README.md)。

参考示例：
- 简版：`examples/population-report.example.tsx`
- 完整：`examples/population-structure-full.example.tsx`
