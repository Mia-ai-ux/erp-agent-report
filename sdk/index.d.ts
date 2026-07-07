/**
 * Public API for ERP Agent reports via `@erp/report-ui`.
 * See erp-agent-report skill for authoring rules.
 */

/** Theme & hooks */
export type { ReportHostTheme, SetReportState } from "./hooks.js";
export { useReportTheme, useReportState } from "./hooks.js";

/** Charts */
export type {
  BarChartProps,
  ChartDataPoint,
  ChartReferenceLine,
  ChartSeries,
  ChartTone,
  LineChartProps,
  PieChartProps,
} from "./chart-primitives.js";
export { BarChart, LineChart, PieChart } from "./chart-primitives.js";

/** Chart recipes */
export type {
  PopulationPyramidProps,
  PyramidData,
  ScatterPlotProps,
  ScatterPlotPoint,
  DividendTimelineProps,
  DividendTimelineRow,
  DividendWindow,
} from "./recipes.js";
export {
  PopulationPyramid,
  ScatterPlot,
  DividendTimeline,
  computeDividendWindow,
  incomeGroupColors,
  defaultPyramidCountryColors,
  defaultDividendTimelineColors,
  DEFAULT_AGE_GROUPS,
} from "./recipes.js";

/** Layout, typography, surfaces */
export type {
  ButtonProps,
  CardBodyProps,
  CardHeaderProps,
  CardProps,
  DividerProps,
  GridProps,
  H1Props,
  H2Props,
  H3Props,
  PillProps,
  RowProps,
  StackProps,
  StatProps,
  StatTone,
  TableProps,
  TextProps,
} from "./ui-primitives.js";

export {
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  mergeStyle,
  Pill,
  Row,
  Spacer,
  Stack,
  Stat,
  Table,
  Text,
} from "./ui-primitives.js";

/** Theme provider */
export { ReportThemeProvider } from "./provider.js";
