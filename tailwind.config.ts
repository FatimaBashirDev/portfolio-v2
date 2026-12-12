import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        page: "#0B0B0E",
        card: "#121216",
        line: "#1E1E26",
        muted: "#8A8F9C",
        accent: "#2B4BFF",
        "tag-ai": "#2DD4BF",
        "tag-sales": "#F59E0B",
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "ui-sans-system", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "btn-gradient": "linear-gradient(135deg, #3B3BFF 0%, #7B2FFF 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out both",
        "spin-slow": "spin-slow 18s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
