import path from "path";

const config = {
  plugins: {
    "@tailwindcss/postcss": {
      css: path.resolve(process.cwd(), './src/core/styles/globals.css'),
    },
  },
};

export default config;
