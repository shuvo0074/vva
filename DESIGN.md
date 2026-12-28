# Design

- **Idea:** quiet surfaces, moving light. "People. Software. AI." is a story told by one 3D object that changes shape as you scroll.
- **Color:** navy `#0a0f2e`, indigo `#2c3a96`, sky `#69afe1`, pale `#dceefb`, cool white `#f6f8fc`, ink `#10163c`. Divisions use soft tints. Lime `#c8f542` is only for the main button on dark areas, the hero and small moving signals. No solid lime sections, no gradient text.
- **Type:** Manrope, self-hosted. Headings are 400 to 500 weight, labels 600.
- **Signature scenes:** the hero ribbon (`HeroScene`), the particle story (`MorphScene`), the project slider (`WorkStage`) and the line ribbon on page heads and the closing section (`FlowLines`).
- **Interaction:** particles part around the pointer and can be dragged; process steps can be handed between person and automation; cards tilt and light up; case studies stack; the invoice demo runs until it needs a decision.
- **Motion rules:** content is readable without JavaScript, WebGL or scroll-animation support. Everything respects reduced-motion settings. One switch (`src/lib/motion.ts`) pauses all looping motion, with buttons in the hero, the particle story and the footer.
- **Pinned by the user:** the logo, its blues, the hero animation and the project slider.
- **Avoid:** heavy type, solid color blocks, small labels above headings, repeated card grids, invented statistics, prices or testimonials.
