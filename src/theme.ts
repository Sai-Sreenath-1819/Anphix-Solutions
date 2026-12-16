
import { createTheme } from "@mui/material/styles";

export const brandColors = {
  navy: "#0B1628",
  navyLight: "#24374D",
  navyDark: "#07111F",
  teal: "#0D9488",
  tealDark: "#0F766E",
  tealLight: "#14B8A6",
  white: "#FFFFFF",
  offWhite: "#F8FAFC",
  text: "#14283F",
  muted: "#475569",
  border: "#E2E8F0",
};

const headingFont =
  '"Plus Jakarta Sans", "Inter", Arial, sans-serif';

const bodyFont =
  '"Inter", "Segoe UI", Arial, sans-serif';

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: brandColors.navy,
      light: brandColors.navyLight,
      dark: brandColors.navyDark,
      contrastText: brandColors.white,
    },

    secondary: {
      main: brandColors.teal,
      light: brandColors.tealLight,
      dark: brandColors.tealDark,
      contrastText: brandColors.navy,
    },

    background: {
      default: brandColors.offWhite,
      paper: brandColors.white,
    },

    text: {
      primary: brandColors.text,
      secondary: brandColors.muted,
    },

    divider: brandColors.border,

    success: {
      main: "#15803D",
    },

    warning: {
      main: "#B45309",
    },

    error: {
      main: "#B91C1C",
    },
  },

  typography: {
    fontFamily: bodyFont,

    h1: {
      fontFamily: headingFont,
      fontSize: "clamp(2.5rem, 5vw, 4.25rem)",
      fontWeight: 800,
      lineHeight: 1.12,
      letterSpacing: "-0.035em",
    },

    h2: {
      fontFamily: headingFont,
      fontSize: "clamp(2rem, 4vw, 3rem)",
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: "-0.025em",
    },

    h3: {
      fontFamily: headingFont,
      fontSize: "clamp(1.65rem, 3vw, 2.25rem)",
      fontWeight: 700,
      lineHeight: 1.25,
    },

    h4: {
      fontFamily: headingFont,
      fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)",
      fontWeight: 700,
      lineHeight: 1.35,
    },

    h5: {
      fontFamily: headingFont,
      fontSize: "1.25rem",
      fontWeight: 700,
    },

    h6: {
      fontFamily: headingFont,
      fontSize: "1.125rem",
      fontWeight: 600,
    },

    body1: {
      fontSize: "1rem",
      lineHeight: 1.75,
    },

    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.65,
    },

    button: {
      fontWeight: 600,
      textTransform: "none",
      letterSpacing: "0.01em",
    },
  },

  shape: {
    borderRadius: 12,
  },

  spacing: 8,

  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },

      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "10px 22px",
          fontWeight: 600,
          textTransform: "none",
          transition: "background-color 0.2s ease",

          "&.Mui-focusVisible": {
            outline: "2px solid currentColor",
            outlineOffset: "3px",
          },

          "&.nav-link": {
            position: "relative",
          },

          "&.nav-link::after": {
            content: '""',
            position: "absolute",
            width: "0%",
            height: "2px",
            bottom: 4,
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: brandColors.teal,
            transition: "width 0.2s ease",
          },

          "&.nav-link:hover::after": {
            width: "60%",
          },

          "&.active-nav": {
            color: brandColors.teal,
            fontWeight: 700,
          },

          "&.active-nav::after": {
            width: "60%",
          },
        },

        containedPrimary: {
          backgroundColor: brandColors.navy,
          color: brandColors.white,

          "&:hover": {
            backgroundColor: brandColors.navyLight,
          },
        },

        containedSecondary: {
          backgroundColor: brandColors.tealDark,
          color: brandColors.white,

          "&:hover": {
            backgroundColor: "#115E59",
          },
        },

        outlinedSecondary: {
          color: brandColors.tealDark,
          borderColor: brandColors.tealDark,
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: `1px solid ${brandColors.border}`,
          boxShadow: "0 4px 20px rgba(11, 22, 40, 0.06)",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 8,
        },
      },
    },

    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          backgroundColor: brandColors.offWhite,
          color: brandColors.text,
        },

        "*": {
          boxSizing: "border-box",
        },

        "::selection": {
          backgroundColor: brandColors.tealDark,
          color: brandColors.white,
        },

        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            animationDuration: "0.01ms !important",
            animationIterationCount: "1 !important",
            transitionDuration: "0.01ms !important",
            scrollBehavior: "auto !important",
          },
        },
      },
    },
  },
});

export default theme;
