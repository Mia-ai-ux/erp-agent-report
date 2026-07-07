# ERP Agent 分析报告 — 通用技能包

本仓库是一份 **可分发、可复用** 的 Agent 技能包：任何 Agent（运营、库存、财务等）挂载后，均可生成视觉一致的分析报告。

包含 **两样东西**：

## ① Agent 说明书（给 AI 看）

| 文件/目录 | 用途 |
|-----------|------|
| `SKILL.md` | 主规范：报告怎么写、什么不能用 |
| `RUNTIME.md` | 技术约束：只能用 `@erp/report-ui` 组件 |
| `REPORT-SCHEMA.md` | 报告章节结构 |
| `INTEGRATION.md` | 宿主应用对接步骤（给开发同事） |
| `sdk/` | 组件 API 契约（`.d.ts`） |
| `recipes/` | 复杂图表菜谱说明 |
| `examples/` | 报告范文 + HTML 预览 |

**配置方式**：将整个文件夹接入 Agent 的 Skill / 知识库系统。

**视觉标准**：以 `@erp/report-ui` 及 `examples/` 范例为准。复杂图（金字塔、散点、时间轴）必须从 recipes 导入，禁止每次重画。

- 简版范例：`examples/population-report.example.tsx`
- 完整范例：`examples/population-structure-full.example.tsx`
- 浏览器预览：双击 `examples/global-population-report.html`（支持深/浅色切换）

## ② 播放器 report-ui（给宿主应用用）

| 目录 | 用途 |
|------|------|
| `report-ui/` | 在页面上渲染图表和版式的组件库（`@erp/report-ui`） |

**配置方式**：由开发同事把 `report-ui/` 安装进 React 应用（见 `INTEGRATION.md`）。

## 关系

```
任意 Agent 读 ① 说明书 → 写出 *.report.tsx
宿主应用用 ② 播放器 → 在主区域展示报告
```

两者缺一不可。业务差异（数据源、触发场景）由各 Agent 自行配置，**不写入本仓库**。
