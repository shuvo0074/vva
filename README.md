# Visionaries Virtual Aid website

Next.js site for visionariesvirtualaid.com. Every page is pre-rendered for search engines.

    npm install
    npm run dev      # work on it at http://localhost:3000
    npm run lint
    npm run build    # production build
    npm start        # run the production build (PORT and HOSTNAME are optional)

## Where to edit

- `src/data/site.ts`: name, email, navigation
- `src/data/services.ts`: every service page, including search titles and FAQs
- `src/data/work.ts`: every project page. Images go in `public/work`, with a 420px-wide copy of the first one in `public/ribbon` for the 3D scene.
- `src/components/HeroScene.tsx`: the 3D logo and ribbon
- `src/app/globals.css`: colors and layout

`old-site/` is a reference copy of the previous WordPress site and is not used by the build.
The contact form opens the visitor's email app; there is no mail server.
