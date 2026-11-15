/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "dark-900": '#0f172a',
        "dark-800": '#1e293b',
        "dark-700": '#334155',
        primary: {
          cyan: '#22d3ee',
          purple: '#a855f7',
        }
      }
    },
  },
  plugins: [],
}
