import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#080B14",
        surface: "#0F1420",
        "surface-2": "#141B2B",
        primary: {
          DEFAULT: "#2563EB",
          hover: "#1D4ED8",
        },
        accent: {
          DEFAULT: "#F59E0B",
          hover: "#D97706",
        },
        success: "#10B981",
        danger: "#EF4444",
        foreground: "#F8FAFC",
        muted: "#94A3B8",
        border: "#1E2A3B",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(32px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(245, 158, 11, 0.45)" },
          "50%": { boxShadow: "0 0 0 14px rgba(245, 158, 11, 0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-slow": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "border-glow": {
          "0%, 100%": { borderColor: "rgba(37, 99, 235, 0.3)" },
          "50%": { borderColor: "rgba(245, 158, 11, 0.5)" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1) translate(0, 0)" },
          "50%": { transform: "scale(1.12) translate(-1.5%, -1%)" },
          "100%": { transform: "scale(1.06) translate(1%, 0.5%)" },
        },
        "slide-up-fade": {
          "0%": { opacity: "0", transform: "translateY(60px) scale(0.96)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "zoom-in-slow": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.15)" },
        },
        "reveal-mask": {
          "0%": { clipPath: "inset(100% 0 0 0)" },
          "100%": { clipPath: "inset(0 0 0 0)" },
        },
        "tilt-shine": {
          "0%": { transform: "translateX(-100%) skewX(-15deg)" },
          "100%": { transform: "translateX(200%) skewX(-15deg)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out forwards",
        "fade-in-up": "fade-in-up 0.8s ease-out forwards",
        "pulse-glow": "pulse-glow 2.5s infinite",
        marquee: "marquee 35s linear infinite",
        "marquee-slow": "marquee-slow 55s linear infinite",
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "gradient-shift": "gradient-shift 6s ease infinite",
        "scale-in": "scale-in 0.5s ease-out forwards",
        "border-glow": "border-glow 3s ease-in-out infinite",
        "ken-burns": "ken-burns 22s ease-in-out infinite alternate",
        "slide-up-fade": "slide-up-fade 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "zoom-in-slow": "zoom-in-slow 8s ease-out forwards",
        "reveal-mask": "reveal-mask 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "tilt-shine": "tilt-shine 1.2s ease-in-out",
      },
      backgroundSize: {
        "300%": "300% 300%",
      },
    },
  },
  plugins: [],
};

export default config;
