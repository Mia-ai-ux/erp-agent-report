import { useState, type CSSProperties } from "react";
import { useReportTheme } from "../theme/ReportThemeProvider";
import {
  CHART_PAD, computeDomain, formatValue, seriesColor,
  type ChartReferenceLine, type ChartSeries,
} from "./utils";

export type LineChartProps = {
  categories: string[];
  series: ChartSeries[];
  height?: number;
  fill?: boolean;
  valueSuffix?: string;
  valuePrefix?: string;
  beginAtZero?: boolean;
  yMin?: number;
  yMax?: number;
  referenceLines?: ChartReferenceLine[];
  showHoverGuide?: boolean;
  style?: CSSProperties;
};

export function LineChart({
  categories, series, height = 240, fill, valueSuffix, valuePrefix,
  beginAtZero = true, yMin, yMax, referenceLines = [],
  showHoverGuide = true, style,
}: LineChartProps) {
  const theme = useReportTheme();
  const [hover, setHover] = useState<number | null>(null);
  const w = 600;
  const h = height;
  const pad = CHART_PAD;
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  const [y0, y1] = computeDomain(series, referenceLines, beginAtZero, yMin, yMax);
  const xAt = (i: number) => pad.left + (categories.length <= 1 ? plotW / 2 : (i / (categories.length - 1)) * plotW);
  const yAt = (v: number) => pad.top + plotH - ((v - y0) / (y1 - y0)) * plotH;

  return (
    <div style={{ width: "100%", maxWidth: w, ...style }}>
      <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ display: "block" }}
        onMouseLeave={() => setHover(null)}>
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = pad.top + plotH * t;
          const val = y1 - (y1 - y0) * t;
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
        {referenceLines.map((ref, i) => (
          <g key={i}>
            <line x1={pad.left} y1={yAt(ref.value)} x2={pad.left + plotW} y2={yAt(ref.value)}
              stroke={seriesColor({ name: "", data: [], tone: ref.tone }, 0)}
              strokeDasharray="4,4" strokeWidth={1.2} />
            {ref.label && (
              <text x={pad.left + plotW - 2} y={yAt(ref.value) - 4} textAnchor="end" fontSize={8}
                fill={seriesColor({ name: "", data: [], tone: ref.tone }, 0)}>{ref.label}</text>
            )}
          </g>
        ))}
        {series.map((s, si) => {
          const color = seriesColor(s, si);
          const points = s.data.map((v, i) => `${xAt(i)},${yAt(v)}`).join(" ");
          const area = `${xAt(0)},${yAt(y0)} ${points} ${xAt(s.data.length - 1)},${yAt(y0)}`;
          return (
            <g key={s.name}>
              {fill && <polygon points={area} fill={color} opacity={0.12} />}
              <polyline points={points} fill="none" stroke={color} strokeWidth={2} />
              {s.data.map((v, i) => (
                <circle key={i} cx={xAt(i)} cy={yAt(v)} r={3} fill={color} />
              ))}
            </g>
          );
        })}
        {categories.map((cat, i) => (
          <text key={cat} x={xAt(i)} y={h - 8} textAnchor="middle" fontSize={9} fill={theme.text.tertiary}>{cat}</text>
        ))}
        {showHoverGuide && hover != null && (
          <line x1={xAt(hover)} y1={pad.top} x2={xAt(hover)} y2={pad.top + plotH}
            stroke={theme.stroke.primary} opacity={0.5} />
        )}
        {categories.map((_, i) => (
          <rect key={i} x={xAt(i) - plotW / categories.length / 2} y={pad.top}
            width={plotW / categories.length} height={plotH} fill="transparent"
            onMouseEnter={() => setHover(i)} />
        ))}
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
