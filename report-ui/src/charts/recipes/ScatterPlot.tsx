import type { CSSProperties } from "react";
import { useReportTheme } from "../../theme/ReportThemeProvider";
import { toneColors } from "../../theme/tokens";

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

const DEFAULT_SHOW_LABEL = (d: ScatterPlotPoint) =>
  Boolean(d.highlight || d.y > 5 || d.id === "China" || d.id === "S.Korea" || d.id === "Niger");

/**
 * Categorical scatter plot for correlation analysis.
 * Bidirectional grid, in-chart legend, optional reference line.
 */
export function ScatterPlot({
  data,
  groupColors,
  groupLabels,
  xLabel,
  yLabel,
  xMax = 100,
  yMax = 7.5,
  referenceLine,
  showLabel = DEFAULT_SHOW_LABEL,
  width = 600,
  height = 360,
  style,
}: ScatterPlotProps) {
  const theme = useReportTheme();
  const pad = { top: 20, right: 20, bottom: 40, left: 50 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const xScale = (v: number) => pad.left + (v / xMax) * plotW;
  const yScale = (v: number) => pad.top + plotH - (v / yMax) * plotH;
  const refColor = referenceLine?.color ?? toneColors.danger;
  const groupOrder = Object.keys(groupLabels);

  return (
    <div style={{ width: "100%", maxWidth: width, ...style }}>
      <svg width="100%" viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
        {[0, 20, 40, 60, 80, 100].filter((v) => v <= xMax).map((v) => (
          <g key={`x${v}`}>
            <line x1={xScale(v)} y1={pad.top} x2={xScale(v)} y2={pad.top + plotH}
              stroke={theme.stroke.tertiary} strokeDasharray="2,3" />
            <text x={xScale(v)} y={height - 8} textAnchor="middle" fontSize={9} fill={theme.text.tertiary}>{v}%</text>
          </g>
        ))}
        {Array.from({ length: Math.ceil(yMax) + 1 }, (_, v) => v).map((v) => (
          <g key={`y${v}`}>
            <line x1={pad.left} y1={yScale(v)} x2={pad.left + plotW} y2={yScale(v)}
              stroke={theme.stroke.tertiary} strokeDasharray="2,3" />
            <text x={pad.left - 8} y={yScale(v) + 3} textAnchor="end" fontSize={9} fill={theme.text.tertiary}>{v}</text>
          </g>
        ))}
        {referenceLine && (
          <>
            <line x1={pad.left} y1={yScale(referenceLine.value)} x2={pad.left + plotW} y2={yScale(referenceLine.value)}
              stroke={refColor} strokeDasharray="4,4" strokeWidth={1.5} />
            <text x={pad.left + plotW - 2} y={yScale(referenceLine.value) - 4} textAnchor="end"
              fontSize={8} fill={refColor}>{referenceLine.label}</text>
          </>
        )}
        {data.map((d) => (
          <g key={d.id}>
            <circle cx={xScale(d.x)} cy={yScale(d.y)} r={d.highlight ? 6 : 4}
              fill={groupColors[d.group] ?? groupColors[groupOrder[0]]}
              opacity={0.85}
              stroke={d.highlight ? theme.text.primary : "none"}
              strokeWidth={d.highlight ? 1.5 : 0} />
            {showLabel(d) && (
              <text x={xScale(d.x) + 6} y={yScale(d.y) + 3} fontSize={8} fill={theme.text.secondary}>{d.label}</text>
            )}
          </g>
        ))}
        <text x={width / 2} y={height - 1} textAnchor="middle" fontSize={10} fill={theme.text.secondary}>{xLabel}</text>
        <text x={12} y={height / 2} textAnchor="middle" fontSize={10} fill={theme.text.secondary}
          transform={`rotate(-90, 12, ${height / 2})`}>{yLabel}</text>
        {groupOrder.map((group, i) => (
          <g key={group} transform={`translate(${pad.left + 10 + i * 120}, ${pad.top + 5})`}>
            <circle cx={0} cy={0} r={4} fill={groupColors[group]} />
            <text x={8} y={4} fontSize={8} fill={theme.text.secondary}>{groupLabels[group]}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
