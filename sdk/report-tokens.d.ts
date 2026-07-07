/**
 * Design tokens for `@erp/report-ui` (standalone; no UI framework dependency).
 */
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

export declare const reportPaletteDark: ReportPalette;
export declare const reportPaletteLight: ReportPalette;

export interface CategoryPalette {
  gray: string;
  purple: string;
  green: string;
  yellow: string;
  pink: string;
  blue: string;
  orange: string;
}

export declare const categoryPaletteDark: CategoryPalette;
export declare const categoryPaletteLight: CategoryPalette;

export declare const chartColorSequence: readonly string[];

export declare const reportTokens: ReportTokens;
export declare const reportTokensLight: ReportTokens;

export type ReportTokens = {
  bg: {
    editor: string;
    chrome: string;
    elevated: string;
  };
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    quaternary: string;
    link: string;
    onAccent: string;
  };
  stroke: {
    primary: string;
    secondary: string;
    tertiary: string;
    focused: string;
  };
  fill: {
    primary: string;
    secondary: string;
    tertiary: string;
    quaternary: string;
  };
  accent: {
    primary: string;
    control: string;
    controlHover: string;
  };
  category: CategoryPalette;
};

export declare const toneColors: Record<string, string>;
