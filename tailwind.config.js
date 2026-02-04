/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Exact FlowCV Palette
        flow: {
          blue: '#0062ff',
          'blue-hover': '#0052d6',
          bg: '#f8f9fa',
          sidebar: '#ffffff',
          border: '#eff1f3',
          text: '#1a1c1e',
          'text-muted': '#64748b',
          accent: '#ff4d4f', // Red for delete
          success: '#22c55e',
        }
      },
      boxShadow: {
        'flow-sm': '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.1)',
        'flow-md': '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
        'flow-lg': '0 10px 15px -3px rgba(0,0,0,0.05), 0 4px 6px -2px rgba(0,0,0,0.02)',
        'flow-xl': '0 20px 25px -5px rgba(0,0,0,0.05), 0 10px 10px -5px rgba(0,0,0,0.02)',
      },
      borderRadius: {
        'flow': '12px',
        'flow-lg': '20px',
        'flow-xl': '32px',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
