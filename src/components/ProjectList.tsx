"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { type Project, coverOf } from "@/data/work";
import { DURATION, EASE } from "./motion/config";
import { ImageMaskReveal } from "./motion/Reveal";

export function ProjectList({ projects, level = "h2" }: { projects: Project[]; level?: "h2" | "h3" }) {
  const H = level;
  return (
    <ul className="project-list">
      <AnimatePresence initial={false} mode="popLayout">
        {projects.map((p) => (
          <m.li key={p.slug} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: DURATION.base, ease: EASE }}>
            <Link href={`/work/${p.slug}`}>
              <ImageMaskReveal>
                <ViewTransition name={`shot-${p.slug}`} share="morph" default="none">
                  <span className="tilt"><Image src={coverOf(p)} alt="" width={p.cover ? 720 : p.images[0].w} height={p.cover ? 1280 : p.images[0].h} sizes="(max-width: 640px) 45vw, 260px" /></span>
                </ViewTransition>
              </ImageMaskReveal>
              <H>{p.name}</H>
              <span className="work-kind">{p.kind}</span>
            </Link>
          </m.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
