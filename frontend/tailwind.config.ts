import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.ts",
    "./lib/**/*.ts",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Playfair Display", "serif"],
      },
      colors: {
        white: "#f0ece4",
        bg: "#050505",
        surface: "#0f0f12",
        card: "#141418",
        border: "rgba(240, 236, 228, 0.07)",
        accent: {
          DEFAULT: "#b91c1c",
          strong: "#991b1b",
          soft: "rgba(185, 28, 28, 0.14)",
          glow: "rgba(185, 28, 28, 0.22)",
        },
        text: {
          main: "#f0ece4",
          muted: "#9a9590",
          soft: "#6b6560",
        },
      },
      backgroundImage: {
        "gradient-amber":
          "linear-gradient(135deg, #fee2e2 0%, #b91c1c 38%, #991b1b 68%, #fecaca 100%)",
        "gradient-warm":
          "linear-gradient(135deg, #b91c1c 0%, #991b1b 50%, #7f1d1d 100%)",
        "gradient-card":
          "linear-gradient(180deg, rgba(24,24,26,0.88), rgba(16,16,18,0.85))",
      },
      animation: {
        float: "ember-float 4.2s ease-in-out infinite",
        "pulse-glow": "ember-pulse 2.2s ease-in-out infinite",
        "fade-up": "fade-up 0.5s ease both",
        shimmer: "shimmer 1.5s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2s ease-out infinite",
        "spin-slow": "subtle-rotate 12s linear infinite",
      },
      keyframes: {
        "ember-float": {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "ember-pulse": {
          "0%,100%": { opacity: "0.65", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-ring": {
          "0%": { boxShadow: "0 0 0 0 rgba(185,28,28,0.4)" },
          "70%": { boxShadow: "0 0 0 12px rgba(185,28,28,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(185,28,28,0)" },
        },
        "subtle-rotate": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
