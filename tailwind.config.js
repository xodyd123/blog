module.exports = {
    content: [
      "./src/**/*.{js,ts,jsx,tsx}", 
      "./app/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {},
    },
    plugins: [
        function ({ addVariant }) {
          addVariant('light', '&.light'); // ✅ 또는 '.light &'
        },
    ],
  };