# ERP Report Runtime 约束

Agent 生成的报告代码 **必须** 遵守本文件。CI / ESLint 可据此校验。

## 唯一组件来源

```tsx
// ✅ 正确
import { LineChart, Card, Stack, useReportTheme } from "@erp/report-ui";

// ❌ 禁止
import { Line } from "@antv/g2";
import { Chart } from "@douyinfe/semi-ui";  // 报告页内禁止直接用 Semi 图表
import { DreoLineChart } from "@/components/dreov";
import { LineChart } from "other-chart-lib";
```

## 包位置

| 包 | 路径 | 用途 |
|----|------|------|
| `@erp/report-ui` | `report-ui/` | 报告专用 UI + 图表运行时 |
| Agent Skill | 本仓库根目录 | Agent 写作规范 + API 契约 |

## 主题

```tsx
// 在宿主应用根节点包裹（一次）
import { ReportThemeProvider } from "@erp/report-ui";

<ReportThemeProvider mode="light">  {/* 或 dark，跟随宿主主题 */}
  <AgentReportPage />
</ReportThemeProvider>
```

组件内取 Token：

```tsx
const theme = useReportTheme();
// theme.text.primary, theme.accent.primary, theme.stroke.tertiary …
```

宿主主题 CSS 变量映射在 `ReportThemeProvider` 内完成，**报告代码不直接写宿主 UI 框架 Token**。

## 数据获取

| 方式 | 场景 |
|------|------|
| Props 注入 | 父页面已拉好数据 |
| `useReportData(reportId)` | 统一 report data service（宿主实现） |
| 内联常量 | 仅 demo / 静态范例 |

```tsx
// ✅ 宿主内允许
const { data, loading } = useReportData("population-structure");

// ❌ 禁止无鉴权的外部 fetch
fetch("https://third-party.com/api");
```

## 文件命名

- 报告组件：`*.report.tsx`
- 路径：由宿主约定（如 `src/reports/generated/`）
- 注册：在宿主 `registry.ts` 登记 `id → lazy import`

## API 兼容性

`@erp/report-ui` 公开 API 与 `sdk/*.d.ts` 对齐。

## 自定义复杂图表

标准库未覆盖时（人口金字塔、散点图等）：
1. 优先从 `@erp/report-ui` recipes 导入
2. 若 recipe 未覆盖，在同一 `.report.tsx` 内写局部函数组件
3. 仅用 `useReportTheme()` 取色
4. 用 SVG 绘制，禁止引入外部图表库
5. 遵循 SKILL.md 标注规范
