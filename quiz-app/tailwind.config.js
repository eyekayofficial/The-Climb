/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        k8s: {
          blue: '#326CE5',
          dark: '#1a1f2e',
        },
        f5: {
          red: '#E4002B',
          dark: '#1a0a0e',
        },
      },
    },
  },
  plugins: [],
}
