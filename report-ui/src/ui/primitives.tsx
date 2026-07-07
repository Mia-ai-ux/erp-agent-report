import type { CSSProperties, ReactNode } from "react";
import { useReportTheme } from "../theme/ReportThemeProvider";
import { toneColors } from "../theme/tokens";

export function mergeStyle(base: CSSProperties, override?: CSSProperties): CSSProperties {
  return override ? { ...base, ...override } : base;
}

export function Stack({ children, gap = 12, style }: { children?: ReactNode; gap?: number; style?: CSSProperties }) {
  return <div style={{ display: "flex", flexDirection: "column", gap, ...style }}>{children}</div>;
}

export function Row({
  children, gap = 8, align = "center", justify, wrap, style,
}: {
  children?: ReactNode; gap?: number;
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "space-between";
  wrap?: boolean; style?: CSSProperties;
}) {
  return (
    <div style={{
      display: "flex", flexDirection: "row", gap, alignItems: align,
      justifyContent: justify, flexWrap: wrap ? "wrap" : undefined, ...style,
    }}>{children}</div>
  );
}

export function Grid({
  children, columns, gap = 12, align = "stretch", style,
}: {
  children?: ReactNode; columns: number | string; gap?: number;
  align?: "start" | "center" | "end" | "stretch"; style?: CSSProperties;
}) {
  const cols = typeof columns === "number" ? `repeat(${columns}, minmax(0, 1fr))` : columns;
  return (
    <div style={{ display: "grid", gridTemplateColumns: cols, gap, alignItems: align, ...style }}>
      {children}
    </div>
  );
}

export function Divider({ style }: { style?: CSSProperties }) {
  const t = useReportTheme();
  return <hr style={{ border: "none", borderTop: `1px solid ${t.stroke.tertiary}`, margin: 0, ...style }} />;
}

export function Spacer() {
  return <div style={{ flex: 1 }} />;
}

export function H1({ children, style }: { children?: ReactNode; style?: CSSProperties }) {
  const t = useReportTheme();
  return <h1 style={{ margin: 0, fontSize: 24, fontWeight: 600, color: t.text.primary, lineHeight: 1.3, ...style }}>{children}</h1>;
}

export function H2({ children, style }: { children?: ReactNode; style?: CSSProperties }) {
  const t = useReportTheme();
  return <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: t.text.primary, lineHeight: 1.35, ...style }}>{children}</h2>;
}

export function H3({ children, style }: { children?: ReactNode; style?: CSSProperties }) {
  const t = useReportTheme();
  return <h3 style={{ margin: 0, fontSize: 14, fontWeight: 600, color: t.text.primary, lineHeight: 1.4, ...style }}>{children}</h3>;
}

export function Text({
  children, tone = "primary", size = "body", weight = "normal", style,
}: {
  children?: ReactNode;
  tone?: "primary" | "secondary" | "tertiary" | "quaternary";
  size?: "body" | "small";
  weight?: "normal" | "medium" | "semibold" | "bold";
  style?: CSSProperties;
}) {
  const t = useReportTheme();
  const color = t.text[tone];
  const fontSize = size === "small" ? 12 : 14;
  const fontWeight = { normal: 400, medium: 500, semibold: 600, bold: 700 }[weight];
  return <p style={{ margin: 0, color, fontSize, fontWeight, lineHeight: 1.5, ...style }}>{children}</p>;
}

export function Card({ children, style }: { children?: ReactNode; style?: CSSProperties }) {
  const t = useReportTheme();
  return (
    <div style={{
      border: `1px solid ${t.stroke.secondary}`,
      borderRadius: 8,
      background: t.bg.elevated,
      overflow: "hidden",
      ...style,
    }}>{children}</div>
  );
}

export function CardHeader({ children, trailing, style }: { children?: ReactNode; trailing?: ReactNode; style?: CSSProperties }) {
  const t = useReportTheme();
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      minHeight: 32, padding: "6px 12px",
      borderBottom: `1px solid ${t.stroke.tertiary}`,
      fontSize: 12, fontWeight: 500, color: t.text.secondary, ...style,
    }}>
      <span>{children}</span>
      {trailing}
    </div>
  );
}

export function CardBody({ children, style }: { children?: ReactNode; style?: CSSProperties }) {
  return <div style={{ padding: 12, ...style }}>{children}</div>;
}

export function Button({
  children, variant = "secondary", disabled, onClick, style,
}: {
  children?: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
}) {
  const t = useReportTheme();
  const base: CSSProperties = {
    display: "inline-flex", alignItems: "center", height: 24, padding: "0 10px",
    fontSize: 12, fontWeight: 500, borderRadius: 6, cursor: disabled ? "not-allowed" : "pointer",
    border: "1px solid transparent", opacity: disabled ? 0.5 : 1,
  };
  const variants: Record<string, CSSProperties> = {
    primary: { background: t.accent.control, color: t.text.onAccent, borderColor: t.accent.control },
    secondary: { background: t.fill.secondary, color: t.text.primary, borderColor: t.stroke.secondary },
    ghost: { background: "transparent", color: t.text.secondary, borderColor: "transparent" },
  };
  return (
    <button type="button" disabled={disabled} onClick={onClick}
      style={{ ...base, ...variants[variant], ...style }}>{children}</button>
  );
}

export function Pill({ children, active, onClick, style }: {
  children?: ReactNode; active?: boolean; onClick?: () => void; style?: CSSProperties;
}) {
  const t = useReportTheme();
  return (
    <button type="button" onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", height: 22, padding: "0 8px",
      fontSize: 11, borderRadius: 999, cursor: onClick ? "pointer" : "default",
      background: active ? t.fill.primary : t.fill.tertiary,
      color: t.text.secondary, border: `1px solid ${t.stroke.tertiary}`, ...style,
    }}>{children}</button>
  );
}

export function Stat({ value, label, tone, style }: {
  value: ReactNode; label: string;
  tone?: "success" | "danger" | "warning" | "info"; style?: CSSProperties;
}) {
  const t = useReportTheme();
  const color = tone ? toneColors[tone] : t.text.primary;
  return (
    <div style={style}>
      <div style={{ fontSize: 20, fontWeight: 600, color, fontVariantNumeric: "tabular-nums" }}>{value}</div>
      <div style={{ fontSize: 11, color: t.text.tertiary, marginTop: 2 }}>{label}</div>
    </div>
  );
}

export function Table({
  headers, rows, columnAlign, framed = true, style,
}: {
  headers: ReactNode[];
  rows: ReactNode[][];
  columnAlign?: Array<"left" | "center" | "right" | undefined>;
  framed?: boolean;
  style?: CSSProperties;
}) {
  const t = useReportTheme();
  return (
    <div style={{
      overflow: "auto",
      border: framed ? `1px solid ${t.stroke.secondary}` : undefined,
      borderRadius: framed ? 8 : undefined, ...style,
    }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} style={{
                textAlign: columnAlign?.[i] ?? "left",
                padding: "8px 10px", fontWeight: 500,
                color: t.text.secondary, borderBottom: `1px solid ${t.stroke.tertiary}`,
                background: t.fill.quaternary,
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              {headers.map((_, ci) => (
                <td key={ci} style={{
                  textAlign: columnAlign?.[ci] ?? "left",
                  padding: "8px 10px", color: t.text.primary,
                  borderBottom: `1px solid ${t.stroke.tertiary}`,
                }}>{row[ci] ?? ""}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
