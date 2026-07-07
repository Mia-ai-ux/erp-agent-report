import { chartColorSequence, toneColors } from "../theme/tokens";

export type ChartTone = "success" | "danger" | "warning" | "info" | "neutral";

export type ChartSeries = {
  name: string;
  data: number[];
  tone?: ChartTone;
};

export type ChartReferenceLine = {
  value: number;
  label?: string;
  tone?: ChartTone;
};

export function seriesColor(series: ChartSeries, index: number): string {
  if (series.tone) return toneColors[series.tone];
  return chartColorSequence[index % chartColorSequence.length];
}

export function computeDomain(
  series: ChartSeries[],
  referenceLines: ChartReferenceLine[] = [],
  beginAtZero = true,
  yMin?: number,
  yMax?: number,
): [number, number] {
  if (yMin != null && yMax != null) return [yMin, yMax];
  const values = series.flatMap((s) => s.data);
  referenceLines.forEach((r) => values.push(r.value));
  if (values.length === 0) return [0, 1];
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (beginAtZero && min > 0) min = 0;
  if (min === max) max = min + 1;
  const pad = (max - min) * 0.08;
  return [yMin ?? min - pad, yMax ?? max + pad];
}

export function computeStackedDomain(
  series: ChartSeries[],
  referenceLines: ChartReferenceLine[] = [],
  yMin?: number,
  yMax?: number,
): [number, number] {
  if (yMin != null && yMax != null) return [yMin, yMax];
  const n = series[0]?.data.length ?? 0;
  const totals: number[] = [];
  for (let i = 0; i < n; i++) {
    totals.push(series.reduce((sum, s) => sum + (s.data[i] ?? 0), 0));
  }
  referenceLines.forEach((r) => totals.push(r.value));
  if (totals.length === 0) return [0, 1];
  const max = Math.max(...totals);
  if (max === 0) return [0, 1];
  const pad = max * 0.08;
  return [yMin ?? 0, yMax ?? max + pad];
}

export const CHART_PAD = { top: 16, right: 12, bottom: 28, left: 50 };

export function formatValue(value: number, suffix = "", prefix = ""): string {
  const rounded = Number.isInteger(value) ? String(value) : value.toFixed(1);
  return `${prefix}${rounded}${suffix}`;
}
