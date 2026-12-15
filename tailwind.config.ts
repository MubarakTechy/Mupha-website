import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: "#F8F6F0", deep: "#EFEBE0" },
        graphite: { DEFAULT: "#2E2E2E", soft: "#3A3A3A" },
        warmred: { DEFAULT: "#D94B35", dark: "#B93A26" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.035em" },
      maxWidth: { site: "88rem" },
    },
  },
  plugins: [],
};
export default config;
