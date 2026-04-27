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
        page: {
          bg: "#FAF7F2",
          secondary: "#F3EDE3",
        },
        card: {
          bg: "#FFFFFF",
        },
        text: {
          primary: "#1C1410",
          secondary: "#6B5C4E",
        },
        gamusa: {
          red: "#C0392B",
          "red-hover": "#A93226",
          "red-light": "#FDECEA",
          white: "#FDFCFB",
          border: "rgba(192, 57, 43, 0.15)",
        },
        muga: {
          gold: "#C9973A",
          "gold-light": "#F5E6C8",
          "gold-deep": "#9A6F28",
        },
        neutral: {
          "border-default": "rgba(28, 20, 16, 0.08)",
          "border-hover": "rgba(192, 57, 43, 0.2)",
          divider: "#E8DDD3",
          skeleton: "#EDE7DF",
          "skeleton-shimmer": "#F7F1EB",
        },
        semantic: {
          success: "#1E7E4B",
          warning: "#C9973A",
          destructive: "#C0392B",
          info: "#1A5276",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
        assamese: ["var(--font-noto-serif)", "serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(28,20,16,0.04), 0 4px 16px rgba(28,20,16,0.04)",
        "card-hover": "0 4px 24px rgba(192,57,43,0.08)",
      },
      backgroundImage: {
        "muga-sheen": "linear-gradient(135deg, #E8C96A 0%, #C9973A 50%, #9A6F28 100%)",
      },
      animation: {
        shimmer: "shimmer 1.5s infinite linear",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
