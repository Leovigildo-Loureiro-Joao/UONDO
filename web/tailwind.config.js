/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode:"class",
  theme: {
    extend: {
      colors: {
        sage: '#6F8373',
        offwhite: '#F4F5F2',
        steel: '#8C928D',
        forest: '#252A27',
        carbon: '#111412',
        other: '#2F343A',
        carbonlight: '#626A54',

        // Mantidos do projeto (ajustados para harmonizar com a nova paleta)
        ink: '#252A27',
        muted: '#6F8373',
        line: 'rgba(37, 42, 39, 0.12)',
        surface: 'rgba(244, 245, 242, 0.88)',
        brand: {
          50: '#f4f5f2',
          100: '#e2e6e3',
          200: '#c4cdc6',
          500: '#6F8373',
          700: '#252A27',
        },
        gold: '#efc45e',
      },
      fontFamily: {
        body: ['ROBOTO', 'sans-serif'],
        display: ['ROBOTO', 'serif'],
      },
      boxShadow: {
        soft: '0 1.6rem 4rem rgba(37, 42, 39, 0.14)',
        lift: '0 1rem 2rem rgba(37, 42, 39, 0.1)',
      },
      backgroundImage: {
        'uondo-shell':
          'radial-gradient(circle at top left, rgba(111, 131, 115, 0.15), transparent 25%), radial-gradient(circle at 84% 12%, rgba(140, 146, 141, 0.12), transparent 18%), linear-gradient(135deg, #F4F5F2 0%, #e8ebe9 48%, #dde2de 100%)',
      },
    },
  },
  plugins: [],
}