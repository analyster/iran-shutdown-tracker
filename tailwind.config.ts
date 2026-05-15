import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0f0f0f',
        card: '#1a1a1a',
        highlight: '#222222',
        primary: '#f5f5f5',
        secondary: '#c0c0c0',
        muted: '#888888',
        border: '#2e2e2e',
        red: '#ff4545',
        amber: '#ffb347',
        blue: '#5ba3ff',
      },
      fontFamily: {
        sans: ['YekanBakh', 'Vazirmatn', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
