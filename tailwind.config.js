/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'mesh-primary': 'hsl(var(--mesh-primary, 221 83% 53%))',
        'mesh-secondary': 'hsl(var(--mesh-secondary, 160 84% 39%))',
        'device-online': '#22c55e'
      }
    }
  },
  plugins: []
}