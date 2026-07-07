import { createContext, useContext, useMemo, type ReactNode } from "react";
import {
  reportPaletteDark,
  reportPaletteLight,
  reportTokens,
  reportTokensLight,
  type ReportHostTheme,
  type ReportMode,
} from "./tokens";

const ReportThemeContext = createContext<ReportHostTheme | null>(null);

export function ReportThemeProvider({
  mode = "light",
  children,
}: {
  mode?: ReportMode;
  children: ReactNode;
}) {
  const theme = useMemo<ReportHostTheme>(() => {
    const palette = mode === "dark" ? reportPaletteDark : reportPaletteLight;
    const tokens = mode === "dark" ? reportTokens : reportTokensLight;
    return { kind: mode, ...tokens, tokens, palette };
  }, [mode]);

  return (
    <ReportThemeContext.Provider value={theme}>{children}</ReportThemeContext.Provider>
  );
}

export function useReportTheme(): ReportHostTheme {
  const theme = useContext(ReportThemeContext);
  if (!theme) {
    return {
      kind: "light",
      ...reportTokensLight,
      tokens: reportTokensLight,
      palette: reportPaletteLight,
    };
  }
  return theme;
}
