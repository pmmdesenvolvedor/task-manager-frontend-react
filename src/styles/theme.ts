export const theme = {
  colors: {
    bg: "var(--color-bg)",
    surface: "var(--color-surface)",
    surfaceHover: "var(--color-surfaceHover)",
    surfaceElevated: "var(--color-surfaceElevated)",
    border: "var(--color-border)",
    borderLight: "var(--color-borderLight)",

    primary: "var(--color-primary)",
    primaryHover: "var(--color-primaryHover)",
    primaryGlow: "var(--color-primaryGlow)",

    accent: "var(--color-accent)",
    accentGlow: "var(--color-accentGlow)",

    success: "var(--color-success)",
    successBg: "var(--color-successBg)",
    warning: "var(--color-warning)",
    warningBg: "var(--color-warningBg)",
    danger: "var(--color-danger)",
    dangerBg: "var(--color-dangerBg)",

    text: "var(--color-text)",
    textSecondary: "var(--color-textSecondary)",
    textMuted: "var(--color-textMuted)",
    textInverted: "var(--color-textInverted)",
  },

  gradients: {
    primary: "var(--gradient-primary)",
    surface: "var(--gradient-surface)",
    success: "var(--gradient-success)",
    danger: "var(--gradient-danger)",
    card: "var(--gradient-card)",
  },

  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    fontSizes: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
    },
    fontWeights: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
    lineHeights: {
      tight: 1.25,
      snug: 1.375,
      normal: 1.5,
      relaxed: 1.625,
    },
  },

  spacing: {
    "0": "0",
    "1": "0.25rem",
    "2": "0.5rem",
    "3": "0.75rem",
    "4": "1rem",
    "5": "1.25rem",
    "6": "1.5rem",
    "8": "2rem",
    "10": "2.5rem",
    "12": "3rem",
    "16": "4rem",
    "20": "5rem",
    "24": "6rem",
  },

  radii: {
    sm: "0.375rem",
    md: "0.625rem",
    lg: "0.875rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    full: "9999px",
  },

  shadows: {
    sm: "var(--shadow-sm)",
    md: "var(--shadow-md)",
    lg: "var(--shadow-lg)",
    glow: "var(--shadow-glow)",
    glowAccent: "var(--shadow-glowAccent)",
    glowSuccess: "var(--shadow-glowSuccess)",
    card: "var(--shadow-card)",
  },

  transitions: {
    fast: "0.15s ease",
    base: "0.25s ease",
    slow: "0.4s ease",
  },

  zIndex: {
    sidebar: 100,
    header: 90,
    modal: 200,
    toast: 300,
  },

  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
};

export type Theme = typeof theme;
export type ThemeColors = typeof theme.colors;
