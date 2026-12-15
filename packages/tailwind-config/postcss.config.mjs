/** Shared PostCSS config. Apps re-export it from their own postcss.config.mjs. */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
