import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          1: "#0d0d0f",
          2: "#141417",
          3: "#1a1a1f",
          4: "#222228",
        },
        accent: {
          DEFAULT: "#7c6aff",
          2: "#a78bfa",
          3: "#c4b5fd",
        },
        brand: {
          teal: "#06d6a0",
          pink: "#f471b5",
          amber: "#fbbf24",
        },
      },
      gridTemplateColumns: {
        "12": "repeat(12, minmax(0, 1fr))",
      },
    },
  },
  plugins: [],
};

export default config;
