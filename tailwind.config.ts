import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        obsidian: "var(--obsidian)",
        graphite: "var(--graphite)",
        charcoal: "var(--charcoal)",
        concrete: {
          light: "var(--concrete-light)",
          DEFAULT: "var(--concrete)",
          dark: "var(--concrete-dark)",
        },
        offwhite: "var(--offwhite)",
        gold: {
          muted: "var(--gold-muted)",
          DEFAULT: "var(--gold)",
          light: "var(--gold-light)",
          glow: "rgba(200, 169, 107, 0.15)",
        },
        sigma: {
          border: "var(--sigma-border)",
          "border-subtle": "var(--sigma-border-subtle)",
          "border-active": "rgba(200, 169, 107, 0.4)",
          surface: "var(--sigma-surface)",
          "surface-elevated": "var(--sigma-surface-elevated)",
          panel: "var(--sigma-panel)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "sans-serif"],
        mono: ["var(--font-geist-mono)", "JetBrains Mono", "monospace"],
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
        widest: "0.2em",
        mega: "0.3em",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 20s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "scanline": "scanline 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%": { opacity: "0.4" },
          "100%": { opacity: "0.8" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(1000%)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
