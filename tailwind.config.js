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
        display: ["var(--font-syne)", "var(--font-grotesk)", "sans-serif"],
        grotesk: ["var(--font-grotesk)", "var(--font-jakarta)", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        "surface-elevated": "var(--bg-elevated)",
        forest: "var(--bg-forest)",
        ink: "var(--text-primary)",
        "ink-secondary": "var(--text-secondary)",
        "ink-muted": "var(--text-muted)",
        lime: "var(--accent-lime)",
        gold: "var(--gold-primary)",
        "gold-bright": "var(--gold-bright)",
        "gold-soft": "var(--gold-soft)",
        "slate-glow": "var(--slate-accent)",
        /* Backward-compatible semantic aliases */
        ice: "var(--gold-primary)",
        "ice-bright": "var(--gold-bright)",
        "ice-soft": "var(--gold-soft)",
        mint: "var(--accent-sage)",
      },
      borderColor: {
        hairline: "var(--border-subtle)",
        strong: "var(--border-strong)",
      },
      boxShadow: {
        glass: "var(--shadow-glass)",
        gold: "var(--shadow-gold)",
        ice: "var(--shadow-gold)",
      },
    },
  },
  plugins: [],
};
