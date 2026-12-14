"use client";
/**
 * Design 2 stage: scroll drives a continuous camera through the Figma scene renders,
 * after the Dribbble reference ("Altura", Shahriar Sohag): it never stops moving, and it
 * changes rooms with camera moves (focus-and-zoom, whip pan, pull back, tilt, dusk), not cuts.
 *
 * Each render has a depth map (public/img/walk/depth, made with Depth Anything V2), so the
 * camera moves in 2.5D: near things (steps, sofas, trees) grow and slide more than the far
 * ridges. `progress.current` runs 0 … chapters − 1 (+ rest), set by the page from scroll.
 * The hotspot layer (`layer`) follows the resting camera so pins stay on their spot.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject, type RefObject } from "react";
import * as THREE from "three";
import { images } from "@/lib/images";
import { chapters, sceneXform, toScreen } from "./walkthrough.config";

export const DWELL = 0.34; // share of each chapter's scroll spent on its own shot before moving on
const OVER = 1.06; // overscan so camera moves never reveal an edge
const DRIFT = 0.12; // forward drift while a chapter rests (the camera never stops)
const NAVY = "0.075, 0.176, 0.286"; // #132d49, the cutaway backdrop
const MODES = { walk: 0, whip: 1, pull: 2, tilt: 3, dusk: 4 } as const;

const depthSrc = (src: string) => src.replace("/img/walk/", "/img/walk/depth/").replace(/\.jpg$/, "-depth.png");

const vert = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const frag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uA, uB, uDA, uDB;
uniform vec4 uXA, uXB;       // K.xy, O.xy  (image uv = screen uv * K + O, both y-up)
uniform float uBoxA, uBoxB;  // 1 = contained scene on navy
uniform vec2 uC;             // focus point on screen (y-up)
uniform vec3 uCam;           // resting camera on scene A: dolly, truck x, truck y
uniform float uT, uMode, uTime, uAsp;

const float OVER = ${OVER.toFixed(3)};
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

vec3 scene(sampler2D t, vec4 X, float box, vec2 q) {
  vec2 iu = q * X.xy + X.zw;
  vec3 c = texture2D(t, clamp(iu, 0.001, 0.999)).rgb;
  if (box > 0.5) {
    vec2 e = step(vec2(0.0), iu) * step(iu, vec2(1.0));
    c = mix(vec3(${NAVY}), c, e.x * e.y);
  }
  return c;
}

// 2.5D camera: find the source point whose depth puts it under this pixel (2 refinements).
// Near pixels (depth 1) scale with the dolly far more than distant ones, and shift more when trucking.
vec2 project(sampler2D d, vec4 X, vec2 s, vec2 c, vec3 cam) {
  vec2 q = s;
  for (int i = 0; i < 2; i++) {
    float z = texture2D(d, clamp(q * X.xy + X.zw, 0.001, 0.999)).r;
    float k = OVER * (1.0 + cam.x * (0.2 + 0.8 * z));
    q = c + (s - c - cam.yz * (z - 0.3)) / k;
  }
  return q;
}

vec3 shot(sampler2D t, sampler2D d, vec4 X, float box, vec2 s, vec2 c, vec3 cam) {
  return scene(t, X, box, project(d, X, s, c, cam));
}

// forward motion blur toward c
vec3 shotRush(sampler2D t, sampler2D d, vec4 X, float box, vec2 s, vec2 c, vec3 cam, float blur) {
  vec3 acc = vec3(0.0);
  float j = hash(s * 913.0 + uTime) * 0.9;
  for (int k = 0; k < 10; k++) {
    float f = (float(k) + j) / 9.9;
    acc += shot(t, d, X, box, c + (s - c) * (1.0 - blur * f), c, cam);
  }
  return acc / 10.0;
}

// whip pan / tilt: A swings out, B swings in, joined edge to edge (GAP hides the seam in the blur)
const float GAP = 1.06;
vec3 whipAt(vec2 s, float o, float vert, vec3 camA) {
  if (vert < 0.5) {
    float v = s.x + o * GAP;                       // camera turns right: the view slides left
    if (v < 1.03) return shot(uA, uDA, uXA, uBoxA, vec2(v, s.y), vec2(0.5), camA);
    return shot(uB, uDB, uXB, uBoxB, vec2(v - GAP, s.y), vec2(0.5), vec3(0.0));
  }
  float v = s.y - o * GAP;                         // camera tilts down: the view slides up
  if (v > -0.03) return shot(uA, uDA, uXA, uBoxA, vec2(s.x, v), vec2(0.5), camA);
  return shot(uB, uDB, uXB, uBoxB, vec2(s.x, v + GAP), vec2(0.5), vec3(0.0));
}

void main() {
  vec2 s = vUv;
  float t = uT;
  float e = t * t * (3.0 - 2.0 * t);
  vec3 col;

  if (t <= 0.0) {
    col = shot(uA, uDA, uXA, uBoxA, s, uC, uCam);
  } else if (uMode < 0.5) {
    // WALK (focus and zoom): lock onto the focus point and zoom hard into it; the edges
    // streak outward while the focus stays sharp, then the next scene arrives zoomed in and settles
    vec3 ca = vec3(uCam.x + pow(e, 1.8) * 3.2, uCam.yz);
    vec3 a = shotRush(uA, uDA, uXA, uBoxA, s, uC, ca, 0.22 * smoothstep(0.05, 0.8, e));
    float cb = 1.5 * (1.0 - e) * (1.0 - e);
    vec3 b = shotRush(uB, uDB, uXB, uBoxB, s, uC, vec3(cb, 0.0, 0.0), 0.2 * (1.0 - smoothstep(0.4, 1.0, e)));
    col = mix(a, b, smoothstep(0.4, 0.62, t));
  } else if (uMode < 1.5 || (uMode > 2.5 && uMode < 3.5)) {
    // WHIP (sideways) or TILT (down): a fast swing with heavy motion blur, like a handheld turn
    float vert = uMode < 1.5 ? 0.0 : 1.0;
    vec2 axis = vert < 0.5 ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    float o = smoothstep(0.22, 0.78, t);          // a quick snap in the middle: sharp shots either side
    float speed = 4.0 * o * (1.0 - o);
    vec3 ca = vec3(uCam.x + 0.15 * e, uCam.yz);
    vec3 acc = vec3(0.0);
    float j = hash(vUv * 731.0 + uTime) - 0.5;      // jitter the taps: a smooth smear, not ghost copies
    for (int k = 0; k < 10; k++) {
      float f = (float(k) + j) / 9.0 - 0.5;
      acc += whipAt(s + axis * f * 0.2 * speed * speed, o, vert, ca);
    }
    col = acc / 10.0;
  } else if (uMode < 2.5) {
    // PULL: keep easing into the room as it dissolves into the wide view drawing back
    vec3 a = shotRush(uA, uDA, uXA, uBoxA, s, vec2(0.5), vec3(uCam.x + 0.6 * e, uCam.yz), 0.06 * sin(3.14159 * t));
    float cb = 0.75 * (1.0 - e) * (1.0 - e);
    vec3 b = shotRush(uB, uDB, uXB, uBoxB, s, vec2(0.5), vec3(cb, 0.0, 0.0), 0.08 * (1.0 - e));
    col = mix(a, b, smoothstep(0.18, 0.7, t));
  } else {
    // DUSK: the light drains to blue, then the villa lights up at night
    vec3 a = shot(uA, uDA, uXA, uBoxA, s, uC, vec3(uCam.x + 0.3 * e, uCam.yz));
    float lum = dot(a, vec3(0.299, 0.587, 0.114));
    a = mix(a, vec3(lum) * vec3(0.42, 0.52, 0.78), smoothstep(0.0, 0.6, t) * 0.85);
    a *= mix(1.0, 0.55, smoothstep(0.1, 0.6, t));
    vec3 b = shot(uB, uDB, uXB, uBoxB, s, vec2(0.5), vec3(0.22 * (1.0 - e), 0.0, 0.0));
    col = mix(a, b, smoothstep(0.35, 0.9, t));
  }

  vec2 v = vUv - 0.5;
  col *= 1.0 - dot(v, v) * 0.35;
  col += (hash(vUv * 1000.0 + uTime) - 0.5) * 0.02;
  gl_FragColor = vec4(col, 1.0);
}
`;

const toUp = (K: number[], O: number[]) => new THREE.Vector4(K[0], K[1], O[0], 1 - K[1] - O[1]);

function Stage({ progress, onReady, reduced, layer }: { progress: MutableRefObject<number>; onReady: () => void; reduced: boolean; layer: RefObject<HTMLDivElement | null> }) {
  const { size, pointer, invalidate } = useThree();
  const tex = useMemo(() => {
    const loader = new THREE.TextureLoader();
    let left = chapters.length * 2;
    const done = () => { if (--left === 0) requestAnimationFrame(() => { invalidate(); onReady(); }); };
    const color = chapters.map((c) =>
      loader.load(images[c.image].src, (t) => { t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; done(); }),
    );
    const depth = chapters.map((c) =>
      loader.load(depthSrc(images[c.image].src), (t) => { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; done(); }),
    );
    return { color, depth };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const asp = useMemo(() => chapters.map((c) => images[c.image].width / images[c.image].height), []);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uA: { value: null }, uB: { value: null }, uDA: { value: null }, uDB: { value: null },
          uXA: { value: new THREE.Vector4() }, uXB: { value: new THREE.Vector4() },
          uBoxA: { value: 0 }, uBoxB: { value: 0 }, uC: { value: new THREE.Vector2(0.5, 0.5) },
          uCam: { value: new THREE.Vector3() }, uT: { value: 0 }, uMode: { value: 0 }, uTime: { value: 0 }, uAsp: { value: 1 },
        },
      }),
    [],
  );
  useEffect(() => () => { mat.dispose(); [...tex.color, ...tex.depth].forEach((t) => t.dispose()); }, [mat, tex]);

  const smooth = useRef(0);
  const ptr = useRef(new THREE.Vector2());
  useFrame((state, dt) => {
    const N = chapters.length;
    const k = reduced ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 7);
    smooth.current += (progress.current - smooth.current) * k;
    const p = Math.max(0, Math.min(N - 1 + 0.999, smooth.current));
    const i = Math.min(N - 1, Math.floor(p));
    const local = p - i;
    const j = Math.min(N - 1, i + 1);
    const move = i >= N - 1 ? 0 : Math.min(1, Math.max(0, (local - DWELL) / (1 - DWELL)));
    const W = size.width, H = size.height;
    const c = chapters[i];
    const xa = sceneXform(c, W, H, asp[i]);
    const xb = sceneXform(chapters[j], W, H, asp[j]);
    const [fx, fy] = toScreen(xa, c.focus[0], c.focus[1]);
    const cx = Math.min(0.88, Math.max(0.12, fx)), cy = Math.min(0.88, Math.max(0.12, fy));

    // the camera never stops: a slow dolly toward the focus with a gentle truck, through the whole rest
    const rest = i >= N - 1 ? Math.min(1, local / 0.6) : Math.min(1, local / DWELL);
    const side = i % 2 === 0 ? 1 : -1;
    if (!reduced && W >= 1024) ptr.current.lerp(pointer, 1 - Math.exp(-Math.min(dt, 0.05) * 3));
    const dolly = DRIFT * rest;
    const tx = 0.03 * side * rest + ptr.current.x * 0.018;
    const ty = ptr.current.y * 0.012;

    const u = mat.uniforms;
    u.uA.value = tex.color[i];
    u.uB.value = tex.color[j];
    u.uDA.value = tex.depth[i];
    u.uDB.value = tex.depth[j];
    u.uXA.value.copy(toUp(xa.K, xa.O));
    u.uXB.value.copy(toUp(xb.K, xb.O));
    u.uBoxA.value = xa.box ? 1 : 0;
    u.uBoxB.value = xb.box ? 1 : 0;
    u.uC.value.set(cx, 1 - cy);
    u.uCam.value.set(dolly, tx, ty);
    u.uT.value = move;
    u.uMode.value = MODES[c.out ?? "walk"];
    u.uAsp.value = W / H;
    u.uTime.value = state.clock.elapsedTime % 100;

    // hotspots ride with the resting camera (mid-depth approximation of the 2.5D move)
    const el = layer.current;
    if (el) {
      const scale = OVER * (1 + dolly * 0.6);
      el.style.transformOrigin = `${(cx * 100).toFixed(2)}% ${(cy * 100).toFixed(2)}%`;
      el.style.transform = `translate(${(tx * 0.2 * W).toFixed(1)}px, ${(-ty * 0.2 * H).toFixed(1)}px) scale(${scale.toFixed(4)})`;
    }
  });

  return (
    <mesh frustumCulled={false} material={mat}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}

export default function WalkStage({
  progress, active, reduced, onReady, layer,
}: { progress: MutableRefObject<number>; active: boolean; reduced: boolean; onReady: () => void; layer: RefObject<HTMLDivElement | null> }) {
  return (
    <Canvas dpr={[1, 1.5]} frameloop={active ? "always" : "never"} gl={{ antialias: false, powerPreference: "high-performance" }} flat linear aria-hidden>
      <Stage progress={progress} onReady={onReady} reduced={reduced} layer={layer} />
    </Canvas>
  );
}
