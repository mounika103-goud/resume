/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        void: "#090E1A",
        obsidian: "#0C1322",
        surface: "#0F172A",
        "surface-elevated": "#152036",
        coral: {
          DEFAULT: "#3B82F6",
          bright: "#60A5FA",
          deep: "#1D4ED8",
        },
        amberwarm: {
          DEFAULT: "#38BDF8",
          soft: "#93C5FD",
        },
        ink: {
          DEFAULT: "#F1F5F9",
          secondary: "#94A3B8",
          muted: "#64748B",
        },
        hairline: "rgba(226, 232, 240, 0.09)",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        serif: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        ember: "0 18px 50px -18px rgba(59, 130, 246, 0.32)",
        "card-dark": "0 24px 64px -24px rgba(2, 6, 23, 0.85)",
        pill: "0 12px 36px -8px rgba(2, 6, 23, 0.72), 0 0 0 1px rgba(226, 232, 240, 0.09)",
      },
      backgroundImage: {
        "ember-gradient": "linear-gradient(135deg, #2563EB 0%, #3B82F6 55%, #0EA5E9 100%)",
        "surface-gradient": "linear-gradient(180deg, rgba(18, 28, 48, 0.86) 0%, rgba(12, 19, 34, 0.96) 100%)",
      },
    },
  },
  plugins: [],
};
