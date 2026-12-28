import { useSyncExternalStore } from "react";

/** One switch for all looping motion on the page. CSS follows `html[data-paused]`. */
let paused = false;
const listeners = new Set<() => void>();

export function setPaused(value: boolean) {
  paused = value;
  document.documentElement.toggleAttribute("data-paused", value);
  listeners.forEach((fn) => fn());
}
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
};
export const usePaused = () => useSyncExternalStore(subscribe, () => paused, () => false);

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (fn: () => void) => {
  const m = matchMedia(QUERY);
  m.addEventListener("change", fn);
  return () => m.removeEventListener("change", fn);
};
export const useReduced = () => useSyncExternalStore(subscribeReduced, () => matchMedia(QUERY).matches, () => false);

export function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}
