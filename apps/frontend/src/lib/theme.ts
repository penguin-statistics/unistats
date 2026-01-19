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

  // No rounded corners - geometric brutalism
  defaultRadius: "xs",

  // Typography - clean, modern, neo-grotesque sans-serif
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans SC", "PingFang SC", sans-serif',
  headings: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans SC", "PingFang SC", sans-serif',
    fontWeight: "700",
  },

  // Spacing based on 8pt grid
  spacing: {
    xs: rem(4),
    sm: rem(8),
    md: rem(16),
    lg: rem(24),
    xl: rem(32),
  },

  // Other configurations
  black: colors.primaryInk,
  white: colors.inverseInk,

  // Component-specific overrides
  components: {
    Button: Button.extend({
      defaultProps: {
        fw: 600,
      },
      styles: (theme, props) => {
        // Stadium shape for primary buttons (fully rounded ends)
        const isStadium =
          props.variant === "filled" || props.variant === undefined;

        return {
          root: {
            borderRadius: isStadium ? rem(999) : rem(4),
            fontWeight: 600,
            transition: "all 150ms ease",
          },
        };
      },
      vars: (theme, props) => {
        if (props.variant === "filled" || props.variant === undefined) {
          return {
            root: {
              "--button-color": colors.primaryInk,
              "--button-hover": "#E0D324",
            },
          };
        }
        if (props.variant === "outline") {
          return {
            root: {
              "--button-bd": `1px solid ${colors.separatorGray}`,
              "--button-color": colors.primaryInk,
              "--button-bg": colors.techGrayLight,
              "--button-hover": "#E5E5E5",
            },
          };
        }
        if (props.variant === "subtle") {
          return {
            root: {
              "--button-color": colors.secondaryLabel,
              "--button-hover": colors.techGrayLight,
            },
          };
        }
        return { root: {} };
      },
    }),

    Card: Card.extend({
      defaultProps: {
        padding: "md",
        withBorder: true,
      },
      styles: {
        root: {
          backgroundColor: colors.techGrayLight,
          borderColor: colors.separatorGray,
          borderWidth: 1,
        },
      },
    }),

    Paper: Paper.extend({
      styles: {
        root: {
          backgroundColor: colors.techGrayLight,
          borderColor: colors.separatorGray,
        },
      },
    }),

    Modal: Modal.extend({
      styles: {
        header: {
          backgroundColor: colors.techGrayDark,
          color: colors.inverseInk,
          borderBottom: `1px solid ${colors.separatorGray}`,
        },
        title: {
          fontWeight: 700,
          color: colors.inverseInk,
        },
        close: {
          color: colors.inverseInk,
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.1)",
          },
        },
        content: {
          backgroundColor: colors.techGrayDark,
        },
        body: {
          backgroundColor: colors.techGrayDark,
          color: colors.inverseInk,
        },
      },
    }),

    Tabs: Tabs.extend({
      styles: {
        root: {},
        list: {
          borderBottom: `1px solid ${colors.separatorGray}`,
        },
        tab: {
          fontWeight: 600,
          color: colors.secondaryLabel,
          borderBottom: "2px solid transparent",
          "&[data-active]": {
            color: colors.primaryInk,
            borderBottomColor: colors.electricYellow,
            backgroundColor: "transparent",
          },
          "&:hover": {
            backgroundColor: "transparent",
            color: colors.primaryInk,
          },
        },
      },
    }),

    Badge: Badge.extend({
      styles: (theme, props) => ({
        root: {
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        },
      }),
    }),

    Alert: Alert.extend({
      styles: {
        root: {
          borderWidth: 1,
        },
      },
    }),

    TextInput: TextInput.extend({
      styles: {
        input: {
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          borderColor: colors.separatorGray,
          color: colors.inverseInk,
          "&::placeholder": {
            color: colors.secondaryLabel,
          },
          "&:focus": {
            borderColor: colors.electricYellow,
          },
        },
        label: {
          color: colors.inverseInk,
          fontWeight: 500,
        },
      },
    }),

    PasswordInput: PasswordInput.extend({
      styles: {
        input: {
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          borderColor: colors.separatorGray,
          color: colors.inverseInk,
          "&:focus-within": {
            borderColor: colors.electricYellow,
          },
        },
        innerInput: {
          color: colors.inverseInk,
          "&::placeholder": {
            color: colors.secondaryLabel,
          },
        },
        label: {
          color: colors.inverseInk,
          fontWeight: 500,
        },
        visibilityToggle: {
          color: colors.secondaryLabel,
          "&:hover": {
            backgroundColor: "transparent",
            color: colors.inverseInk,
          },
        },
      },
    }),
  },
});

// Export colors for use in components
export { colors };
