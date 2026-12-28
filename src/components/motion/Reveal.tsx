"use client";

import { animate, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useEffect, useRef } from "react";
import { DURATION, EASE, STAGGER, VIEWPORT, fadeUp, settle, stagger, unmask, wordRise } from "./config";

type Box = { children: ReactNode; className?: string };

export function FadeUpReveal({ children, className, delay = 0 }: Box & { delay?: number }) {
  return <m.div data-reveal className={className} variants={fadeUp} initial="hidden" whileInView="show" viewport={VIEWPORT} transition={{ delay }}>{children}</m.div>;
}

export function StaggerContainer({ children, className }: Box) {
  return <m.div className={className} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.12 }}>{children}</m.div>;
}

export function StaggerItem({ children, className }: Box) {
  return <m.div data-reveal className={className} variants={fadeUp}>{children}</m.div>;
}

/** Heading whose words rise from behind a mask. The text stays ordinary text for search and screen readers. */
export function HeadlineReveal({ children }: { children: string }) {
  return (
    <m.span className="headline" initial="hidden" whileInView="show" viewport={VIEWPORT} variants={stagger}>
      {children.split(" ").map((w, i) => (
        <span key={i}>{i > 0 && " "}<span className="word"><m.span data-reveal variants={wordRise}>{w}</m.span></span></span>
      ))}
    </m.span>
  );
}

/** Uncovers an image from the bottom while it settles to its real size. */
export function ImageMaskReveal({ children, className }: Box) {
  return (
    <m.span className={`mask ${className ?? ""}`} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      <m.span data-reveal className="mask" variants={unmask}><m.span data-reveal className="mask" variants={settle}>{children}</m.span></m.span>
    </m.span>
  );
}

/** Moves its content a little slower than the page. */
export function ParallaxSection({ children, className, distance = 70 }: Box & { distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return <div ref={ref} className={className}><m.div style={still ? undefined : { y, scale: 1.16 }}>{children}</m.div></div>;
}

/** Counts up once when seen. The real number is in the HTML from the start. */
export function CounterAnimation({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !seen || still) return;
    const run = animate(0, value, { duration: DURATION.slow * 1.3, ease: EASE, onUpdate: (v) => { el.textContent = Math.round(v) + suffix; } });
    return () => { run.stop(); el.textContent = value + suffix; };
  }, [seen, still, value, suffix]);
  return <span ref={ref} className="count">{value}{suffix}</span>;
}

const GLYPHS = "<>/{}[]=+*01";
/** Decodes a short word once. Use rarely. */
export function TextScramble({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || still) return;
    const run = animate(0, 1, {
      delay: STAGGER * 9,
      duration: DURATION.slow,
      ease: "linear",
      onUpdate: (v) => { el.textContent = [...text].map((c, i) => (v >= (i + 1) / text.length || c === "." ? c : GLYPHS[Math.floor(v * 40 + i * 5) % GLYPHS.length])).join(""); },
    });
    return () => { run.stop(); el.textContent = text; };
  }, [text, still]);
  return <span ref={ref}>{text}</span>;
}
