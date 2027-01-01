"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";
import { Mesh, Program, Renderer, Texture, Triangle } from "ogl";
import { drawDog, stride, type DogState, type DogTint } from "@/components/park/dog";
import { fragment, vertex } from "@/components/park/wind";

const ART_W = 2048;
const ART_H = 1152;
const HOME = { x: 1118, y: 903 };
const DOG_SIZE = 58;
const TROT = 150;
const RUN = 370;

const DAY = {
  dog: { body: "#15271a", far: "#26432c", rim: "#f3f0b6", rimAlpha: 0.66, shadowAlpha: 0.32 } satisfies DogTint,
  leaves: ["#37613a", "#55803f", "#86a352"],
  bird: "#6d9877",
};
const NIGHT = {
  dog: { body: "#04080c", far: "#0a151b", rim: "#9cc0c0", rimAlpha: 0.6, shadowAlpha: 0.3 } satisfies DogTint,
  leaves: ["#0d1f28", "#16323c", "#24474f"],
  bird: "#3b6068",
};

type Leaf = { x: number; y: number; vx: number; vy: number; spin: number; angle: number; flip: number; size: number; color: number; ground: number; rest: number };
type Firefly = { x: number; y: number; seed: number };
type Point = { x: number; y: number };

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

export function ParkScene({ stageRef, night }: { stageRef: RefObject<HTMLDivElement | null>; night: boolean }) {
  const windRef = useRef<HTMLCanvasElement>(null);
  const lifeRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    const stage = stageRef.current;
    const wind = windRef.current;
    const life = lifeRef.current;
    const img = stage?.querySelector<HTMLImageElement>(night ? "img[data-scene=night]" : "img[data-scene=day]");
    const ctx = life?.getContext("2d");
    if (!stage || !wind || !life || !img || !ctx) return;

    const theme = night ? NIGHT : DAY;
    const view = { x: 0, y: 0, w: ART_W, h: ART_H, scale: 1, res: 1 };
    const dog: DogState = { ...HOME, dir: 1, phase: 0, run: 0, sit: 1, hop: 0, wag: 0.3, time: 0 };

    let gl: { render: (time: number, gust: number[]) => void; resize: () => void; destroy: () => void } | null = null;
    if (!reduce) {
      try {
        const renderer = new Renderer({ canvas: wind, dpr: 1, alpha: false });
        const texture = new Texture(renderer.gl, { generateMipmaps: false, minFilter: renderer.gl.LINEAR });
        const program = new Program(renderer.gl, {
          vertex,
          fragment,
          depthTest: false,
          uniforms: {
            tMap: { value: texture },
            uView: { value: [0, 0, ART_W, ART_H] },
            uTime: { value: 0 },
            uGust: { value: [0, 0, 0] },
            uNight: { value: night ? 1 : 0 },
          },
        });
        const mesh = new Mesh(renderer.gl, { geometry: new Triangle(renderer.gl), program });
        gl = {
          render: (time, gust) => {
            if (!texture.image) texture.image = img;
            program.uniforms.uTime.value = time;
            program.uniforms.uGust.value = gust;
            renderer.render({ scene: mesh });
          },
          resize: () => {
            renderer.setSize(Math.round(stage.clientWidth * view.res), Math.round(stage.clientHeight * view.res));
            wind.style.width = "100%";
            wind.style.height = "100%";
            program.uniforms.uView.value = [view.x, view.y, view.w, view.h];
          },
          destroy: () => {
            renderer.gl.deleteTexture(texture.texture);
            program.remove();
          },
        };
      } catch {
        gl = null;
      }
    }

    const resize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const [px, py] = getComputedStyle(img).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
      const scale = Math.max(w / ART_W, h / ART_H);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      Object.assign(view, { scale, w: w / scale, h: h / scale, res: Math.min(dpr, Math.max(1, 1 / scale)) });
      view.x = (ART_W - view.w) * px;
      view.y = (ART_H - view.h) * py;
      life.width = Math.round(w * dpr);
      life.height = Math.round(h * dpr);
      gl?.resize();
      const k = scale * dpr;
      ctx.setTransform(k, 0, 0, k, -view.x * k, -view.y * k);
    };

    const light = { w: 256, h: 144, data: new Uint8ClampedArray(0) };
    const readLight = () => {
      const small = document.createElement("canvas");
      small.width = light.w;
      small.height = light.h;
      const c = small.getContext("2d", { willReadFrequently: true });
      if (!c) return;
      c.drawImage(img, 0, 0, light.w, light.h);
      light.data = c.getImageData(0, 0, light.w, light.h).data;
    };
    const openSky = (x: number, y: number) => {
      const i = (Math.floor((y / ART_H) * light.h) * light.w + Math.floor((x / ART_W) * light.w)) * 4;
      const g = light.data[i + 1] ?? 0;
      return clamp((g - (night ? 42 : 125)) / (night ? 24 : 45), 0, 1);
    };

    const leaves: Leaf[] = [];
    const addLeaf = (at?: Point) => {
      const x = at?.x ?? rand(Math.max(view.x, 320), Math.min(view.x + view.w, 1560));
      const y = at?.y ?? 250 + clamp((x - 300) / 700, 0, 1) * 210 + rand(-30, 20);
      leaves.push({
        x,
        y,
        vx: rand(6, 20),
        vy: rand(8, 20),
        spin: rand(-1.4, 1.4),
        angle: rand(0, 6.28),
        flip: rand(0, 6.28),
        size: rand(7, 11.5),
        color: Math.floor(rand(0, theme.leaves.length)),
        ground: rand(905, 1040),
        rest: 0,
      });
    };
    const fireflies: Firefly[] = night
      ? Array.from({ length: 11 }, () => ({ x: rand(view.x + 40, 1680), y: rand(780, 960), seed: rand(0, 100) }))
      : [];

    let flock: { t: number; dir: number; y: number; birds: { dx: number; dy: number; beat: number; size: number }[] } | null = null;
    let nextFlock = 3.5;
    let nextLeaf = 1.2;
    let nextRun = rand(7, 10);
    let route: (Point & { run: boolean })[] = [];
    let pause = 0;
    let speed = 0;
    let gust = [0, 0, 0];
    const pointer = { x: 0, y: 0, dx: 0, dy: 0, inside: false, calledAt: -99, shookAt: -99 };

    const nearDog = () => Math.hypot(pointer.x - dog.x, pointer.y - (dog.y - 42)) < 62;

    const moveDog = (dt: number, time: number) => {
      const left = view.x + 70;
      const right = Math.min(view.x + view.w - 70, 1660);
      const called = pointer.inside && pointer.y > 872 && time - pointer.calledAt < 5;

      if (called) {
        route = [{ x: clamp(pointer.x, left, right), y: clamp(pointer.y, pointer.x > 1160 ? 925 : 905, 1000), run: Math.abs(pointer.x - dog.x) > 320 }];
        pause = 0;
        nextRun = time + rand(6, 9);
      } else if (!route.length && pause <= 0) {
        const away = Math.hypot(dog.x - HOME.x, dog.y - HOME.y) > 6;
        if (away) route = [{ ...HOME, run: false }];
        else if (time > nextRun) {
          const far = Math.max(left, HOME.x - rand(620, 820));
          route = [
            { x: (HOME.x + far) / 2, y: 955, run: true },
            { x: far, y: 985, run: true },
            { x: far + 190, y: 1000, run: true },
            { ...HOME, run: false },
          ];
          nextRun = time + rand(17, 26);
        }
      }

      const target = route[0];
      let goal = 0;
      if (target) {
        const dx = target.x - dog.x;
        const dy = target.y - dog.y;
        const dist = Math.hypot(dx, dy);
        const last = route.length === 1;
        if (dist < (last ? 5 : 40)) {
          route.shift();
          if (last && !called) pause = 0.4;
        } else {
          goal = target.run ? RUN : TROT;
          if (last) goal = Math.min(goal, 40 + dist * 1.9);
          if (dog.sit < 0.35) {
            speed += clamp(goal - speed, -620 * dt, 420 * dt);
            const go = Math.min(speed * dt, dist);
            dog.x += (dx / dist) * go;
            dog.y += (dy / dist) * go;
            dog.phase += go / (stride(dog.run) * DOG_SIZE);
          }
          if (Math.abs(dx) > 4 && dog.sit < 0.6) dog.dir += clamp(Math.sign(dx) - dog.dir, -9 * dt, 9 * dt);
        }
      }
      if (!goal) {
        speed = Math.max(0, speed - 700 * dt);
        pause -= dt;
        const look = called ? pointer.x - dog.x : 1300 - dog.x;
        if (Math.abs(look) > 24) dog.dir += clamp(Math.sign(look) - dog.dir, -7 * dt, 7 * dt);
      }
      dog.sit = clamp(dog.sit + (goal ? -4 : speed < 20 ? 2.6 : 0) * dt, 0, 1);
      dog.run += clamp(clamp((speed - 190) / 130, 0, 1) - dog.run, -3 * dt, 3 * dt);
      dog.wag += clamp((nearDog() || called ? 1 : 0.15) - dog.wag, -1.4 * dt, 4 * dt);
      dog.hop = dog.hop > 0 && dog.hop < 1 ? dog.hop + dt * 2.3 : 0;
    };

    const drawLeaf = (leaf: Leaf) => {
      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.angle);
      ctx.scale(1, 0.25 + 0.75 * Math.abs(Math.cos(leaf.flip)));
      ctx.globalAlpha = leaf.rest ? clamp(1 - leaf.rest / 3, 0, 0.9) : 0.9;
      ctx.fillStyle = theme.leaves[leaf.color];
      ctx.beginPath();
      ctx.moveTo(-leaf.size, 0);
      ctx.quadraticCurveTo(-leaf.size * 0.1, -leaf.size * 0.75, leaf.size, 0);
      ctx.quadraticCurveTo(-leaf.size * 0.1, leaf.size * 0.75, -leaf.size, 0);
      ctx.fill();
      ctx.restore();
    };

    const moveLeaves = (dt: number, time: number) => {
      if (time > nextLeaf) {
        if (leaves.length < 8) addLeaf();
        nextLeaf = time + rand(1.2, 2.8);
      }
      for (let i = leaves.length - 1; i >= 0; i--) {
        const leaf = leaves[i];
        if (leaf.y >= leaf.ground) {
          leaf.rest += dt;
          if (leaf.rest > 3) leaves.splice(i, 1);
          continue;
        }
        leaf.flip += dt * 2.3;
        leaf.angle += leaf.spin * dt;
        const push = pointer.inside ? Math.max(0, 1 - Math.hypot(leaf.x - pointer.x, leaf.y - pointer.y) / 110) : 0;
        leaf.vx += push * clamp(pointer.dx, -40, 40) * 9 * dt + (16 + 26 * Math.sin(time * 0.9 + leaf.size * 7) - leaf.vx) * 1.4 * dt;
        leaf.vy += push * clamp(pointer.dy, -40, 20) * 9 * dt + (44 + 16 * Math.cos(leaf.flip) - leaf.vy) * 1.6 * dt;
        leaf.x += leaf.vx * dt;
        leaf.y += leaf.vy * dt;
      }
      pointer.dx *= 0.86;
      pointer.dy *= 0.86;
    };

    const drawBirds = (dt: number, time: number) => {
      if (!flock && time > nextFlock) {
        flock = {
          t: 0,
          dir: Math.random() < 0.7 ? 1 : -1,
          y: rand(430, 505),
          birds: Array.from({ length: Math.round(rand(3, 5)) }, (_, i) => ({ dx: -i * rand(30, 44), dy: (i % 2 ? 1 : -1) * i * rand(6, 11), beat: rand(0, 6), size: rand(9, 12) })),
        };
      }
      if (!flock) return;
      flock.t += dt;
      const travelled = flock.t * 74;
      const start = flock.dir > 0 ? view.x - 30 : Math.min(view.x + view.w, 1640) + 30;
      ctx.strokeStyle = theme.bird;
      ctx.lineCap = "round";
      let visible = false;
      for (const bird of flock.birds) {
        const x = start + flock.dir * (travelled + bird.dx);
        const y = flock.y + bird.dy - travelled * 0.1 + Math.sin(time * 1.3 + bird.beat) * 5;
        if (flock.dir > 0 ? x < 1640 : x > view.x - 30) visible = true;
        if (x < 0 || x > ART_W || y < 0) continue;
        const alpha = openSky(x, y) * 0.85;
        if (alpha < 0.02) continue;
        const glide = Math.sin(time * 0.8 + bird.beat * 3) > 0.55;
        const flap = glide ? 0.25 : Math.sin(time * 9 + bird.beat);
        const s = bird.size;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x - s, y - flap * s * 0.55);
        ctx.quadraticCurveTo(x - s * 0.45, y - s * 0.3 - flap * s * 0.2, x, y);
        ctx.quadraticCurveTo(x + s * 0.45, y - s * 0.3 - flap * s * 0.2, x + s, y - flap * s * 0.55);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (!visible) {
        flock = null;
        nextFlock = time + rand(13, 22);
      }
    };

    const drawFireflies = (time: number) => {
      for (const fly of fireflies) {
        const x = fly.x + Math.sin(time * 0.31 + fly.seed) * 46 + Math.sin(time * 0.83 + fly.seed * 2) * 14;
        const y = fly.y + Math.cos(time * 0.43 + fly.seed) * 24;
        const pulse = Math.max(0, Math.sin(time * 1.1 + fly.seed * 5)) ** 2;
        if (pulse < 0.02) continue;
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 13);
        glow.addColorStop(0, `rgba(236,240,160,${0.95 * pulse})`);
        glow.addColorStop(0.18, `rgba(214,226,120,${0.55 * pulse})`);
        glow.addColorStop(1, "rgba(190,210,100,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(x - 13, y - 13, 26, 26);
      }
    };

    const paint = (dt: number, time: number) => {
      ctx.clearRect(view.x, view.y, view.w, view.h);
      drawBirds(dt, time);
      const size = DOG_SIZE * (1 + (dog.y - 900) / 260);
      drawDog(ctx, { ...dog, time }, size, view.scale * (life.width / stage.clientWidth), theme.dog);
      for (const leaf of leaves) drawLeaf(leaf);
      ctx.globalAlpha = 1;
      drawFireflies(time);
    };

    let frame = 0;
    let last = 0;
    let clock = 0;
    let count = 0;
    let slow = 0;
    let onScreen = true;
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      last = now;
      clock += dt;
      gust[2] *= Math.exp(-dt * 1.6);
      moveDog(dt, clock);
      moveLeaves(dt, clock);
      paint(dt, clock);
      if (gl && count++ % 2 === 0) {
        gl.render(clock, gust);
        if (count === 1) wind.style.opacity = "1";
      }
      slow = dt > 0.045 ? slow + 1 : Math.max(0, slow - 2);
      if (gl && slow > 45) {
        wind.style.opacity = "0";
        gl.destroy();
        gl = null;
      }
      frame = onScreen ? requestAnimationFrame(tick) : 0;
    };
    const play = () => {
      if (reduce || frame || !onScreen || !light.data.length) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      const x = view.x + (e.clientX - box.left) / view.scale;
      const y = view.y + (e.clientY - box.top) / view.scale;
      pointer.dx = x - pointer.x;
      pointer.dy = y - pointer.y;
      pointer.x = x;
      pointer.y = y;
      pointer.inside = e.clientY > box.top && e.clientY < box.bottom && !(e.target as Element).closest?.("a,button");
      if (!pointer.inside) return;
      if (y > 872) pointer.calledAt = clock;
      if (y < 540 && x < 1620 && openSky(x, y) < 0.3 && Math.hypot(pointer.dx, pointer.dy) > 1) {
        gust = [x, y, Math.min(1, gust[2] + 0.12)];
        if (clock - pointer.shookAt > 0.55 && leaves.length < 14) {
          addLeaf({ x: x + rand(-20, 20), y: y + rand(0, 24) });
          pointer.shookAt = clock;
        }
      }
    };
    const onDown = (e: PointerEvent) => {
      onMove(e);
      if (pointer.inside && nearDog() && !dog.hop) dog.hop = 0.01;
    };
    const onLeave = () => {
      pointer.inside = false;
    };

    const begin = () => {
      resize();
      readLight();
      if (reduce) paint(0, 0);
      else play();
    };
    const observer = new ResizeObserver(() => {
      if (!light.data.length) return;
      resize();
      if (reduce) paint(0, 0);
    });
    observer.observe(stage);
    const seen = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      play();
    });
    seen.observe(stage);

    const section = stage.parentElement ?? stage;
    if (img.complete && img.naturalWidth) begin();
    else img.addEventListener("load", begin, { once: true });
    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerdown", onDown, { passive: true });
    section.addEventListener("pointerleave", onLeave);

    return () => {
      onScreen = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      seen.disconnect();
      img.removeEventListener("load", begin);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerdown", onDown);
      section.removeEventListener("pointerleave", onLeave);
      wind.style.opacity = "0";
      gl?.destroy();
    };
  }, [night, reduce, stageRef]);

  return (
    <>
      <canvas ref={windRef} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700" />
      <canvas ref={lifeRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
    </>
  );
}
