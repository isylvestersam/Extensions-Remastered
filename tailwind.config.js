 /** @type {import('tailwindcss').Config} */
export default {
    content: ["./*.{html,js}"],
    theme: {
      extend: {
        fontFamily: {
          noto: ["Noto Sans", "serif"]
        },
        boxShadow: {
          'around': '0 0 7px 1px #c7c7c7ff'
        }
      },
    },
    plugins: [],
}