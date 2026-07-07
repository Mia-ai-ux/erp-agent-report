import { useState, type CSSProperties, type ReactNode } from "react";
import { useReportTheme } from "../theme/ReportThemeProvider";
import { formatValue, seriesColor, type ChartTone } from "./utils";

export type ChartDataPoint = {
  label: string;
  value: number;
  tone?: ChartTone;
};

export type PieChartProps = {
  data: ChartDataPoint[];
  size?: number;
  donut?: boolean;
  valueSuffix?: string;
  style?: CSSProperties;
};

export function PieChart({
  data,
  size = 200,
  donut = false,
  valueSuffix = "",
  style,
}: PieChartProps) {
  const theme = useReportTheme();
  const [hover, setHover] = useState<number | null>(null);
  const total = data.reduce((sum, d) => sum + Math.max(0, d.value), 0);
  if (total <= 0) return null;

  const cx = size / 2;
  const cy = size / 2;
  const outerR = size / 2 - 8;
  const innerR = donut ? outerR * 0.55 : 0;
  let angle = -Math.PI / 2;

  const slices = data.map((d, i) => {
    const fraction = Math.max(0, d.value) / total;
    const start = angle;
    const sweep = fraction * Math.PI * 2;
    angle += sweep;
    const end = angle;
    const color = d.tone
      ? seriesColor({ name: d.label, data: [], tone: d.tone }, 0)
      : seriesColor({ name: d.label, data: [] }, i);
    return { ...d, fraction, start, end, color, index: i };
  });

  function arcPath(start: number, end: number, r: number) {
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const large = end - start > Math.PI ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
  }

  function donutArcPath(start: number, end: number) {
    const x1o = cx + outerR * Math.cos(start);
    const y1o = cy + outerR * Math.sin(start);
    const x2o = cx + outerR * Math.cos(end);
    const y2o = cy + outerR * Math.sin(end);
    const x1i = cx + innerR * Math.cos(end);
    const y1i = cy + innerR * Math.sin(end);
    const x2i = cx + innerR * Math.cos(start);
    const y2i = cy + innerR * Math.sin(start);
    const large = end - start > Math.PI ? 1 : 0;
    return `M ${x1o} ${y1o} A ${outerR} ${outerR} 0 ${large} 1 ${x2o} ${y2o} L ${x1i} ${y1i} A ${innerR} ${innerR} 0 ${large} 0 ${x2i} ${y2i} Z`;
  }

  const hovered = hover != null ? slices[hover] : null;

  return (
    <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", ...style }}>
      <svg width={size} height={size} style={{ display: "block" }}>
        {slices.map((slice) => {
          const expanded = hover === slice.index;
          const dimmed = hover != null && hover !== slice.index;
          const mid = (slice.start + slice.end) / 2;
          const offset = expanded ? 6 : 0;
          const dx = offset * Math.cos(mid);
          const dy = offset * Math.sin(mid);
          const path = donut
            ? donutArcPath(slice.start, slice.end)
            : arcPath(slice.start, slice.end, outerR);
          return (
            <path
              key={slice.label}
              d={path}
              fill={slice.color}
              opacity={dimmed ? 0.35 : 1}
              transform={expanded ? `translate(${dx}, ${dy})` : undefined}
              onMouseEnter={() => setHover(slice.index)}
              onMouseLeave={() => setHover(null)}
              style={{ cursor: "pointer" }}
            />
          );
        })}
        {donut && (
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize={14} fontWeight={600} fill={theme.text.primary}>
            {formatValue(total, valueSuffix)}
          </text>
        )}
      </svg>
      {hovered && (
        <TextCaption theme={theme}>
          {hovered.label}: {formatValue(hovered.value, valueSuffix)} ({(hovered.fraction * 100).toFixed(1)}%)
        </TextCaption>
      )}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8, justifyContent: "center" }}>
        {slices.map((slice) => (
          <div
            key={slice.label}
            style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: theme.text.secondary, cursor: "pointer" }}
            onMouseEnter={() => setHover(slice.index)}
            onMouseLeave={() => setHover(null)}
          >
            <span style={{ width: 8, height: 8, borderRadius: 999, background: slice.color }} />
            {slice.label}
          </div>
        ))}
      </div>
    </div>
  );
}

function TextCaption({ children, theme }: { children: ReactNode; theme: { text: { secondary: string } } }) {
  return (
    <div style={{ fontSize: 11, color: theme.text.secondary, marginTop: 4 }}>{children}</div>
  );
}
