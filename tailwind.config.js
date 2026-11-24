/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-grotesk)", "var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        "surface-elevated": "var(--bg-elevated)",
        ink: "var(--text-primary)",
        "ink-secondary": "var(--text-secondary)",
        "ink-muted": "var(--text-muted)",
        ice: "var(--ice-primary)",
        "ice-bright": "var(--ice-bright)",
        "ice-soft": "var(--ice-soft)",
        mint: "var(--ice-mint)",
      },
      borderColor: {
        hairline: "var(--border-subtle)",
        strong: "var(--border-strong)",
      },
      boxShadow: {
        glass: "var(--shadow-glass)",
        ice: "var(--shadow-ice)",
      },
    },
  },
  plugins: [],
};
