import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#070707",
        "bg-secondary": "#101010",
        card: "#171717",
        walnut: "#5D3B29",
        leather: "#3C261C",
        bronze: "#B38752",
        "warm-white": "#F6F4F1",
        "text-gray": "#B7B7B7",
        accent: "#C49A6C",
        "hover-bronze": "#E5B97E",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        utility: ["var(--font-utility)"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      maxWidth: {
        content: "1440px",
      },
    },
  },
  plugins: [],
};
export default config;
