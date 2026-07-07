import type { CSSProperties } from "react";
import { useReportTheme } from "../../theme/ReportThemeProvider";
import { Text } from "../../ui/primitives";
import { DEFAULT_AGE_GROUPS } from "./constants";

export type PyramidData = { male: number[]; female: number[] };

export type PopulationPyramidProps = {
  data: PyramidData;
  country: string;
  color: string;
  ageGroups?: readonly string[];
  maxVal?: number;
  style?: CSSProperties;
};

/**
 * Age-sex population pyramid.
 * Male bars left (70% opacity), female bars right (40% opacity), same country color.
 */
export function PopulationPyramid({
  data,
  country,
  color,
  ageGroups = DEFAULT_AGE_GROUPS,
  maxVal = 8,
  style,
}: PopulationPyramidProps) {
  const theme = useReportTheme();
  const barH = 11;
  const gap = 2;
  const w = 200;
  const h = ageGroups.length * (barH + gap);
  const midX = w / 2;

  return (
    <div style={{ textAlign: "center", ...style }}>
      <Text weight="medium" style={{ color, fontSize: 11, marginBottom: 4 }}>{country}</Text>
      <svg width={w} height={h + 12} style={{ display: "block", margin: "0 auto" }}>
        {ageGroups.map((age, i) => {
          const y = i * (barH + gap);
          const maleW = ((data.male[i] ?? 0) / maxVal) * (midX - 18);
          const femaleW = ((data.female[i] ?? 0) / maxVal) * (midX - 18);
          return (
            <g key={age}>
              <rect x={midX - 18 - maleW} y={y} width={maleW} height={barH} fill={color} opacity={0.7} rx={1} />
              <rect x={midX + 18} y={y} width={femaleW} height={barH} fill={color} opacity={0.4} rx={1} />
              <text x={midX} y={y + barH - 2} textAnchor="middle" fontSize={7} fill={theme.text.tertiary}>{age}</text>
            </g>
          );
        })}
        <text x={midX - 50} y={h + 10} textAnchor="middle" fontSize={8} fill={theme.text.secondary}>男</text>
        <text x={midX + 50} y={h + 10} textAnchor="middle" fontSize={8} fill={theme.text.secondary}>女</text>
      </svg>
    </div>
  );
}
