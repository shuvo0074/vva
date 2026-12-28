"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ALL_WORK, coverOf } from "@/data/work";
import { Arrow } from "./Arrow";

const N = ALL_WORK.length;

/** Project list beside a 3D rack of real screens. Pointing at a name brings its screen forward. */
export function WorkStage() {
  const [active, setActive] = useState(0);
  const start = useRef<number | null>(null);
  const go = (d: number) => setActive((a) => (a + d + N) % N);

  return (
    <div className="work-stage">
      <ul className="work-names">
        {ALL_WORK.map((p, i) => (
          <li key={p.slug} data-active={i === active}>
            <Link href={`/work/${p.slug}`} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)} onFocus={() => setActive(i)}>
              <span className="work-name">{p.name}</span>
              <span className="work-kind">{p.kind}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="rack-col">
        <div
          className="rack"
          onPointerDown={(e) => { start.current = e.clientX; }}
          onPointerUp={(e) => {
            if (start.current === null) return;
            const dx = e.clientX - start.current;
            start.current = null;
            if (Math.abs(dx) > 30) go(dx < 0 ? 1 : -1);
          }}
          onPointerCancel={() => { start.current = null; }}
        >
          {ALL_WORK.map((p, i) => {
            let d = i - active;
            if (d > N / 2) d -= N;
            if (d < -N / 2) d += N;
            const far = Math.abs(d);
            return (
              <div
                key={p.slug}
                className="slab"
                aria-hidden={d !== 0}
                style={{
                  transform: `translate3d(${d * 34}%, ${far * -2}%, ${far * -150}px) rotateY(${d === 0 ? -8 : d < 0 ? 38 : -38}deg)`,
                  opacity: far > 3 ? 0 : 1,
                  zIndex: 20 - far,
                }}
              >
                <Image src={coverOf(p)} alt={d === 0 ? p.images[0].alt : ""} width={p.cover ? 720 : p.images[0].w} height={p.cover ? 1280 : p.images[0].h} sizes="(max-width: 800px) 60vw, 300px" draggable={false} />
              </div>
            );
          })}
        </div>
        <div className="rack-bar">
          <button type="button" onClick={() => go(-1)} aria-label="Previous project"><Arrow /></button>
          <p aria-live="polite">{ALL_WORK[active].summary}</p>
          <button type="button" onClick={() => go(1)} aria-label="Next project"><Arrow /></button>
        </div>
      </div>
    </div>
  );
}
