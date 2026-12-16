/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0D12',
        surface: '#141821',
        'surface-elevated': '#1B212E',
        crimson: '#E23636',
        'crimson-dark': '#B82323',
        gold: '#F0B90B',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'crimson-glow': '0 0 24px -4px rgba(226, 54, 54, 0.35)',
        'gold-glow': '0 0 20px -4px rgba(240, 185, 11, 0.35)',
      },
    },
  },
  plugins: [],
};
