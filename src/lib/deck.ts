/** When the home page runs sideways. Everything else gets the vertical page. */
export const DECK_QUERY = "(min-width: 1180px) and (min-height: 740px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
/** Runs before first paint so the home page never flashes its vertical layout. */
export const DECK_SCRIPT = `if(location.pathname==="/"&&matchMedia("${DECK_QUERY}").matches)document.documentElement.setAttribute("data-deck","")`;
export const isDeck = () => document.documentElement.hasAttribute("data-deck");
