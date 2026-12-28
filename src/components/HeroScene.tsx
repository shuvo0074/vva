"use client";

import { Canvas, type ThreeEvent, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { HERO } from "@/data/work";

const SKY = "#69afe1";
const INDIGO = "#2c3a96";
const TAU = Math.PI * 2;
const RX = 3.45;
const RZ = 2.7;
const SCREEN_W = 1.06;
const SCREEN_H = 1.88;
/** Smaller slabs when there are more of them, so they do not pile up. */
const SLAB = Math.min(1, 14 / HERO.length);

type Props = {
  active: boolean;
  drift: boolean;
  still: boolean;
  onFront: (index: number) => void;
  /** The screen under the mouse, or -1. */
  onHover: (index: number) => void;
  onReady: () => void;
};

/** The swoosh from the logo, continued into a closed loop around the V. */
function ringPoint(a: number, out: THREE.Vector3) {
  return out.set(Math.sin(a) * RX, Math.sin(a) * 1.05 + Math.sin(a * 2) * 0.3 + 0.15, Math.cos(a) * RZ);
}

function makeRibbon() {
  const N = 240;
  const pos: number[] = [];
  const idx: number[] = [];
  const p = new THREE.Vector3();
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * TAU;
    ringPoint(a, p);
    const half = 0.5 + 0.16 * Math.cos(a); // widest where it crosses the V
    const lean = 0.16 * Math.sin(a * 2);
    pos.push(p.x - lean, p.y + half, p.z, p.x + lean, p.y - half, p.z);
    if (i < N) {
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makeV() {
  const at = (x: number, y: number): [number, number] => [(x - 239) / 68, (308 - y) / 68];
  const s = new THREE.Shape();
  s.moveTo(...at(57, 169));
  s.lineTo(...at(135, 169));
  s.lineTo(...at(227, 332));
  s.lineTo(...at(298, 209));
  s.quadraticCurveTo(...at(350, 165), ...at(421, 128));
  s.lineTo(...at(226, 467));
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 4, curveSegments: 20 });
  g.translate(0, 0, -0.5);
  return g;
}

function roundedRect(w: number, h: number, r: number) {
  const x = -w / 2;
  const y = -h / 2;
  const s = new THREE.Shape();
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function makeFace() {
  const g = new THREE.ShapeGeometry(roundedRect(SCREEN_W, SCREEN_H, 0.1), 8);
  const p = g.attributes.position;
  const uv = g.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / SCREEN_W + 0.5, p.getY(i) / SCREEN_H + 0.5);
  return g;
}

function makeBody() {
  const g = new THREE.ExtrudeGeometry(roundedRect(SCREEN_W + 0.07, SCREEN_H + 0.07, 0.13), { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 });
  g.translate(0, 0, -0.066);
  return g;
}

/** Solid shapes hide the screens behind them from the mouse as well. */
const block = (e: ThreeEvent<MouseEvent>) => e.stopPropagation();

function setCursor(el: HTMLElement, cursor: string) {
  el.style.cursor = cursor;
}

function useEnvironment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    // eslint-disable-next-line react-hooks/immutability -- three.js scenes are configured by mutation
    scene.environment = target.texture;
    scene.environmentIntensity = 0.22;
    return () => {
      scene.environment = null;
      target.dispose();
      pmrem.dispose();
      room.dispose();
    };
  }, [gl, scene]);
}

function Sculpture({ drift, still, onFront, onHover, onReady }: Omit<Props, "active">) {
  useEnvironment();
  const router = useRouter();
  const { gl, viewport, invalidate } = useThree();
  const loaded = useLoader(THREE.TextureLoader, HERO.map((h) => h.texture));
  const textures = useMemo(
    () =>
      loaded.map((source) => {
        const t = source.clone();
        const img = t.image as HTMLImageElement;
        // Fill the slab and keep the top of the screenshot.
        const visible = Math.min(1, (SCREEN_H / SCREEN_W) * (img.width / img.height));
        t.colorSpace = THREE.SRGBColorSpace;
        t.repeat.set(1, visible);
        t.offset.set(0, 1 - visible);
        t.anisotropy = 8;
        t.needsUpdate = true;
        return t;
      }),
    [loaded],
  );
  const geo = useMemo(() => ({ ribbon: makeRibbon(), v: makeV(), face: makeFace(), body: makeBody() }), []);
  const root = useRef<THREE.Group>(null);
  const slabs = useRef<(THREE.Group | null)[]>([]);
  const s = useRef({ angle: 0, velocity: 0, dragging: false, moved: 0, lastX: 0, hover: -1, front: -1, px: 0, py: 0, ready: false, inside: false, frame: 0 });

  useEffect(() => {
    const el = gl.domElement;
    const st = s.current;
    const down = (e: PointerEvent) => {
      st.dragging = true;
      st.moved = 0;
      st.lastX = e.clientX;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      st.px = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1.5, 1.5);
      st.py = THREE.MathUtils.clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1.5, 1.5);
      if (st.dragging) {
        const dx = e.clientX - st.lastX;
        st.lastX = e.clientX;
        st.moved += Math.abs(dx);
        st.angle += (dx / r.width) * 3.2;
        st.velocity = (dx / r.width) * 60;
      }
      invalidate();
    };
    const up = () => {
      st.dragging = false;
    };
    const enter = () => { st.inside = true; };
    const leave = () => { st.inside = false; };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", down);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
    };
  }, [gl, invalidate]);

  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ events }, delta) => {
    const st = s.current;
    const dt = Math.min(delta, 0.05);
    if (!st.dragging) {
      if (drift && st.hover < 0) st.angle += dt * 0.16;
      st.angle += still ? 0 : st.velocity * dt;
      st.velocity *= Math.exp(-3 * dt);
    }
    if (root.current) {
      const k = still ? 1 : 1 - Math.exp(-4 * dt);
      root.current.rotation.y += ((still ? 0 : st.px * 0.16) - 0.12 - root.current.rotation.y) * k;
      root.current.rotation.x += ((still ? 0 : st.py * 0.08) + 0.08 - root.current.rotation.x) * k;
    }
    let front = 0;
    let best = -Infinity;
    slabs.current.forEach((g, i) => {
      if (!g) return;
      const a = st.angle + (i / HERO.length) * TAU;
      ringPoint(a, tmp);
      const z = Math.cos(a);
      g.position.set(tmp.x * 1.06, tmp.y, tmp.z * 1.08 + 0.12);
      g.rotation.set(0, Math.sin(a) * 0.75, Math.cos(a) * 0.1);
      const target = SLAB * (0.8 + 0.2 * z) * (st.hover === i ? 1.09 : 1);
      g.scale.setScalar(st.ready && !still ? THREE.MathUtils.damp(g.scale.x, target, 10, dt) : target);
      if (z > best) {
        best = z;
        front = i;
      }
    });
    // The scene moves under a resting mouse, so look again at what it is pointing to.
    if (st.inside && !st.dragging && ++st.frame % 5 === 0) events.update?.();
    if (front !== st.front) {
      st.front = front;
      onFront(front);
    }
    if (!st.ready) {
      st.ready = true;
      onReady();
    }
  });

  const over = (i: number) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    s.current.hover = i;
    if (e.pointerType === "mouse") onHover(i);
    setCursor(gl.domElement, "pointer");
  };
  const out = (i: number) => () => {
    if (s.current.hover !== i) return; // the mouse is already on the next screen
    s.current.hover = -1;
    onHover(-1);
    setCursor(gl.domElement, "");
  };
  const open = (href: string) => (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (s.current.moved < 8) router.push(href);
  };

  // Keep the whole loop inside the frame at any canvas shape.
  const fit = Math.min(1.25, viewport.width / 8.3, viewport.height / 6.2);

  return (
    <group scale={fit}>
      <group ref={root}>
        <mesh geometry={geo.v} onPointerOver={block} onClick={block}>
          <meshPhysicalMaterial color={SKY} roughness={0.32} clearcoat={0.6} clearcoatRoughness={0.25} />
        </mesh>
        <mesh geometry={geo.ribbon} onPointerOver={block} onClick={block}>
          <meshPhysicalMaterial color={INDIGO} side={THREE.DoubleSide} roughness={0.38} clearcoat={0.5} clearcoatRoughness={0.3} />
        </mesh>
        {HERO.map((p, i) => (
          <group key={p.key} ref={(g) => { slabs.current[i] = g; }} onPointerOver={over(i)} onPointerOut={out(i)} onClick={open(p.href)}>
            <mesh geometry={geo.body}>
              <meshStandardMaterial color="#f5faff" roughness={0.35} />
            </mesh>
            <mesh geometry={geo.face} position-z={0.004}>
              <meshBasicMaterial map={textures[i]} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function HeroScene({ active, ...rest }: Props) {
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.2, 13], fov: 32 }}
      frameloop={!active ? "never" : rest.still ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
    >
      <hemisphereLight args={["#ffffff", "#9cc9ee", 1.5]} />
      <directionalLight position={[4, 6, 8]} intensity={1.5} />
      <directionalLight position={[-6, 1, 3]} intensity={0.5} color="#cfe6fa" />
      <Sculpture {...rest} />
    </Canvas>
  );
}
