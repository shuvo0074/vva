"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

type Shape = "bubble" | "envelope" | "code" | "phone" | "gear" | "spark" | "tick" | "window";
type Item = { shape: Shape; /** place inside the section, 0 to 1 */ u: number; v: number; size: number; color: string; depth: number; /** place on phones; left out there when missing */ m?: [number, number] };

const SKY = "#69afe1", INDIGO = "#3f51c9", PALE = "#e6f2fd", LIME = "#c8f542";

/** Objects belong to sections marked data-float and travel with them, nearer ones faster. */
const PLACES: Record<string, Item[]> = {
  trust: [
    { shape: "bubble", u: 0.62, v: 0.2, size: 1.05, color: SKY, depth: 0.5, m: [0.86, 0.4] },
    { shape: "window", u: 0.88, v: 0.3, size: 1.25, color: PALE, depth: 0.25 },
    { shape: "gear", u: 0.75, v: 0.42, size: 0.75, color: INDIGO, depth: 0.7, m: [0.84, 0.78] },
    { shape: "spark", u: 0.5, v: 0.36, size: 0.45, color: LIME, depth: 0.9 },
  ],
  industries: [
    { shape: "envelope", u: 0.62, v: 0.74, size: 0.95, color: PALE, depth: 0.3, m: [0.88, 0.95] },
    { shape: "phone", u: 0.82, v: 0.68, size: 1.15, color: SKY, depth: 0.55 },
    { shape: "code", u: 0.94, v: 0.86, size: 0.8, color: INDIGO, depth: 0.8 },
  ],
  steps: [
    { shape: "tick", u: 0.9, v: 0.84, size: 0.85, color: LIME, depth: 0.6 },
    { shape: "gear", u: 0.72, v: 0.88, size: 0.75, color: SKY, depth: 0.4 },
    { shape: "bubble", u: 0.12, v: 0.88, size: 0.8, color: INDIGO, depth: 0.8 },
  ],
  closing: [
    { shape: "phone", u: 0.7, v: 0.4, size: 1.35, color: SKY, depth: 0.35, m: [0.84, 0.86] },
    { shape: "bubble", u: 0.87, v: 0.25, size: 1.15, color: PALE, depth: 0.6 },
    { shape: "gear", u: 0.9, v: 0.68, size: 1.1, color: INDIGO, depth: 0.45, m: [0.85, 0.62] },
    { shape: "spark", u: 0.77, v: 0.74, size: 0.6, color: LIME, depth: 0.9 },
    { shape: "code", u: 0.6, v: 0.8, size: 0.85, color: PALE, depth: 0.75 },
  ],
};

function rounded(w: number, h: number, r: number, target: THREE.Shape | THREE.Path = new THREE.Shape()) {
  const x = -w / 2, y = -h / 2;
  target.moveTo(x + r, y);
  target.lineTo(x + w - r, y); target.quadraticCurveTo(x + w, y, x + w, y + r);
  target.lineTo(x + w, y + h - r); target.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  target.lineTo(x + r, y + h); target.quadraticCurveTo(x, y + h, x, y + h - r);
  target.lineTo(x, y + r); target.quadraticCurveTo(x, y, x + r, y);
  return target;
}
function polygon(points: [number, number][]) {
  const s = new THREE.Shape();
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
}
const hole = (x: number, y: number, w: number, h: number) => polygon([[x, y], [x, y + h], [x + w, y + h], [x + w, y]]);

function makeShapes(): Record<Shape, THREE.BufferGeometry> {
  const solid = (s: THREE.Shape | THREE.Shape[], depth = 0.26) => {
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.08, bevelSegments: 5, curveSegments: 20 });
    g.center();
    return g;
  };
  const bubble = new THREE.Shape();
  bubble.moveTo(-0.5, -0.42); bubble.lineTo(-0.62, -0.86); bubble.lineTo(-0.1, -0.5); bubble.lineTo(0.5, -0.5);
  bubble.quadraticCurveTo(0.85, -0.5, 0.85, -0.15); bubble.lineTo(0.85, 0.25); bubble.quadraticCurveTo(0.85, 0.6, 0.5, 0.6);
  bubble.lineTo(-0.5, 0.6); bubble.quadraticCurveTo(-0.85, 0.6, -0.85, 0.25); bubble.lineTo(-0.85, -0.1); bubble.quadraticCurveTo(-0.85, -0.38, -0.5, -0.42);
  for (const x of [-0.42, 0, 0.42]) bubble.holes.push(new THREE.Path().absarc(x, 0.06, 0.1, 0, Math.PI * 2, true));

  const gear = new THREE.Shape();
  const T = 8;
  for (let i = 0; i < T; i++) {
    const a = (i / T) * Math.PI * 2;
    ([[0.62, -0.24], [0.86, -0.14], [0.86, 0.14], [0.62, 0.24]] as const).forEach(([r, o], k) => {
      const x = Math.cos(a + o) * r, y = Math.sin(a + o) * r;
      if (i === 0 && k === 0) gear.moveTo(x, y); else gear.lineTo(x, y);
    });
  }
  gear.closePath();
  gear.holes.push(new THREE.Path().absarc(0, 0, 0.28, 0, Math.PI * 2, true));

  const spark = new THREE.Shape();
  spark.moveTo(0, 1);
  spark.quadraticCurveTo(0.14, 0.14, 1, 0); spark.quadraticCurveTo(0.14, -0.14, 0, -1); spark.quadraticCurveTo(-0.14, -0.14, -1, 0); spark.quadraticCurveTo(-0.14, 0.14, 0, 1);

  const phone = rounded(0.92, 1.8, 0.2) as THREE.Shape;
  phone.holes.push(rounded(0.74, 1.4, 0.09, new THREE.Path()));
  const win = rounded(1.8, 1.25, 0.16) as THREE.Shape;
  win.holes.push(hole(-0.76, 0.28, 1.52, 0.16), hole(-0.76, -0.48, 0.42, 0.62), hole(-0.2, -0.48, 0.96, 0.62));
  const envelope = rounded(1.7, 1.15, 0.14) as THREE.Shape;
  envelope.holes.push(polygon([[-0.68, 0.36], [-0.56, 0.42], [0, 0.0], [0.56, 0.42], [0.68, 0.36], [0, -0.17]]));

  return {
    bubble: solid(bubble),
    gear: solid(gear, 0.3),
    spark: solid(spark, 0.2),
    phone: solid(phone, 0.12),
    window: solid(win, 0.1),
    envelope: solid(envelope, 0.16),
    tick: solid(polygon([[-0.8, 0.05], [-0.55, 0.3], [-0.2, -0.05], [0.58, 0.72], [0.82, 0.47], [-0.2, -0.55]])),
    code: solid([polygon([[-0.95, 0], [-0.42, 0.55], [-0.24, 0.37], [-0.6, 0], [-0.24, -0.37], [-0.42, -0.55]]), polygon([[0.95, 0], [0.42, 0.55], [0.24, 0.37], [0.6, 0], [0.24, -0.37], [0.42, -0.55]])]),
  };
}

function useEnvironment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    // eslint-disable-next-line react-hooks/immutability -- three.js scenes are configured by mutation
    scene.environment = target.texture;
    scene.environmentIntensity = 0.45;
    return () => {
      scene.environment = null;
      target.dispose();
      pmrem.dispose();
      room.dispose();
    };
  }, [gl, scene]);
}

function Objects({ moving }: { moving: boolean }) {
  useEnvironment();
  const { size, viewport, invalidate } = useThree();
  const shapes = useMemo(() => makeShapes(), []);
  const items = useMemo(() => Object.entries(PLACES).flatMap(([section, list]) => list.map((i) => ({ ...i, section }))), []);
  const refs = useRef<(THREE.Group | null)[]>([]);
  const state = useRef({ t: 0, px: -9999, py: -9999, sections: {} as Record<string, Element | null> });

  useEffect(() => {
    const st = state.current;
    for (const id of Object.keys(PLACES)) st.sections[id] = document.querySelector(`[data-float="${id}"]`);
    const move = (e: PointerEvent) => { st.px = e.clientX; st.py = e.clientY; invalidate(); };
    const scroll = () => invalidate();
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", scroll, { capture: true, passive: true });
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll, { capture: true });
    };
  }, [invalidate]);

  useFrame((_, delta) => {
    const st = state.current;
    const dt = Math.min(delta, 0.05);
    if (moving) st.t += dt;
    const unit = viewport.width / size.width;
    const small = size.width < 700;
    const rects: Record<string, DOMRect | undefined> = {};
    for (const [id, el] of Object.entries(st.sections)) rects[id] = el?.getBoundingClientRect();
    items.forEach((it, i) => {
      const g = refs.current[i];
      const r = rects[it.section];
      if (!g) return;
      g.visible = !!r && (!small || !!it.m) && r.right > -300 && r.left < size.width + 300 && r.bottom > -300 && r.top < size.height + 300;
      if (!g.visible || !r) return;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      // Parallax: distance of the section from the middle of the screen, times depth.
      const [u, v] = small && it.m ? it.m : [it.u, it.v];
      let x = r.left + u * r.width + (cx - size.width / 2) * it.depth * 0.5;
      let y = r.top + v * r.height + (r.height > size.height ? 0 : (cy - size.height / 2) * it.depth * 0.3);
      y += Math.sin(st.t * 0.8 + i * 1.9) * 10;
      const dx = x - st.px, dy = y - st.py;
      const push = Math.exp(-(dx * dx + dy * dy) / 26000);
      x += dx * push * 0.5;
      y += dy * push * 0.5;
      const k = 1 - Math.exp(-9 * dt);
      const tx = (x - size.width / 2) * unit, ty = (size.height / 2 - y) * unit;
      if (g.userData.set) {
        g.position.x += (tx - g.position.x) * k;
        g.position.y += (ty - g.position.y) * k;
      } else {
        g.position.set(tx, ty, 0);
        g.userData.set = true;
      }
      const s = it.size * (small ? 0.55 : 1) * viewport.height * 0.062;
      g.scale.setScalar(s * (1 + push * 0.12));
      g.rotation.set(Math.sin(st.t * 0.5 + i) * 0.3 + push * 0.5, Math.sin(st.t * 0.38 + i * 2.1) * 0.65 + (cx / size.width - 0.5) * 1.4, Math.sin(st.t * 0.3 + i) * 0.16);
    });
  });

  return items.map((it, i) => (
    <group key={i} ref={(g) => { refs.current[i] = g; }}>
      <mesh geometry={shapes[it.shape]}>
        <meshPhysicalMaterial color={it.color} roughness={0.28} clearcoat={0.8} clearcoatRoughness={0.2} />
      </mesh>
    </group>
  ));
}

export default function FloatScene({ active, moving }: { active: boolean; moving: boolean }) {
  return (
    <Canvas flat dpr={[1, 1.5]} camera={{ position: [0, 0, 12], fov: 30 }} frameloop={!active ? "never" : moving ? "always" : "demand"} gl={{ antialias: true, alpha: true }} style={{ pointerEvents: "none" }}>
      <hemisphereLight args={["#ffffff", "#6f8fe0", 1.1]} />
      <directionalLight position={[4, 6, 8]} intensity={1.7} />
      <directionalLight position={[-6, -2, 4]} intensity={0.7} color="#8fb8ff" />
      <Objects moving={moving} />
    </Canvas>
  );
}
