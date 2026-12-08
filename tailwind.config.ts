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
        beat: {
          maroon: {
            DEFAULT: "#5C1D24",
            light: "#782831",
            dark: "#45141A",
          },
          gold: {
            DEFAULT: "#C29B38",
            light: "#D8B452",
            dark: "#A38027",
          },
          canvas: "#FAF8F4",
          parchment: "#FBF6EC",
          card: "#FFFFFF",
          ink: "#231416",
          cocoa: "#5C4B4D",
          muted: "#8A797B",
          border: "#E7DFD5",
          pillar: {
            onboarding: "#D96B43",
            communication: "#E5A93C",
            technical: "#9E333E",
            culture: "#7A3B5E",
            leadership: "#2E7D5B",
          },
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
        serif: [
          "var(--font-serif)",
          "Georgia",
          "Cambria",
          '"Times New Roman"',
          "Times",
          "serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
