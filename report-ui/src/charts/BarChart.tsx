import type { CSSProperties } from "react";
import { useReportTheme } from "../theme/ReportThemeProvider";
import {
  CHART_PAD, computeDomain, computeStackedDomain, formatValue, seriesColor,
  type ChartReferenceLine, type ChartSeries,
} from "./utils";

export type BarChartProps = {
  categories: string[];
  series: ChartSeries[];
  height?: number;
  horizontal?: boolean;
  stacked?: boolean;
  valueSuffix?: string;
  valuePrefix?: string;
  beginAtZero?: boolean;
  yMin?: number;
  yMax?: number;
  referenceLines?: ChartReferenceLine[];
  style?: CSSProperties;
};

export function BarChart({
  categories, series, height = 240, horizontal = false, stacked = false,
  valueSuffix, valuePrefix, beginAtZero = true, yMin, yMax,
  referenceLines = [], style,
}: BarChartProps) {
  const theme = useReportTheme();
  const w = 600;
  const h = height;
  const pad = CHART_PAD;
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  const [v0, v1] = stacked
    ? computeStackedDomain(series, referenceLines, yMin, yMax)
    : computeDomain(series, referenceLines, beginAtZero, yMin, yMax);

  if (horizontal) {
    const rowH = plotH / categories.length;
    const zero = v0 < 0 ? pad.left + (Math.abs(v0) / (v1 - v0)) * plotW : pad.left;
    return (
      <div style={{ width: "100%", maxWidth: w, ...style }}>
        <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ display: "block" }}>
          {categories.map((cat, ci) => {
            const y = pad.top + ci * rowH + rowH * 0.2;
            const barH = rowH * 0.6;
            const val = series[0]?.data[ci] ?? 0;
            const barW = (Math.abs(val) / (v1 - v0)) * plotW;
            const x = val >= 0 ? zero : zero - barW;
            const color = series.length === 1
              ? seriesColor({ name: "", data: [] }, ci)
              : seriesColor(series[0], 0);
            return (
              <g key={cat}>
                <text x={pad.left - 6} y={y + barH / 2 + 3} textAnchor="end" fontSize={9} fill={theme.text.tertiary}>{cat}</text>
                <rect x={x} y={y} width={barW} height={barH} fill={color} rx={2} />
                <text x={val >= 0 ? x + barW + 4 : x - 4} y={y + barH / 2 + 3}
                  textAnchor={val >= 0 ? "start" : "end"} fontSize={8} fill={theme.text.secondary}>
                  {formatValue(val, valueSuffix, valuePrefix)}
                </text>
              </g>
            );
          })}
          <line x1={zero} y1={pad.top} x2={zero} y2={pad.top + plotH} stroke={theme.stroke.secondary} />
        </svg>
      </div>
    );
  }

  const groupW = plotW / categories.length;
  const barW = stacked
    ? Math.min(32, groupW * 0.65)
    : Math.min(24, (groupW / Math.max(series.length, 1)) * 0.7);

  return (
    <div style={{ width: "100%", maxWidth: w, ...style }}>
      <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ display: "block" }}>
        {[0, 0.5, 1].map((t) => {
          const y = pad.top + plotH * (1 - t);
          const val = v0 + (v1 - v0) * t;
          return (
            <g key={t}>
              <line x1={pad.left} y1={y} x2={pad.left + plotW} y2={y}
                stroke={theme.stroke.tertiary} strokeDasharray="2,3" />
              <text x={pad.left - 6} y={y + 3} textAnchor="end" fontSize={9} fill={theme.text.tertiary}>
                {formatValue(val, valueSuffix, valuePrefix)}
              </text>
            </g>
          );
        })}
        {referenceLines.map((ref, i) => {
          const y = pad.top + plotH - ((ref.value - v0) / (v1 - v0)) * plotH;
          return (
            <g key={i}>
              <line x1={pad.left} y1={y} x2={pad.left + plotW} y2={y}
                stroke={seriesColor({ name: "", data: [], tone: ref.tone }, 0)}
                strokeDasharray="4,4" strokeWidth={1.2} />
              {ref.label && (
                <text x={pad.left + plotW - 2} y={y - 4} textAnchor="end" fontSize={8}
                  fill={seriesColor({ name: "", data: [], tone: ref.tone }, 0)}>{ref.label}</text>
              )}
            </g>
          );
        })}
        {categories.map((cat, ci) => {
          const gx = pad.left + ci * groupW + groupW / 2;
          if (stacked) {
            let stackTop = pad.top + plotH;
            return (
              <g key={cat}>
                {series.map((s, si) => {
                  const val = s.data[ci] ?? 0;
                  const segH = (val / (v1 - v0)) * plotH;
                  const y = stackTop - segH;
                  stackTop = y;
                  const color = seriesColor(s, si);
                  return (
                    <rect key={s.name} x={gx - barW / 2} y={y} width={barW} height={segH} fill={color} rx={si === 0 ? 2 : 0} />
                  );
                })}
                <text x={gx} y={h - 8} textAnchor="middle" fontSize={9} fill={theme.text.tertiary}>{cat}</text>
              </g>
            );
          }
          return (
            <g key={cat}>
              {series.map((s, si) => {
                const val = s.data[ci] ?? 0;
                const barH = ((val - v0) / (v1 - v0)) * plotH;
                const x = gx - (series.length * barW) / 2 + si * barW;
                const y = pad.top + plotH - barH;
                const color = series.length === 1 ? seriesColor({ name: "", data: [] }, ci) : seriesColor(s, si);
                return <rect key={s.name} x={x} y={y} width={barW - 2} height={barH} fill={color} rx={2} />;
              })}
              <text x={gx} y={h - 8} textAnchor="middle" fontSize={9} fill={theme.text.tertiary}>{cat}</text>
            </g>
          );
        })}
      </svg>
      {series.length > 1 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
          {series.map((s, i) => (
            <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: theme.text.secondary }}>
              <span style={{ width: 8, height: 8, borderRadius: 999, background: seriesColor(s, i) }} />
              {s.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
