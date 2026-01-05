import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        game: {
          bg: '#87CEEB',
          bgGradient: '#E0F4FF',
          platform: '#2c2c2c',
          sweetSpot: '#ff4757',
        }
      },
    },
  },
  plugins: [],
} satisfies Config
