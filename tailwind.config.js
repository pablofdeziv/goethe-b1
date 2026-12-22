/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Amarillo de las señales de senderismo suizas: lo siguiente que toca y el verbo conjugado.
        sign: '#ffce00',
        ink: '#15181c',
        // 50–500: amarillos de fondo y borde. 600–800: tinta para botones y enlaces (ver .dark en index.css).
        brand: {
          50: '#fff8dc',
          100: '#ffefad',
          200: '#ffe26b',
          300: '#ffd633',
          400: '#ffce00',
          500: '#ffce00',
          600: '#15181c',
          700: '#2f363b',
          800: '#15181c',
          900: '#4a3c00',
          950: '#2e2600'
        },
        slate: {
          50: '#f3f5f4',
          100: '#e6ebe8',
          200: '#d3d9d6',
          300: '#b4bdb9',
          400: '#666e75',
          500: '#535b62',
          600: '#464e55',
          700: '#3a4248',
          800: '#2a3136',
          900: '#1b2024',
          950: '#12161a'
        },
        emerald: {
          50: '#e2f0e8',
          100: '#cfe6d9',
          200: '#a9d2bb',
          500: '#22825a',
          600: '#17613f',
          700: '#17613f',
          800: '#124d32'
        },
        rose: {
          50: '#fbe9eb',
          100: '#f7d6da',
          200: '#eeb0b8',
          500: '#c8223d',
          600: '#b3122b',
          700: '#9d1026',
          800: '#7f0d1f'
        },
        swiss: {
          50: '#fbe9eb',
          100: '#f7d6da',
          500: '#c8223d',
          600: '#b3122b'
        }
      },
      fontFamily: {
        sans: ['Barlow', '"Arial Narrow"', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif']
      },
      // Tamaños mayores que los de Tailwind: es una web para leer y estudiar.
      fontSize: {
        xs: ['0.9375rem', { lineHeight: '1.4' }],
        sm: ['1.0625rem', { lineHeight: '1.5' }],
        base: ['1.125rem', { lineHeight: '1.5' }],
        lg: ['1.3125rem', { lineHeight: '1.35' }],
        xl: ['1.5rem', { lineHeight: '1.25' }],
        '2xl': ['2.125rem', { lineHeight: '1.1' }],
        '3xl': ['2.75rem', { lineHeight: '1.05' }]
      },
      fontWeight: {
        extrabold: '700'
      },
      borderRadius: {
        md: '4px',
        lg: '5px',
        xl: '6px',
        '2xl': '8px',
        '3xl': '10px'
      },
      boxShadow: {
        sm: 'none',
        md: 'none'
      }
    }
  },
  plugins: []
};
