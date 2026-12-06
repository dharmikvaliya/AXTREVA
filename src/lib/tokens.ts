export const designTokens = {
  colors: {
    bgPrimary: "#FFFFFF",
    bgSecondary: "#F5F8FC",
    textPrimary: "#0B1020",
    textSecondary: "#526176",
    accentBlue: "#3B82F6",
    accentCyan: "#36D6E8",
    border: "#E5EAF2",
  },
  typography: {
    display: "Space Grotesk",
    body: "Inter",
    mono: "JetBrains Mono",
  },
  spacing: {
    sectionY: "py-20 md:py-28",
    containerMax: "max-w-7xl mx-auto px-5 sm:px-6 lg:px-8",
  },
  radius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
  },
  shadows: {
    subtle: "0 1px 2px rgba(11, 16, 32, 0.04)",
    card: "0 4px 20px -2px rgba(11, 16, 32, 0.05), 0 1px 3px rgba(11, 16, 32, 0.04)",
    elevated: "0 16px 40px -12px rgba(11, 16, 32, 0.1)",
  },
  motion: {
    easeOut: [0.22, 1, 0.36, 1] as const,
    fast: 0.16,
    normal: 0.28,
    slow: 0.42,
  },
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1536,
  },
} as const;
