# 路径 2 落地指南：ERP Agent 分析报告

## 交给 Agent 的文件包（完整清单）

将以下目录整体配置为 Agent 的 Skill / 知识库：

```
erp-agent-report/
├── SKILL.md                    ← 主规范（必读）
├── RUNTIME.md                  ← import 约束、主题、数据
├── REPORT-SCHEMA.md            ← 章节结构约定
├── sdk/                        ← 组件 API 契约（仅 .d.ts）
│   ├── index.d.ts
│   ├── chart-primitives.d.ts
│   ├── recipes.d.ts            ← 复杂图表菜谱 API
│   ├── ui-primitives.d.ts
│   ├── hooks.d.ts
│   ├── provider.d.ts
│   └── report-tokens.d.ts
├── recipes/                    ← 菜谱说明（实现见 report-ui）
│   └── README.md
└── examples/
    ├── population-report.example.tsx
    ├── population-structure-full.example.tsx
    └── global-population-report.html   ← 浏览器预览（须与 recipes 同步）
```

**不要**再给 Agent：`references/dreov/**`（旧图表体系，与本文冲突）。

## 运行时组件库

```
report-ui/                      ← npm 包 @erp/report-ui
└── src/
    ├── index.ts
    ├── theme/
    ├── ui/primitives.tsx
    └── charts/
        ├── LineChart.tsx
        ├── BarChart.tsx
        ├── PieChart.tsx
        └── recipes/            ← 复杂图表实现
            ├── PopulationPyramid.tsx
            ├── ScatterPlot.tsx
            └── DividendTimeline.tsx
```

## 宿主应用集成步骤

### 1. 链接包

在宿主 `package.json`：

```json
{
  "dependencies": {
    "@erp/report-ui": "workspace:*"
  }
}
```

（pnpm workspace）或 `"file:../path/to/report-ui"`。

### 2. 应用根节点包裹主题

```tsx
import { ReportThemeProvider } from "@erp/report-ui";

<ReportThemeProvider mode="light">
  <App />
</ReportThemeProvider>
```

### 3. 报告目录

```
src/reports/
├── registry.ts
└── generated/
    └── *.report.tsx    ← Agent 输出
```

`registry.ts` 示例：

```typescript
export const reportRegistry: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  "population-structure": () => import("./generated/population-structure.report"),
};
```

### 4. Agent 系统提示词（追加一句）

> 生成分析报告时，必须读取 Skill `erp-agent-report`，仅使用 `@erp/report-ui` 组件，输出到 `src/reports/generated/*.report.tsx`，并更新 `registry.ts`。

## 技能包与运行时

| 项 | 技能包（Agent 读） | 运行时（宿主渲染） |
|----|-------------------|-------------------|
| 组件 import | 见 `sdk/*.d.ts` | `@erp/report-ui` |
| 数据 | 允许宿主 data service | `useReportData()` / props |
| 文件 | `.report.tsx` | 宿主 `reports/generated/` |
| 渲染 | Agent 生成代码 | 宿主 React 主区域 |

## 视觉一致性

| 层级 | 规范来源 | 消费方式 |
|------|----------|----------|
| 标准组件 | `sdk/` + `examples/` | `@erp/report-ui` |
| 复杂图表 | `recipes/` | `@erp/report-ui` recipes |
| Agent 写作 | `SKILL.md` | 禁止即兴 SVG |

## 后续扩展

- [x] Chart recipes（金字塔 / 散点 / 红利时间轴）
- [x] `PieChart` 组件
- [x] `BarChart` stacked 模式
- [ ] `ReportThemeProvider` 映射宿主主题 CSS 变量
- [ ] `useReportData(reportId)` 统一数据层
- [ ] ESLint 规则：禁止 report 文件 import DreoV/AntV
