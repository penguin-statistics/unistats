import {
  createTheme,
  rem,
  Button,
  Card,
  Modal,
  Tabs,
  Badge,
  Alert,
  Paper,
  TextInput,
  PasswordInput,
} from "@mantine/core";

// Design System Colors
const colors = {
  // Backgrounds
  techGrayLight: "#EBEBEB",
  techGrayDark: "#222222",

  // Text & Icons
  primaryInk: "#2A2A2A",
  secondaryLabel: "#888888",
  inverseInk: "#FFFFFF",

  // Accents
  electricYellow: "#F7E929",
  growthGreen: "#A8E03F",

  // Utility
  separatorGray: "#CCCCCC",
};

// Color tuple type for Mantine
type ColorTuple = readonly [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
];

// Custom yellow palette for Mantine
const electricYellow: ColorTuple = [
  "#FFFEF0",
  "#FFFCDB",
  "#FFF9B8",
  "#FFF590",
  "#FBF05A",
  "#F7E929", // primary - index 5
  "#E0D324",
  "#C4B91E",
  "#A89E19",
  "#8C8414",
] as const;

// Custom gray palette matching design system
const techGray: ColorTuple = [
  "#FFFFFF",
  "#F5F5F5",
  "#EBEBEB", // light background - index 2
  "#CCCCCC", // separator - index 3
  "#999999",
  "#888888", // secondary label - index 5
  "#666666",
  "#444444",
  "#333333", // dark background - index 8
  "#222222", // darkest - index 9
] as const;

export const theme = createTheme({
  // Color configuration
  primaryColor: "electricYellow",
  colors: {
    electricYellow,
    techGray,
  },
  primaryShade: {
    light: 6,
    dark: 6
  },
  autoContrast: true,


  // No rounded corners - geometric brutalism
  defaultRadius: "sm",

  // Typography - clean, modern, neo-grotesque sans-serif
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans SC", "PingFang SC", sans-serif',
  headings: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans SC", "PingFang SC", sans-serif',
    fontWeight: "700",
  },

  // Spacing based on 8pt grid
  // spacing: {
  //   xs: rem(4),
  //   sm: rem(8),
  //   md: rem(16),
  //   lg: rem(24),
  //   xl: rem(32),
  // },

  // Other configurations
  black: colors.primaryInk,
  white: colors.inverseInk,
});

// Export colors for use in components
export { colors };
