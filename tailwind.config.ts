import type { Config } from "tailwindcss";

// 색은 모두 semantic token (globals.css 의 CSS 변수) — 라이트/다크 자동 전환
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: token("background"),
        surface: token("surface"),
        muted: token("muted"),
        foreground: token("foreground"),
        secondary: token("secondary"),
        tertiary: token("tertiary"),
        border: { DEFAULT: token("border"), strong: token("border-strong") },
        primary: {
          DEFAULT: token("primary"),
          hover: token("primary-hover"),
          fg: token("primary-fg"),
          soft: token("primary-soft"),
          "soft-fg": token("primary-soft-fg"),
        },
        accent: { DEFAULT: token("accent"), soft: token("accent-soft") },
        success: { DEFAULT: token("success"), soft: token("success-soft") },
        danger: { DEFAULT: token("danger"), soft: token("danger-soft") },
        like: { DEFAULT: token("like"), soft: token("like-soft") },
      },
      fontFamily: {
        sans: ["Pretendard Variable", "Pretendard", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Noto Serif KR", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      zIndex: { dropdown: "10", nav: "30", overlay: "40", sheet: "50" },
      keyframes: {
        "fade-up": { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { "fade-up": "fade-up 400ms ease-out both" },
    },
  },
  plugins: [],
};

export default config;
