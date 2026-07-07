export { ReportThemeProvider, useReportTheme } from "./theme/ReportThemeProvider";
export { useReportState } from "./hooks/useReportState";
export type { ReportHostTheme, ReportMode } from "./theme/tokens";
export { chartColorSequence, toneColors } from "./theme/tokens";

export {
  Stack, Row, Grid, Divider, Spacer,
  H1, H2, H3, Text,
  Card, CardHeader, CardBody,
  Button, Pill, Stat, Table,
  mergeStyle,
} from "./ui/primitives";

export { LineChart } from "./charts/LineChart";
export type { LineChartProps } from "./charts/LineChart";
export { BarChart } from "./charts/BarChart";
export type { BarChartProps } from "./charts/BarChart";
export { PieChart } from "./charts/PieChart";
export type { PieChartProps, ChartDataPoint } from "./charts/PieChart";
export type { ChartSeries, ChartReferenceLine, ChartTone } from "./charts/utils";

export {
  PopulationPyramid,
  ScatterPlot,
  DividendTimeline,
  computeDividendWindow,
  incomeGroupColors,
  defaultPyramidCountryColors,
  defaultDividendTimelineColors,
  DEFAULT_AGE_GROUPS,
} from "./charts/recipes";
export type {
  PopulationPyramidProps,
  PyramidData,
  ScatterPlotProps,
  ScatterPlotPoint,
  DividendTimelineProps,
  DividendTimelineRow,
  DividendWindow,
  IncomeGroup,
} from "./charts/recipes";
