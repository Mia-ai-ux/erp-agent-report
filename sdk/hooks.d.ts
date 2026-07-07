import type { ReportPalette, ReportTokens } from "./report-tokens.js";

export interface ReportHostTheme extends ReportTokens {
  readonly kind: string;
  readonly tokens: ReportTokens;
  readonly palette: ReportPalette;
}

export type SetReportState<T> = (action: T | ((prev: T) => T)) => void;

export declare function useReportTheme(): ReportHostTheme;
export declare function useReportState<T>(key: string, defaultValue: T): [T, SetReportState<T>];
