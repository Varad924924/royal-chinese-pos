import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        royalRed: {
          500: "#D32F2F",
          600: "#B71C1C",
          700: "#8A0808", // Header background
          800: "#5C0606",
        },
        royalGold: {
          400: "#FFD700", // Highlights & borders
          500: "#F1C40F",
          600: "#D4AC0D", // Action buttons
          700: "#B7950B",
        },
      },
    },
  },
  plugins: [],
};

export default config;