/**
 * Chart recipe components for `@erp/report-ui`.
 * Implementations live in report-ui; this file documents the public API.
 */
import type { CSSProperties } from "react";

export type PyramidData = { male: number[]; female: number[] };

export type PopulationPyramidProps = {
  data: PyramidData;
  country: string;
  color: string;
  ageGroups?: readonly string[];
  maxVal?: number;
  style?: CSSProperties;
};

export declare function PopulationPyramid(props: PopulationPyramidProps): JSX.Element;

export type ScatterPlotPoint = {
  id: string;
  label: string;
  x: number;
  y: number;
  group: string;
  highlight?: boolean;
};

export type ScatterPlotProps = {
  data: ScatterPlotPoint[];
  groupColors: Record<string, string>;
  groupLabels: Record<string, string>;
  xLabel: string;
  yLabel: string;
  xMax?: number;
  yMax?: number;
  referenceLine?: { value: number; label: string; color?: string };
  showLabel?: (point: ScatterPlotPoint) => boolean;
  width?: number;
  height?: number;
  style?: CSSProperties;
};

export declare function ScatterPlot(props: ScatterPlotProps): JSX.Element;

export type DividendWindow = { start: string; end: string } | null;

export type DividendTimelineRow = {
  label: string;
  window: DividendWindow;
  color?: string;
};

export type DividendTimelineProps = {
  rows: DividendTimelineRow[];
  yearTicks?: string[];
  caption?: string;
  yearMin?: number;
  yearMax?: number;
  width?: number;
  height?: number;
  style?: CSSProperties;
};

export declare function DividendTimeline(props: DividendTimelineProps): JSX.Element;
export declare function computeDividendWindow(
  years: string[],
  shares: number[],
  threshold?: number,
): DividendWindow;

export declare const incomeGroupColors: {
  readonly High: "#70B0D8E0";
  readonly "Upper-middle": "#1F8A65E8";
  readonly "Lower-middle": "#F0A040E0";
  readonly Low: "#C04848E0";
};

export declare const defaultPyramidCountryColors: readonly string[];
export declare const defaultDividendTimelineColors: readonly string[];
export declare const DEFAULT_AGE_GROUPS: readonly string[];
