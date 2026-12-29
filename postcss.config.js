import { fileURLToPath } from 'node:url';

// Full path, so it works whichever folder the site is started from
export default {
  plugins: {
    tailwindcss: { config: fileURLToPath(new URL('./tailwind.config.js', import.meta.url)) },
    autoprefixer: {},
  },
};
