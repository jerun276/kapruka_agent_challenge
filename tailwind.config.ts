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
        brand: {
          DEFAULT: "#402970",
          deep: "#2d1d50",
          soft: "#f7f5fa",
        },
        accent: {
          DEFAULT: "#f8da08",
          hover: "#e6ca00",
        },
        ink: {
          DEFAULT: "#1c1c1c",
          soft: "#5f5f5f",
        },
        line: "#e3e1ea",
      },
      borderRadius: {
        neumorphic: "16px",
      },
      boxShadow: {
        "neu-flat": "6px 6px 12px #d1cfd8, -6px -6px 12px #ffffff",
        "neu-pressed": "inset 4px 4px 8px #d1cfd8, inset -4px -4px 8px #ffffff",
        "neu-button": "4px 4px 8px #d1cfd8, -4px -4px 8px #ffffff",
        "glass": "0 8px 32px rgba(64, 41, 112, 0.1)",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
