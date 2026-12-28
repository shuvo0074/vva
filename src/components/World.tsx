"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { hasWebGL, usePaused, useReduced } from "@/lib/motion";
import { Guard } from "./Guard";
import { NetField } from "./NetField";

const FloatScene = dynamic(() => import("./FloatScene"), { ssr: false });

/** Fixed layer behind the home page: the network field and the floating objects. */
export function World() {
  const [on, setOn] = useState(false);
  const [near, setNear] = useState(false);
  const paused = usePaused();
  const reduced = useReduced();

  useEffect(() => {
    // Wait until the hero has loaded before asking for a second 3D scene.
    const t = setTimeout(() => setOn(hasWebGL()), 1800);
    const io = new IntersectionObserver((es) => {
      for (const e of es) seen[e.isIntersecting ? "add" : "delete"](e.target);
      setNear(seen.size > 0);
    });
    const seen = new Set<Element>();
    document.querySelectorAll("[data-float]").forEach((el) => io.observe(el));
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, []);

  return (
    <div className="world" aria-hidden="true">
      <NetField />
      <div className="floats" data-on={near}>{on && <Guard><FloatScene active={near} moving={!paused && !reduced} /></Guard>}</div>
    </div>
  );
}
