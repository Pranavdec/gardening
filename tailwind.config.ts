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
        forest: {
          deep: "#0C381E",
          mid: "#1A5230",
        },
        leaf: {
          DEFAULT: "#3A7D44",
          light: "#6BBF7A",
        },
        cream: {
          DEFAULT: "#F4F6F0",
          dark: "#E8EDE0",
        },
        gold: "#C4873A",
        muted: "#5a6650",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px rgba(12, 56, 30, 0.08)",
        "card-hover": "0 8px 28px rgba(58, 125, 68, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
