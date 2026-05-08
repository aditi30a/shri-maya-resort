export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Cinzel", "Georgia", "serif"]
      },
      colors: {
        royal: "#06142f",
        navy: "#081a3b",
        gold: "#c9a45c",
        ivory: "#f8fafc",
        mist: "#d8e2f1"
      },
      boxShadow: {
        gold: "0 24px 80px rgba(201, 164, 92, 0.22)",
        royal: "0 30px 90px rgba(1, 8, 25, 0.45)"
      }
    }
  },
  plugins: []
};
