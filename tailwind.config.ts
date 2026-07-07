import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          saffron: {
            50: "#fff9f2",
            100: "#ffedd4",
            500: "#ff671f", // Official Saffron
            600: "#e04e0b",
            700: "#b83700",
          },
          white: "#ffffff",
          green: {
            50: "#f0fdf4",
            100: "#dcfce7",
            500: "#046a38", // Official Leaf Green
            600: "#02522a",
            700: "#013b1f",
          },
          blue: {
            50: "#f0f4ff",
            100: "#d9e2ff",
            500: "#06038d", // Official Chakra Blue
            600: "#040266",
            700: "#020140",
            800: "#0d0e2e",
            900: "#08091a",
            950: "#04050d",
          }
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backdropFilter: {
        'none': 'none',
        'blur': 'blur(20px)',
      }
    },
  },
  plugins: [],
};
export default config;
