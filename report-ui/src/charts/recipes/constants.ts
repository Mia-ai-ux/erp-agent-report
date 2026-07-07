/** Income-group colors for scatter plot recipes. */
export const incomeGroupColors = {
  High: "#70B0D8E0",
  "Upper-middle": "#1F8A65E8",
  "Lower-middle": "#F0A040E0",
  Low: "#C04848E0",
} as const;

export type IncomeGroup = keyof typeof incomeGroupColors;

/** Default country accent colors for pyramid comparison grids */
export const defaultPyramidCountryColors = [
  "#C04848E0",
  "#F0A040E0",
  "#70B0D8E0",
  "#5A6CC0F0",
  "#1F8A65E8",
  "#C85898E0",
] as const;

/** Default row colors for dividend timeline */
export const defaultDividendTimelineColors = [
  "#C04848E0",
  "#F0A040E0",
  "#5A6CC0F0",
  "#1F8A65E8",
  "#C85898E0",
  "#70B0D8E0",
] as const;

export const DEFAULT_AGE_GROUPS = [
  "0-4", "5-9", "10-14", "15-19", "20-24", "25-29", "30-34", "35-39",
  "40-44", "45-49", "50-54", "55-59", "60-64", "65-69", "70-74", "75-79",
  "80-84", "85+",
] as const;
