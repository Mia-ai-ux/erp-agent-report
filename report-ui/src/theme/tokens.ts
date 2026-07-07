export type ReportMode = "light" | "dark";

export interface ReportPalette {
  foreground: string;
  foregroundSecondary: string;
  foregroundTertiary: string;
  foregroundQuaternary: string;
  editor: string;
  chrome: string;
  elevated: string;
  fillPrimary: string;
  fillSecondary: string;
  fillTertiary: string;
  fillQuaternary: string;
  strokePrimary: string;
  strokeSecondary: string;
  strokeTertiary: string;
  strokeFocused: string;
  accent: string;
  buttonBackground: string;
  buttonForeground: string;
  buttonHoverBackground: string;
  link: string;
}

export const reportPaletteDark = {
  foreground: "#E4E4E4EB",
  foregroundSecondary: "#E4E4E48D",
  foregroundTertiary: "#E4E4E45E",
  foregroundQuaternary: "#E4E4E442",
  editor: "#181818",
  chrome: "#141414",
  elevated: "#181818",
  fillPrimary: "#E4E4E430",
  fillSecondary: "#E4E4E41E",
  fillTertiary: "#E4E4E411",
  fillQuaternary: "#E4E4E40A",
  strokePrimary: "#E4E4E433",
  strokeSecondary: "#E4E4E41F",
  strokeTertiary: "#E4E4E414",
  strokeFocused: "#E4E4E4",
  accent: "#599CE7",
  buttonBackground: "#599CE7",
  buttonForeground: "#191c22",
  buttonHoverBackground: "#6AABE9",
  link: "#87c3ff",
} as const satisfies ReportPalette;

export const reportPaletteLight = {
  foreground: "#141414F0",
  foregroundSecondary: "#141414BD",
  foregroundTertiary: "#1414148A",
  foregroundQuaternary: "#1414145C",
  editor: "#FCFCFC",
  chrome: "#F8F8F8",
  elevated: "#FCFCFC",
  fillPrimary: "#14141433",
  fillSecondary: "#14141424",
  fillTertiary: "#14141414",
  fillQuaternary: "#1414140F",
  strokePrimary: "#14141433",
  strokeSecondary: "#1414141F",
  strokeTertiary: "#14141414",
  strokeFocused: "#3685BF",
  accent: "#3685BF",
  buttonBackground: "#3685BF",
  buttonForeground: "#FCFCFC",
  buttonHoverBackground: "#2E76AB",
  link: "#3685BF",
} as const satisfies ReportPalette;

export const categoryPaletteDark = {
  gray: "#E4E4E48A",
  purple: "#9386F2",
  green: "#3FA266",
  yellow: "#F1B467",
  pink: "#B48EAD",
  blue: "#7BAFE9",
  orange: "#D08770",
} as const;

export const categoryPaletteLight = {
  gray: "#1414148A",
  purple: "#7754D9",
  green: "#1F8A65",
  yellow: "#C08532",
  pink: "#B8448B",
  blue: "#3685BF",
  orange: "#DB704B",
} as const;

export type CategoryPalette = {
  gray: string;
  purple: string;
  green: string;
  yellow: string;
  pink: string;
  blue: string;
  orange: string;
};

export const chartColorSequence = [
  "#1F8A65E8",
  "#70B0D8E0",
  "#5A6CC0F0",
  "#F0A040E0",
  "#C06028E0",
  "#E8C030E0",
  "#C85898E0",
  "#F0A088E0",
  "#7B64B8F0",
  "#7DCAB0E0",
  "#8888A8E0",
  "#2A9A8AE0",
] as const;

function buildTokens(palette: ReportPalette, category: CategoryPalette) {
  return {
    bg: {
      editor: palette.editor,
      chrome: palette.chrome,
      elevated: palette.elevated,
    },
    text: {
      primary: palette.foreground,
      secondary: palette.foregroundSecondary,
      tertiary: palette.foregroundTertiary,
      quaternary: palette.foregroundQuaternary,
      link: palette.link,
      onAccent: palette.buttonForeground,
    },
    stroke: {
      primary: palette.strokePrimary,
      secondary: palette.strokeSecondary,
      tertiary: palette.strokeTertiary,
      focused: palette.strokeFocused,
    },
    fill: {
      primary: palette.fillPrimary,
      secondary: palette.fillSecondary,
      tertiary: palette.fillTertiary,
      quaternary: palette.fillQuaternary,
    },
    accent: {
      primary: palette.accent,
      control: palette.buttonBackground,
      controlHover: palette.buttonHoverBackground,
    },
    category,
  } as const;
}

export const reportTokens = buildTokens(reportPaletteDark, categoryPaletteDark);
export const reportTokensLight = buildTokens(reportPaletteLight, categoryPaletteLight);

export type ReportTokens = ReturnType<typeof buildTokens>;

export interface ReportHostTheme extends ReportTokens {
  readonly kind: ReportMode;
  readonly tokens: ReportTokens;
  readonly palette: ReportPalette;
}

export const toneColors: Record<string, string> = {
  success: "#1F8A65E8",
  danger: "#C04848E0",
  warning: "#F0A040E0",
  info: "#70B0D8E0",
  neutral: "#8888A8E0",
};
