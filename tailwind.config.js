/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        night: '#0a1330',
        deep: '#0b1a40',
        navy: '#13286b',
        royal: '#1e4bd2',
        glow: '#3d6dff',
        ice: '#9eeaff',
        pale: '#cfe0ff',
      },
      fontFamily: {
        display: ['"Josefin Sans"', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
        arcade: ['"Press Start 2P"', 'monospace'],
      },
      boxShadow: {
        glow: 'var(--glow)',
        'glow-lg': 'var(--glow-lg)',
      },
    },
  },
}
