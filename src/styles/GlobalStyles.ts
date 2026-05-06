"use client";
import { createGlobalStyle } from "styled-components";
import { theme } from "./theme";

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  :root, [data-theme='dark'] {
    --color-bg: #0D0D14;
    --color-surface: #13131E;
    --color-surfaceHover: #1A1A2E;
    --color-surfaceElevated: #16162A;
    --color-border: #1E1E35;
    --color-borderLight: #252540;
    --color-primary: #6C63FF;
    --color-primaryHover: #7B74FF;
    --color-primaryGlow: rgba(108, 99, 255, 0.25);
    --color-accent: #00D4FF;
    --color-accentGlow: rgba(0, 212, 255, 0.20);
    --color-success: #00E5A0;
    --color-successBg: rgba(0, 229, 160, 0.10);
    --color-warning: #FFB800;
    --color-warningBg: rgba(255, 184, 0, 0.10);
    --color-danger: #FF4B6B;
    --color-dangerBg: rgba(255, 75, 107, 0.10);
    --color-text: #E2E8F0;
    --color-textSecondary: #94A3B8;
    --color-textMuted: #475569;
    --color-textInverted: #0D0D14;

    --gradient-primary: linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%);
    --gradient-surface: linear-gradient(135deg, #13131E 0%, #1A1A2E 100%);
    --gradient-success: linear-gradient(135deg, #00E5A0 0%, #00B8D4 100%);
    --gradient-danger: linear-gradient(135deg, #FF4B6B 0%, #FF8C42 100%);
    --gradient-card: linear-gradient(135deg, rgba(108,99,255,0.08) 0%, rgba(0,212,255,0.04) 100%);

    --shadow-sm: 0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2);
    --shadow-md: 0 4px 16px rgba(0,0,0,0.4);
    --shadow-lg: 0 10px 40px rgba(0,0,0,0.5);
    --shadow-glow: 0 0 20px rgba(108, 99, 255, 0.3);
    --shadow-glowAccent: 0 0 20px rgba(0, 212, 255, 0.3);
    --shadow-glowSuccess: 0 0 20px rgba(0, 229, 160, 0.3);
    --shadow-card: 0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04);
  }

  [data-theme='light'] {
    --color-bg: #F8FAFC;
    --color-surface: #FFFFFF;
    --color-surfaceHover: #F1F5F9;
    --color-surfaceElevated: #FFFFFF;
    --color-border: #E2E8F0;
    --color-borderLight: #CBD5E1;
    --color-primary: #6C63FF;
    --color-primaryHover: #5A52D5;
    --color-primaryGlow: rgba(108, 99, 255, 0.15);
    --color-accent: #00A9CC;
    --color-accentGlow: rgba(0, 169, 204, 0.15);
    --color-success: #10B981;
    --color-successBg: rgba(16, 185, 129, 0.10);
    --color-warning: #F59E0B;
    --color-warningBg: rgba(245, 158, 11, 0.10);
    --color-danger: #EF4444;
    --color-dangerBg: rgba(239, 68, 68, 0.10);
    --color-text: #0F172A;
    --color-textSecondary: #475569;
    --color-textMuted: #64748B;
    --color-textInverted: #FFFFFF;

    --gradient-primary: linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%);
    --gradient-surface: linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%);
    --gradient-success: linear-gradient(135deg, #10B981 0%, #059669 100%);
    --gradient-danger: linear-gradient(135deg, #EF4444 0%, #DC2626 100%);
    --gradient-card: linear-gradient(135deg, rgba(108,99,255,0.04) 0%, rgba(0,212,255,0.02) 100%);

    --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
    --shadow-md: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06);
    --shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05);
    --shadow-glow: 0 0 20px rgba(108, 99, 255, 0.2);
    --shadow-glowAccent: 0 0 20px rgba(0, 212, 255, 0.2);
    --shadow-glowSuccess: 0 0 20px rgba(16, 185, 129, 0.2);
    --shadow-card: 0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03);
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 16px;
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    font-family: ${theme.typography.fontFamily};
    background-color: ${theme.colors.bg};
    color: ${theme.colors.text};
    line-height: ${theme.typography.lineHeights.normal};
    min-height: 100vh;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    cursor: pointer;
    border: none;
    background: none;
    font-family: inherit;
  }

  input, textarea, select {
    font-family: inherit;
  }

  ul, ol {
    list-style: none;
  }

  img, svg {
    display: block;
  }

  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  ::-webkit-scrollbar-track {
    background: ${theme.colors.bg};
  }

  ::-webkit-scrollbar-thumb {
    background: ${theme.colors.border};
    border-radius: ${theme.radii.full};
    
    &:hover {
      background: ${theme.colors.borderLight};
    }
  }

  ::selection {
    background: ${theme.colors.primaryGlow};
    color: ${theme.colors.text};
  }
`;
