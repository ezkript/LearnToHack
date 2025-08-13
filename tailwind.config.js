/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy-blue': '#0f1419',
        'electric-blue': '#0066ff',
        'light-blue': '#1e3a8a',
        'dark-blue': '#1e293b',
        'accent-blue': '#3b82f6',
        'text-white': '#ffffff',
        'text-gray': '#94a3b8',
        'text-light': '#e2e8f0',
        'success-green': '#10b981',
        'warning-orange': '#f59e0b',
        'danger-red': '#ef4444',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'bg-gradient': 'linear-gradient(135deg, #0f1419 0%, #1e293b 100%)',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
