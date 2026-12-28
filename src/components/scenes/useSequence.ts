import { useCallback, useEffect, useState, type RefObject } from "react";
import { useReduced } from "@/lib/motion";

/**
 * Plays steps 0..last once the scene is in view, then rests on the last one.
 * With reduced motion it goes straight to the finished state.
 */
export function useSequence(ref: RefObject<HTMLElement | null>, last: number, ms: number) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reduced = useReduced();

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setPlaying(true);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!playing || reduced || step >= last) return;
    const t = setTimeout(() => setStep((s) => s + 1), ms);
    return () => clearTimeout(t);
  }, [playing, reduced, step, last, ms]);

  const jump = useCallback((n: number, play = false) => {
    setStep(n);
    setPlaying(play);
  }, []);
  return { step: reduced && !playing ? last : reduced && step === 0 ? last : step, jump };
}
