/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "hsl(var(--paper))",
        "paper-2": "hsl(var(--paper-2))",
        ink: "hsl(var(--ink))",
        "ink-2": "hsl(var(--ink-2))",
        "ink-3": "hsl(var(--ink-3))",
        line: "hsl(var(--line))",
        "line-2": "hsl(var(--line-2))",
        accent: "hsl(var(--accent))",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "SF Pro Text", "Segoe UI", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        // Editorial display scale
        "display-lg": ["clamp(2.75rem, 6vw, 5.25rem)", { lineHeight: "1.0", letterSpacing: "-0.03em" }],
        "display": ["clamp(2.25rem, 4.5vw, 3.75rem)", { lineHeight: "1.03", letterSpacing: "-0.025em" }],
        "title": ["clamp(1.6rem, 2.6vw, 2.25rem)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
      },
      spacing: {
        // 8-point system extensions
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
        38: "9.5rem",
      },
      maxWidth: {
        prose: "42rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
