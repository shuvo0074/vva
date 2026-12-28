# Design

- **Idea:** quiet surfaces, moving light. "People. Software. AI." is a story told by one 3D object that changes shape as you scroll.
- **Color:** navy `#0a0f2e`, indigo `#2c3a96`, sky `#69afe1`, pale `#dceefb`, ink `#10163c`. Divisions use a soft glow in their own color. Lime `#c8f542` is only for the main button on dark areas, the hero and small moving signals. No solid lime sections, no gradient text.
- **Type:** Manrope, self-hosted. Headings are 400 to 500 weight, labels 600.
- **Signature scenes:** the hero ribbon (`HeroScene`), the particle story (`MorphScene`), the project slider (`WorkStage`) and the line ribbon on page heads and the closing section (`FlowLines`).
- **Home page:** sideways on large screens, one section per gesture in any direction, over one fixed layer of network lines and floating 3D objects. The footer comes only after the last section. Side arrows show the direction. Vertical everywhere else.
- **One background:** every page is dark. `main.dark` in `globals.css` styles all components; sections are see-through over navy and the network (`World` on the home page, `Backdrop` elsewhere). `.night` adds a soft glow to a section. No white or pale sections. Only real-world objects stay light: paper, app windows, phone screens.
- **Direction cues:** three chevrons at each side light up in sequence; the "first screen" button is a dark glass circle that pulses. Both follow the user's own portfolio.
- **Division scenes:** Assist is a working desk, Build turns a sketch into web, phone and desktop layouts, Automate is a workflow that waits for a person. They are illustrations and must not look like product screenshots or promise features.
- **Interaction:** a light ring follows the cursor (no text in it); particles part around the pointer and can be dragged; process steps can be handed between person and automation; cards tilt and light up; case studies stack; the invoice demo runs until it needs a decision.
- **Motion rules:** Motion for React handles reveals and layout changes with the shared values in `src/components/motion/config.ts`; CSS handles hovers; Three.js is only for the hero, particles and floating objects. Animate transform and opacity. Do not put `translate` and `transform` in one CSS rule: the build drops `translate`. content is readable without JavaScript, WebGL or scroll-animation support. Everything respects reduced-motion settings. One switch (`src/lib/motion.ts`) pauses all looping motion, with buttons in the hero, the particle story and the footer.
- **Pinned by the user:** the logo, its blues, the hero animation and the project slider.
- **Avoid:** heavy type, solid color blocks, small labels above headings, repeated card grids, invented statistics, prices or testimonials.
