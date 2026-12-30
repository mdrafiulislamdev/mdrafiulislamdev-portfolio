# rafidev37 portfolio
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev       # local server
    npm run build     # output in dist/
    npm run preview   # check the build

- **Your data:** `src/data/portfolio.ts` (page title and SEO tags are in `index.html`).
- **GitHub / LinkedIn:** replace the two `'#'` values under `socials`.
- **Profile photo:** put `me.jpg` in `public/`, set `photo: '/me.jpg'`, and update `og:image` in `index.html` to your deployed URL.
- **Project screenshots:** put files in `public/projects/`, set `image: '/projects/name.jpg'` on the project. Gravity Flip Runner and AIKO MOTION have no image yet (gradient cover). The others load from your old site, so copy them locally before replacing that site. Gravity Flip Runner also needs a `link`.
- **Effects:** `src/components/fx.tsx` holds Motion/CSS recreations of React Bits effects, not the original library code.
- **Deploy (Netlify):** build command `npm run build`, publish directory `dist`.
