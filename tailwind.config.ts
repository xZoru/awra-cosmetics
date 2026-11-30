import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bur: "#570B32", plum: "#350020", berry: "#913461", blush: "#EBD5E3", ivory: "#FBF5F7", dusty: "#D9BFCF" },
      fontFamily: { serif: ["var(--font-serif)", "Didot", "Georgia", "serif"], sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
