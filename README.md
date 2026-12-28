# Visionaries Virtual Aid website

Next.js site for visionariesvirtualaid.com. Every page is pre-rendered for search engines.

    npm install
    npm run dev      # work on it at http://localhost:3000
    npm run lint
    npm run build    # production build
    npm start        # run the production build (PORT and HOSTNAME are optional)

## Where to edit

- `src/data/site.ts`: name, email, navigation, booking link and WhatsApp number (both empty for now)
- `src/data/pricing.ts`: all prices. A `null` price shows as "Custom quote".
- `src/data/divisions.ts`: the Assist, Build and Automate pages
- `src/data/services.ts`: the 12 service pages, including search titles and FAQs
- `src/data/work.ts`: every project page. Images go in `public/work`, with a 420px-wide portrait copy of the first one (or of `cover`) in `public/ribbon` for the 3D scene. `WORK` is software visitors can open; `STUDIO` is work from the Upwork portfolio; `HERO` sets what circles the logo.
- `src/data/clients.ts`: named clients, Upwork contracts and review quotes. To add a client logo, put the file in `public/clients` and set `logo`.
- `src/data/general.ts`: industries, process steps, home page FAQs and articles.
- `src/components/HeroScene.tsx`: the 3D logo and ribbon
- `src/components/WorkStage.tsx`: the project slider
- `src/components/MorphScene.tsx`: the particle scene (people, software, AI)
- `src/components/FlowLines.tsx`: the moving lines on page heads
- `src/components/World.tsx`: the layer behind the home page: network lines (`NetField.tsx`) and floating 3D objects (`FloatScene.tsx`, where each object's place, size and color is set)
- `src/components/scenes/`: the Assist, Build and Automate animations
- `src/components/motion/`: reusable motion parts (reveals, counters, sticky story, sideways gallery). Shared durations, easing and stagger are in `config.ts`.
- `src/lib/deck.ts`: the screen size at which the home page becomes sideways
- `src/app/globals.css`: colors and layout

## Home page layout

On large screens with a mouse or trackpad, the home page moves sideways, one section per scroll gesture or arrow key. Phones, tablets, small windows and visitors who ask for reduced motion get a normal vertical page. To add a section, give it a `data-stop` name in `src/app/page.tsx` and add the same name to `STOPS`.

## Analytics

Set `NEXT_PUBLIC_GA_ID` when building to turn on Google Analytics. Visitors are asked first, and nothing loads until they allow it. Without the ID there is no banner and no tracking.

## Notes

`old-site/` is a reference copy of the previous WordPress site and is not used by the build.
All forms open the visitor's email app; there is no mail server.
