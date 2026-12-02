"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";
import { CHAPTERS, KIND_LABEL, optimizedSrc, type Chapter } from "@/lib/career";

export const BEAT_SPACING = 8;
const START_Z = 8;
const END_Z = -(CHAPTERS.length - 1) * BEAT_SPACING - 14;
const STEP = 0.04;
const FLOOR_Y = -1.4;

const gauss = (x: number, s: number) => Math.exp(-(x * x) / (2 * s * s));

function traceY(z: number) {
  let y = 0;
  for (let i = 0; i < CHAPTERS.length; i++) {
    const dz = z + i * BEAT_SPACING;
    if (Math.abs(dz) > 4) continue;
    y +=
      0.24 * gauss(dz - 1.9, 0.35) -
      0.4 * gauss(dz - 0.42, 0.1) +
      2.6 * gauss(dz, 0.12) -
      0.75 * gauss(dz + 0.38, 0.12) +
      0.5 * gauss(dz + 2.1, 0.45);
  }
  return y;
}

const traceX = (z: number) => Math.sin(z * 0.11) * 0.9;

type Palette = {
  bg: string;
  trace: string;
  ghost: string;
  head: string;
  halo: string;
  beadOn: string;
  beadOff: string;
  grid: string;
  dust: string;
  frame: string;
  cardBg: string;
  cardInk: string;
  cardMuted: string;
  cardLine: string;
  headingFont: string;
};

const LIGHT: Palette = {
  bg: "#F4FAED",
  trace: "#18280E",
  ghost: "#18280E",
  head: "#18280E",
  halo: "#B2EB76",
  beadOn: "#7BC043",
  beadOff: "#C9D8BC",
  grid: "#18280E",
  dust: "#4A5B38",
  frame: "#18280E",
  cardBg: "#FFFFFF",
  cardInk: "#090F05",
  cardMuted: "#4A5B38",
  cardLine: "rgba(24,40,14,0.18)",
  headingFont: "'Faculty Glyphic', serif",
};

const DARK: Palette = {
  bg: "#000000",
  trace: "#FFFFFF",
  ghost: "#FFFFFF",
  head: "#FFFFFF",
  halo: "#8B5CF6",
  beadOn: "#C4B5FD",
  beadOff: "#3F3F46",
  grid: "#FFFFFF",
  dust: "#A1A1AA",
  frame: "#FFFFFF",
  cardBg: "#0A0A0A",
  cardInk: "#FAFAFA",
  cardMuted: "#A78BFA",
  cardLine: "rgba(255,255,255,0.16)",
  headingFont: "'Instrument Serif', serif",
};

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function makeCardTexture(chapter: Chapter, p: Palette) {
  const W = 768;
  const H = 960;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = p.cardBg;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = p.cardLine;
  ctx.lineWidth = 1;
  for (let x = 48; x < W; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, H);
    ctx.stroke();
  }
  for (let y = 48; y < H; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(W, y + 0.5);
    ctx.stroke();
  }
  ctx.fillStyle = p.cardBg;
  ctx.globalAlpha = 0.7;
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 1;

  ctx.strokeStyle = p.cardInk;
  ctx.lineWidth = 3;
  const t = 36;
  const corners: [number, number, number, number][] = [
    [18, 18, 1, 1],
    [W - 18, 18, -1, 1],
    [18, H - 18, 1, -1],
    [W - 18, H - 18, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * t, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + dy * t);
    ctx.stroke();
  }

  ctx.fillStyle = p.cardMuted;
  ctx.font = "500 26px 'Geist Mono', monospace";
  ctx.fillText(`${KIND_LABEL[chapter.kind].toUpperCase()}  ·  ${chapter.period.toUpperCase()}`, 64, 104);

  ctx.fillStyle = p.cardInk;
  ctx.font = `300px ${p.headingFont}`;
  ctx.fillText(chapter.year, 52, 470);

  ctx.font = "600 46px Inter, sans-serif";
  const roleLines = wrapText(ctx, chapter.role, W - 128).slice(0, 3);
  let y = H - 120 - (roleLines.length - 1) * 56;
  for (const l of roleLines) {
    ctx.fillText(l, 64, y);
    y += 56;
  }
  ctx.fillStyle = p.cardMuted;
  ctx.font = "400 30px Inter, sans-serif";
  ctx.fillText(chapter.org, 64, H - 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function useTrace(p: Palette) {
  return useMemo(() => {
    const pts: number[] = [];
    for (let z = START_Z; z >= END_Z; z -= STEP) {
      pts.push(traceX(z), traceY(z), z);
    }
    const geometry = new MeshLineGeometry();
    geometry.setPoints(pts);
    const main = new MeshLineMaterial({
      color: new THREE.Color(p.trace),
      lineWidth: 0.07,
      sizeAttenuation: 1,
      resolution: new THREE.Vector2(1, 1),
      visibility: 0,
    });
    const ghost = new MeshLineMaterial({
      color: new THREE.Color(p.ghost),
      lineWidth: 0.035,
      sizeAttenuation: 1,
      resolution: new THREE.Vector2(1, 1),
      opacity: 0.14,
    });
    for (const m of [main, ghost]) {
      m.transparent = true;
      m.depthWrite = false;
    }
    return { geometry, main, ghost };
  }, [p]);
}

function Grid({ p }: { p: Palette }) {
  const { minor, major } = useMemo(() => {
    const make = (step: number) => {
      const v: number[] = [];
      for (let x = -10; x <= 10.001; x += step) v.push(x, FLOOR_Y, START_Z, x, FLOOR_Y, END_Z);
      for (let z = START_Z; z >= END_Z; z -= step) v.push(-10, FLOOR_Y, z, 10, FLOOR_Y, z);
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
      return g;
    };
    return { minor: make(0.5), major: make(2.5) };
  }, []);

  return (
    <group>
      <lineSegments geometry={minor}>
        <lineBasicMaterial color={p.grid} transparent opacity={0.06} depthWrite={false} />
      </lineSegments>
      <lineSegments geometry={major}>
        <lineBasicMaterial color={p.grid} transparent opacity={0.16} depthWrite={false} />
      </lineSegments>
    </group>
  );
}

function Dust({ p }: { p: Palette }) {
  const geometry = useMemo(() => {
    const count = 600;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = FLOOR_Y + Math.random() * 7;
      arr[i * 3 + 2] = START_Z - Math.random() * (START_Z - END_Z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);
  return (
    <points geometry={geometry}>
      <pointsMaterial color={p.dust} size={0.035} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}

type Plate = { tex: THREE.Texture; w: number; h: number; key: string };

function useChapterPlates(p: Palette, isDark: boolean) {
  const [plates, setPlates] = useState<Plate[][]>(() => CHAPTERS.map(() => []));

  useEffect(() => {
    let cancelled = false;
    const created: THREE.Texture[] = [];
    const loader = new THREE.TextureLoader();

    (async () => {
      try {
        await document.fonts.ready;
      } catch {}
      if (cancelled) return;
      const next: Plate[][] = CHAPTERS.map((c) => {
        if (c.images.length) return [];
        const tex = makeCardTexture(c, p);
        created.push(tex);
        return [{ tex, w: 2.2, h: 2.75, key: `${c.id}-card` }];
      });
      setPlates(next.map((a) => [...a]));

      CHAPTERS.forEach((c, ci) => {
        c.images.forEach((img, k) => {
          loader.load(optimizedSrc(img.src, 828), (tex) => {
            if (cancelled) {
              tex.dispose();
              return;
            }
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = 4;
            created.push(tex);
            const aspect = img.w / img.h;
            const w = aspect < 1 ? 3 * aspect : 3.8;
            const h = aspect < 1 ? 3 : 3.8 / aspect;
            setPlates((prev) => {
              const copy = prev.map((a) => [...a]);
              copy[ci] = [...copy[ci], { tex, w, h, key: `${c.id}-${k}` }].sort((a, b) => a.key.localeCompare(b.key));
              return copy;
            });
          });
        });
      });
    })();

    return () => {
      cancelled = true;
      created.forEach((t) => t.dispose());
    };
  }, [p, isDark]);

  return plates;
}

function ChapterPlates({
  index,
  plates,
  progress,
  p,
  hovered,
  setHovered,
  onOpen,
  pointer,
}: {
  index: number;
  plates: Plate[];
  progress: MotionValue<number>;
  p: Palette;
  hovered: number | null;
  setHovered: (i: number | null) => void;
  onOpen: (i: number) => void;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const group = useRef<THREE.Group>(null);
  const mats = useRef<THREE.MeshBasicMaterial[]>([]);
  const frames = useRef<THREE.MeshBasicMaterial[]>([]);
  const c = -index * BEAT_SPACING;
  const base = new THREE.Vector3(traceX(c) + 2.9, 1.25, c - 0.6);
  const flip = index % 2 === 0 ? 1 : -1;

  useFrame((state, dt) => {
    if (!group.current) return;
    const s = progress.get();
    const a = 1 - Math.min(Math.abs(s - index), 1.6) / 1.6;
    const isHover = hovered === index;
    const target = 0.78 + 0.22 * a + (isHover ? 0.05 : 0);
    const k = 1 - Math.pow(0.002, dt);
    const sc = THREE.MathUtils.lerp(group.current.scale.x, target, k);
    group.current.scale.setScalar(sc);
    group.current.position.y = base.y + Math.sin(state.clock.elapsedTime * 0.8 + index) * 0.06 + (1 - a) * -0.4;
    const ry = -0.38 + (isHover ? pointer.current.x * 0.25 : 0);
    const rx = isHover ? -pointer.current.y * 0.12 : 0;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, ry, k);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, rx, k);
    const op = 0.18 + 0.82 * a;
    mats.current.forEach((m) => m && (m.opacity = op));
    frames.current.forEach((m) => m && (m.opacity = op * 0.35));
  });

  if (!plates.length) return null;

  return (
    <group ref={group} position={base} rotation={[0, -0.38, 0]}>
      {plates.map((pl, k) => {
        const off: [number, number, number] = [k * 1.05, -k * 0.3 * flip, -k * 0.9];
        return (
          <group key={pl.key} position={off} rotation={[0, k * 0.08, (k % 2 ? -0.035 : 0.03) * flip]}>
            <mesh position={[0, 0, -0.01]}>
              <planeGeometry args={[pl.w + 0.06, pl.h + 0.06]} />
              <meshBasicMaterial
                ref={(m) => {
                  if (m) frames.current[k] = m;
                }}
                color={p.frame}
                transparent
                opacity={0.3}
                toneMapped={false}
              />
            </mesh>
            <mesh
              onPointerOver={(e: ThreeEvent<PointerEvent>) => {
                e.stopPropagation();
                setHovered(index);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHovered(null);
                document.body.style.cursor = "";
              }}
              onClick={(e: ThreeEvent<MouseEvent>) => {
                e.stopPropagation();
                onOpen(index);
              }}
            >
              <planeGeometry args={[pl.w, pl.h]} />
              <meshBasicMaterial
                ref={(m) => {
                  if (m) mats.current[k] = m;
                }}
                map={pl.tex}
                transparent
                toneMapped={false}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Beads({ progress, p }: { progress: MotionValue<number>; p: Palette }) {
  const mats = useRef<THREE.MeshBasicMaterial[]>([]);
  const on = useMemo(() => new THREE.Color(p.beadOn), [p]);
  const off = useMemo(() => new THREE.Color(p.beadOff), [p]);
  useFrame(() => {
    const s = progress.get();
    mats.current.forEach((m, i) => {
      if (!m) return;
      const lit = THREE.MathUtils.clamp((s - i + 0.4) * 3, 0, 1);
      m.color.copy(off).lerp(on, lit);
    });
  });
  return (
    <group>
      {CHAPTERS.map((ch, i) => {
        const z = -i * BEAT_SPACING;
        return (
          <group key={ch.id}>
            <mesh position={[traceX(z), traceY(z) + 0.02, z]}>
              <sphereGeometry args={[0.11, 20, 20]} />
              <meshBasicMaterial
                ref={(m) => {
                  if (m) mats.current[i] = m;
                }}
                color={p.beadOff}
                toneMapped={false}
              />
            </mesh>
            <mesh position={[traceX(z), (traceY(z) + FLOOR_Y) / 2, z]}>
              <boxGeometry args={[0.008, traceY(z) - FLOOR_Y, 0.008]} />
              <meshBasicMaterial color={p.grid} transparent opacity={0.18} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Rig({
  progress,
  p,
  pointer,
}: {
  progress: MotionValue<number>;
  p: Palette;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const { camera, size } = useThree();
  const trace = useTrace(p);
  const head = useRef<THREE.Group>(null);
  const look = useRef(new THREE.Vector3(0, 0.8, -2));
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const portrait = size.width < size.height;

  useEffect(() => {
    trace.main.resolution.set(size.width, size.height);
    trace.ghost.resolution.set(size.width, size.height);
  }, [size, trace]);

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = portrait ? 62 : 45;
    cam.updateProjectionMatrix();
  }, [camera, portrait]);

  useEffect(
    () => () => {
      trace.geometry.dispose();
      trace.main.dispose();
      trace.ghost.dispose();
    },
    [trace]
  );

  useFrame((state, dt) => {
    const s = progress.get();
    const zF = -s * BEAT_SPACING;
    const k = 1 - Math.pow(0.0015, dt);

    const side = portrait ? 0.6 : 0;
    tmp.set(traceX(zF) - 2.4 + side + pointer.current.x * 0.6, 2.4 - pointer.current.y * 0.35, zF + (portrait ? 9.5 : 7.4));
    camera.position.lerp(tmp, k);
    tmp.set(traceX(zF) + (portrait ? 1.1 : 1.5), 0.85, zF - 1.6);
    look.current.lerp(tmp, k);
    camera.lookAt(look.current);

    const zHead = zF - 1.25;
    trace.main.visibility = THREE.MathUtils.clamp((START_Z - zHead) / (START_Z - END_Z), 0, 1);
    if (head.current) {
      head.current.position.set(traceX(zHead), traceY(zHead), zHead);
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 6) * 0.12;
      head.current.children[1]?.scale.setScalar(pulse);
    }
  });

  return (
    <>
      <mesh geometry={trace.geometry} material={trace.ghost} />
      <mesh geometry={trace.geometry} material={trace.main} />
      <group ref={head}>
        <mesh>
          <sphereGeometry args={[0.1, 20, 20]} />
          <meshBasicMaterial color={p.head} toneMapped={false} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.26, 24, 24]} />
          <meshBasicMaterial color={p.halo} transparent opacity={0.45} depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
    </>
  );
}

export function HeartbeatScene({
  progress,
  isDark,
  onOpen,
}: {
  progress: MotionValue<number>;
  isDark: boolean;
  onOpen: (i: number) => void;
}) {
  const p = isDark ? DARK : LIGHT;
  const plates = useChapterPlates(p, isDark);
  const [hovered, setHovered] = useState<number | null>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      camera={{ fov: 45, near: 0.1, far: 90, position: [-2.4, 2.4, 14] }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <color attach="background" args={[p.bg]} />
      <fog attach="fog" args={[p.bg, 9, 34]} />
      <Grid p={p} />
      <Dust p={p} />
      <Beads progress={progress} p={p} />
      <Rig progress={progress} p={p} pointer={pointer} />
      {CHAPTERS.map((c, i) => (
        <ChapterPlates
          key={`${c.id}-${isDark ? "d" : "l"}`}
          index={i}
          plates={plates[i]}
          progress={progress}
          p={p}
          hovered={hovered}
          setHovered={setHovered}
          onOpen={onOpen}
          pointer={pointer}
        />
      ))}
    </Canvas>
  );
}
