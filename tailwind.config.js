/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./hooks/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17211f",
        paper: "#f7f4ee",
        mint: "#b8dfcf",
        coral: "#f47c5c",
        gold: "#f2b84b",
        ocean: "#3d7ea6"
      },
      boxShadow: {
        panel: "0 18px 45px rgba(23, 33, 31, 0.10)"
      }
    }
  },
  plugins: []
};
