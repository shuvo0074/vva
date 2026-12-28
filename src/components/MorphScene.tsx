"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type Props = {
  active: boolean;
  moving: boolean;
  reduced: boolean;
  /** 0 = people, 1 = software, 2 = AI. Written by the scroll listener. */
  progress: RefObject<number>;
};
type P3 = [number, number, number];

/** Same points on every visit. */
function random(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function onSphere(r: () => number, radius: number): P3 {
  const z = r() * 2 - 1;
  const a = r() * Math.PI * 2;
  const k = Math.sqrt(1 - z * z);
  return [Math.cos(a) * k * radius, z * radius, Math.sin(a) * k * radius];
}

const PEOPLE = [
  { x: 0, y: 0, z: 0.7, s: 1.25, w: 0.46 },
  { x: -1.75, y: 0.1, z: -0.5, s: 0.95, w: 0.27 },
  { x: 1.75, y: 0.1, z: -0.5, s: 0.95, w: 0.27 },
];
function person(r: () => number): P3 {
  let pick = r();
  const f = PEOPLE.find((p) => (pick -= p.w) <= 0) ?? PEOPLE[0];
  let p: P3;
  if (r() < 0.34) {
    const h = onSphere(r, 0.46);
    p = [h[0], h[1] * 1.12 + 0.92, h[2]];
  } else {
    // Shoulders rounding into a chest, like the usual person symbol but in depth.
    const t = Math.pow(r(), 0.8);
    const a = r() * Math.PI * 2;
    const radius = 0.92 * Math.sqrt(1 - Math.pow(1 - Math.min(1, t * 1.7), 2.4)) + 0.02;
    p = [Math.cos(a) * radius, 0.24 - t * 1.35, Math.sin(a) * radius * 0.55];
  }
  return [p[0] * f.s + f.x, p[1] * f.s + f.y - 0.1, p[2] * f.s + f.z];
}

/** Line segments for three sheets: an app screen, a grid of services, rows of data. */
const box = (x: number, y: number, w: number, h: number) => [[x, y, x + w, y], [x, y + h, x + w, y + h], [x, y, x, y + h], [x + w, y, x + w, y + h]];
const SHEETS = [
  [...box(-1.6, -1.05, 3.2, 2.1), [-1.6, 0.72, 1.6, 0.72], [-0.85, -1.05, -0.85, 0.72], ...box(-0.62, 0.02, 0.95, 0.5), ...box(0.48, 0.02, 0.92, 0.5), [-0.62, -0.25, 1.4, -0.25], [-0.62, -0.48, 0.9, -0.48], [-0.62, -0.71, 1.15, -0.71], [-1.42, 0.45, -1.02, 0.45], [-1.42, 0.2, -1.02, 0.2], [-1.42, -0.05, -1.02, -0.05]],
  [...box(-1.6, -1.05, 3.2, 2.1), ...box(-1.25, 0.15, 0.7, 0.6), ...box(-0.35, 0.15, 0.7, 0.6), ...box(0.55, 0.15, 0.7, 0.6), ...box(-0.8, -0.75, 0.7, 0.6), ...box(0.1, -0.75, 0.7, 0.6), [-0.9, 0.15, -0.45, -0.15], [0, 0.15, 0.45, -0.15], [0.9, 0.15, 0.45, -0.15]],
  [...box(-1.6, -1.05, 3.2, 2.1), ...[0.7, 0.35, 0, -0.35, -0.7].map((y) => [-1.6, y, 1.6, y]), [-0.8, -1.05, -0.8, 1.05], [0.3, -1.05, 0.3, 1.05]],
];
const SHEET_TURN = new THREE.Matrix4().makeRotationX(-0.98).multiply(new THREE.Matrix4().makeRotationZ(-0.55));
function software(r: () => number, v: THREE.Vector3): P3 {
  const k = r() < 0.44 ? 0 : r() < 0.5 ? 1 : 2;
  const lines = SHEETS[k];
  const total = lines.reduce((n, l) => n + Math.hypot(l[2] - l[0], l[3] - l[1]), 0);
  let d = r() * total;
  const line = lines.find((l) => (d -= Math.hypot(l[2] - l[0], l[3] - l[1])) <= 0) ?? lines[0];
  const t = r();
  const j = () => (r() - 0.5) * 0.028;
  v.set(line[0] + (line[2] - line[0]) * t + j(), line[1] + (line[3] - line[1]) * t + j(), j()).multiplyScalar(1.2).applyMatrix4(SHEET_TURN);
  return [v.x, v.y + 1.15 - k * 1.15, v.z];
}

const LAYERS = [3, 5, 5, 2];
const NODES: P3[][] = LAYERS.map((n, l) => Array.from({ length: n }, (_, i): P3 => [(l - 1.5) * 1.45, (i - (n - 1) / 2) * (n > 3 ? 0.78 : 1.05), Math.sin(i * 2.4 + l * 1.7) * 0.75]));
function network(r: () => number): P3 {
  if (r() < 0.5) {
    const l = NODES[Math.floor(r() * NODES.length)];
    const n = l[Math.floor(r() * l.length)];
    const s = onSphere(r, 0.19);
    return [n[0] + s[0], n[1] + s[1], n[2] + s[2]];
  }
  const l = Math.floor(r() * 3);
  const a = NODES[l][Math.floor(r() * LAYERS[l])];
  const b = NODES[l + 1][Math.floor(r() * LAYERS[l + 1])];
  const t = r();
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function makePoints(count: number) {
  const r = random(7);
  const v = new THREE.Vector3();
  const people = new Float32Array(count * 3);
  const soft = new Float32Array(count * 3);
  const net = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    people.set(person(r), i * 3);
    soft.set(software(r, v), i * 3);
    net.set(network(r), i * 3);
    seed[i] = r();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(people, 3));
  g.setAttribute("aSoft", new THREE.BufferAttribute(soft, 3));
  g.setAttribute("aNet", new THREE.BufferAttribute(net, 3));
  g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  return g;
}

const VERTEX = /* glsl */ `
  attribute vec3 aSoft;
  attribute vec3 aNet;
  attribute float aSeed;
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform vec3 uTouch;
  varying vec3 vColor;
  varying float vAlpha;

  float stage(float p) {
    float wait = aSeed * 0.4;
    return smoothstep(wait, wait + 0.6, p);
  }
  void main() {
    float a = stage(clamp(uProgress, 0.0, 1.0));
    float b = stage(clamp(uProgress - 1.0, 0.0, 1.0));
    vec3 p = mix(mix(position, aSoft, a), aNet, b);

    // Points sweep around the centre while they travel between shapes.
    float travel = sin(a * 3.14159) + sin(b * 3.14159);
    float turn = travel * (0.9 + aSeed * 1.3);
    p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
    p *= 1.0 + travel * (0.12 + aSeed * 0.4);
    p += 0.018 * vec3(sin(uTime * 1.1 + aSeed * 40.0), cos(uTime * 0.9 + aSeed * 70.0), sin(uTime + aSeed * 90.0));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    // Part around the pointer. uTouch.z is how strongly.
    vec2 away = mv.xy * (12.5 / -mv.z) - uTouch.xy;
    float near = exp(-dot(away, away) * 2.6) * uTouch.z;
    mv.xy += normalize(away + 0.0001) * near * (0.35 + aSeed * 0.5);
    mv.z += near * aSeed * 1.2;
    gl_Position = projectionMatrix * mv;

    // Signals run left to right once the network has formed.
    float pulse = b * smoothstep(0.86, 1.0, sin(aNet.x * 1.5 - uTime * 2.2 + aNet.y * 0.35) * 0.5 + 0.5);
    float depth = smoothstep(-15.5, -9.5, mv.z);
    vec3 blue = mix(vec3(0.33, 0.49, 1.0), vec3(0.5, 0.79, 1.0), depth);
    vColor = mix(blue, vec3(0.93, 0.97, 1.0), step(0.72, aSeed) * depth);
    vColor = mix(vColor, vec3(0.8, 0.97, 0.35), pulse);
    vAlpha = (0.38 + 0.62 * depth) * (1.0 - travel * 0.25);
    gl_PointSize = uSize * (0.65 + aSeed * 0.75 + pulse * 0.8) / -mv.z;
  }
`;
const FRAGMENT = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.16, d) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;

function Points({ moving, reduced, progress }: Omit<Props, "active">) {
  const { size, viewport, gl, invalidate } = useThree();
  const small = size.width < 600;
  const geometry = useMemo(() => makePoints(small ? 7000 : 13000), [small]);
  const uniforms = useMemo(() => ({ uProgress: { value: 0 }, uTime: { value: 0 }, uSize: { value: 1 }, uTouch: { value: new THREE.Vector3() } }), []);
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef({ x: 0, y: 0, over: false, drag: false, lastX: 0, spin: 0, speed: 0 });

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => {
    const el = gl.domElement;
    const p = pointer.current;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      p.x = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1.6, 1.6);
      p.y = THREE.MathUtils.clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1.6, 1.6);
      p.over = Math.abs(p.x) < 1 && Math.abs(p.y) < 1;
      if (p.drag) {
        const dx = (e.clientX - p.lastX) / r.width;
        p.lastX = e.clientX;
        p.spin += dx * 4;
        p.speed = dx * 90;
      }
      invalidate();
    };
    const down = (e: PointerEvent) => {
      p.drag = true;
      p.lastX = e.clientX;
    };
    const up = (e: PointerEvent) => {
      p.drag = false;
      if (e.pointerType !== "mouse") p.over = false;
    };
    const scroll = () => invalidate();
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", scroll, { capture: true, passive: true });
    el.addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll, { capture: true });
    };
  }, [gl, invalidate]);

  useFrame((_, delta) => {
    const u = material.current?.uniforms;
    if (!u || !group.current) return;
    const dt = Math.min(delta, 0.05);
    const target = reduced ? Math.round(progress.current) : progress.current;
    u.uProgress.value = reduced ? target : THREE.MathUtils.damp(u.uProgress.value, target, 5, dt);
    if (moving) u.uTime.value += dt;
    u.uSize.value = size.height * gl.getPixelRatio() * (small ? 0.085 : 0.056);
    const t = u.uTime.value;
    const p = pointer.current;
    if (!p.drag) {
      p.spin += reduced ? 0 : p.speed * dt;
      p.speed *= Math.exp(-2.5 * dt);
      p.spin = THREE.MathUtils.damp(p.spin, Math.round(p.spin / (Math.PI * 2)) * Math.PI * 2, 0.9, dt); // drift back to the front view
    }
    const touch = u.uTouch.value as THREE.Vector3;
    touch.x = (p.x * viewport.width) / 2;
    touch.y = (-p.y * viewport.height) / 2;
    touch.z = THREE.MathUtils.damp(touch.z, p.over && !reduced ? 1 : 0, 6, dt);
    const turn = p.spin + (reduced ? 0 : Math.sin(t * 0.35) * 0.32 + p.x * 0.2);
    const tip = reduced ? 0 : p.y * 0.12;
    const g = group.current.rotation;
    g.y = reduced ? turn : THREE.MathUtils.damp(g.y, turn, 9, dt);
    g.x = reduced ? tip : THREE.MathUtils.damp(g.x, tip, 4, dt);
    // On-demand rendering still needs enough frames to settle.
    if (!moving && (Math.abs(u.uProgress.value - target) > 0.002 || Math.abs(g.y - turn) > 0.002 || Math.abs(p.speed) > 0.01)) invalidate();
  });

  return (
    <group ref={group} scale={Math.min(viewport.width / 6.4, viewport.height / 5.2)}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial ref={material} vertexShader={VERTEX} fragmentShader={FRAGMENT} uniforms={uniforms} transparent depthWrite={false} />
      </points>
    </group>
  );
}

export default function MorphScene({ active, ...rest }: Props) {
  return (
    <Canvas flat dpr={[1, 1.75]} camera={{ position: [0, 0, 12.5], fov: 32 }} frameloop={!active ? "never" : rest.moving ? "always" : "demand"} gl={{ antialias: false, alpha: true }} style={{ touchAction: "pan-y" }}>
      <Points {...rest} />
    </Canvas>
  );
}
