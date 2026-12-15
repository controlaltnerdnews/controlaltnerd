import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#FFD400", dark: "#E6B800", light: "#FFE45C" },
        ink: "#0A0A0A",
        smoke: "#F4F4F5",
      },
      fontFamily: {
        display: ["Arial Black", "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      boxShadow: { hard: "6px 6px 0 #0A0A0A" },
    },
  },
  plugins: [],
};
export default config;
