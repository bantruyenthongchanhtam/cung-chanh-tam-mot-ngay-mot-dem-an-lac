/** Bảng màu An Lạc / Thiền Vị. Sửa file này xong chạy: npm run build */
module.exports = {
  content: ["./index.html", "./js/app.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'Inter', 'sans-serif'],
        serif: ['"Lora"', 'Georgia', 'serif'],
      },
      colors: {
        lotus: {
          50: '#FAF8F3',
          100: '#F3EEE3',
          200: '#E5DAC5',
          300: '#D4BE9B',
          400: '#C09C6B',
          500: '#A97E46',
          600: '#8C6434',
          700: '#6F4E29',
          800: '#553C21',
          900: '#3D2B18',
        },
        sage: {
          50: '#F1F6F3',
          100: '#DCE9E2',
          200: '#BAD3C6',
          500: '#4A7C66',
          600: '#396350',
          700: '#2C4E3F',
          800: '#213B30',
          900: '#162921',
        }
      }
    }
  }
};
