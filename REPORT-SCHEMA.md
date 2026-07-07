# Report Schema 约定

Agent 生成报告时，逻辑上按以下 Schema 组织（可不输出 JSON，但章节须对齐）。

## 顶层

```typescript
type AgentReport = {
  id: string;              // kebab-case，如 population-structure
  title: string;
  subtitle?: string;       // 数据来源 · 变体 · 时间跨度
  locale?: "zh-CN" | "en";
  sections: ReportSection[];
  footer?: string;         // 脚注
};
```

## Section 类型

| type | 用途 | 对应组件 |
|------|------|----------|
| `meta` | 数据来源、方法论、关键指标 | `Card` + `Stat` + `Text` |
| `narrative` | 纯文字洞察 | `H2` + `Text` |
| `line-chart` | 趋势折线 | `LineChart` |
| `bar-chart` | 对比条形 | `BarChart` |
| `pie-chart` | 结构占比 | `PieChart` |
| `table` | 里程碑/明细 | `Table` |
| `custom` | 金字塔、散点、时间轴 | 局部 SVG 组件 |
| `insights` | 双栏结论 | `Grid` + 2×`Card` |

## 图表块必填字段

```typescript
type ChartBlock = {
  type: "line-chart" | "bar-chart";
  title: string;           // H2 章节标题
  description?: string;    // 章节说明
  categories: string[];
  series: { name: string; data: number[]; tone?: ChartTone }[];
  valueSuffix?: string;
  referenceLines?: { value: number; label: string; tone?: ChartTone }[];
  caption: string;         // 来源 + 时间范围
};
```

## 章节编号

分析报告默认结构（可按需增减）：

1. 数据来源与方法论
2. 主可视化（对比/动画/核心图）
3. 趋势分析（折线 + 转折点表）
4. 相关性/分布（散点等）
5. 窗口期/阶段标注（时间轴）
6. 区域/维度贡献（条形/瀑布）
7. 核心洞察（双栏 Card）

## 注册与路由

```typescript
// src/reports/registry.ts
export const reportRegistry = {
  "population-structure": () => import("./generated/population-structure.report"),
};
```

Agent 每生成新报告，须同步更新 `registry.ts`。
