import type { CSSProperties } from "react";
import { useReportTheme } from "../../theme/ReportThemeProvider";
import { defaultDividendTimelineColors } from "./constants";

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

const DEFAULT_YEAR_TICKS = ["1950", "1970", "1990", "2010", "2030", "2050", "2070", "2090"];

/** Demographic-dividend window timeline. */
export function DividendTimeline({
  rows,
  yearTicks = DEFAULT_YEAR_TICKS,
  caption = "劳动年龄人口（15–64 岁）占比 > 65% = 人口红利窗口期",
  yearMin = 1950,
  yearMax = 2100,
  width = 580,
  height = 180,
  style,
}: DividendTimelineProps) {
  const theme = useReportTheme();
  const pad = { left: 70, right: 20, top: 15, bottom: 30 };
  const plotW = width - pad.left - pad.right;
  const rowH = 22;

  const yearToX = (year: string) => {
    const y = parseInt(year, 10);
    return pad.left + ((y - yearMin) / (yearMax - yearMin)) * plotW;
  };

  return (
    <div style={{ width: "100%", maxWidth: width, ...style }}>
      <svg width="100%" viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
        {yearTicks.map((yr) => (
          <g key={yr}>
            <line x1={yearToX(yr)} y1={pad.top} x2={yearToX(yr)} y2={height - pad.bottom}
              stroke={theme.stroke.tertiary} strokeDasharray="2,3" />
            <text x={yearToX(yr)} y={height - 12} textAnchor="middle" fontSize={8} fill={theme.text.tertiary}>{yr}</text>
          </g>
        ))}
        {rows.map((row, i) => {
          const y = pad.top + i * rowH;
          const color = row.color ?? defaultDividendTimelineColors[i % defaultDividendTimelineColors.length];
          const win = row.window;
          return (
            <g key={row.label}>
              <text x={pad.left - 8} y={y + 12} textAnchor="end" fontSize={9} fill={theme.text.secondary}>{row.label}</text>
              <line x1={pad.left} y1={y + 8} x2={pad.left + plotW} y2={y + 8} stroke={theme.stroke.tertiary} />
              {win && (
                <>
                  <rect
                    x={yearToX(win.start)}
                    y={y + 2}
                    width={yearToX(win.end === "2100+" ? "2100" : win.end) - yearToX(win.start)}
                    height={12}
                    fill={color}
                    opacity={0.6}
                    rx={3}
                  />
                  <text x={yearToX(win.start) + 3} y={y + 11} fontSize={7} fill={theme.text.primary}>{win.start}</text>
                  <text x={yearToX(win.end === "2100+" ? "2100" : win.end) - 3} y={y + 11}
                    textAnchor="end" fontSize={7} fill={theme.text.primary}>{win.end}</text>
                </>
              )}
            </g>
          );
        })}
        <text x={width / 2} y={height - 1} textAnchor="middle" fontSize={9} fill={theme.text.tertiary}>{caption}</text>
      </svg>
    </div>
  );
}

/** Compute dividend window from a working-age share time series */
export function computeDividendWindow(
  years: string[],
  shares: number[],
  threshold = 65,
): DividendWindow {
  let startIdx = -1;
  let endIdx = -1;
  for (let i = 0; i < shares.length; i++) {
    if (shares[i] >= threshold && startIdx === -1) startIdx = i;
    if (shares[i] < threshold && startIdx !== -1 && endIdx === -1) endIdx = i;
  }
  if (startIdx === -1) return null;
  return {
    start: years[startIdx],
    end: endIdx === -1 ? "2100+" : years[endIdx],
  };
}
