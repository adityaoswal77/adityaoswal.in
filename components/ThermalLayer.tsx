"use client";

import { useEffect, useRef, type RefObject } from "react";
import { Mesh, Program, Renderer, Texture, Triangle } from "ogl";

const TRAIL = 14;
const COOL_MS = 900;
const SWEEP_MS = 1900;

const vertex = /* glsl */ `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragment = /* glsl */ `
precision highp float;
uniform sampler2D tMap;
uniform vec3 uTrail[${TRAIL}];
uniform float uSweep;
uniform float uLine;
varying vec2 vUv;

vec3 thermal(float t) {
  vec3 c = mix(vec3(0.02, 0.0, 0.05), vec3(0.42, 0.0, 0.14), smoothstep(0.02, 0.24, t));
  c = mix(c, vec3(0.96, 0.15, 0.04), smoothstep(0.2, 0.42, t));
  c = mix(c, vec3(1.0, 0.72, 0.1), smoothstep(0.4, 0.64, t));
  return mix(c, vec3(1.0, 0.98, 0.86), smoothstep(0.62, 0.9, t));
}

float luma(vec2 uv) {
  return dot(texture2D(tMap, uv).rgb, vec3(0.299, 0.587, 0.114));
}

void main() {
  float heat = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 d = vUv - uTrail[i].xy;
    heat += uTrail[i].z * exp(-dot(d, d) * 95.0);
  }
  float band = (vUv.y - uSweep) * 7.0;
  heat = clamp(max(heat, exp(-band * band)), 0.0, 1.0);

  float alpha = texture2D(tMap, vUv).a * smoothstep(0.06, 0.5, heat);
  if (alpha < 0.004) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float shift = 0.005 * heat;
  float lift = heat * 0.22;
  vec3 color = vec3(
    thermal(luma(vUv + vec2(shift, 0.0)) * 1.25 + lift).r,
    thermal(luma(vUv) * 1.25 + lift).g,
    thermal(luma(vUv - vec2(shift, 0.0)) * 1.25 + lift).b
  );
  float rim = smoothstep(0.08, 0.3, heat) * (1.0 - smoothstep(0.3, 0.62, heat));
  color += vec3(0.12, 0.05, 0.75) * rim;
  color *= 0.84 + 0.16 * sin(gl_FragCoord.y * uLine);

  gl_FragColor = vec4(color * alpha, alpha);
}
`;

/** Heat-camera view of the image underneath: one sweep on load, then wherever the pointer has been. */
export function ThermalLayer({ imageRef }: { imageRef: RefObject<HTMLImageElement | null> }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const img = imageRef.current;
    if (!host || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({ alpha: true, premultipliedAlpha: true, dpr: Math.min(window.devicePixelRatio || 1, 1.5) });
    } catch {
      return;
    }
    const gl = renderer.gl;
    if (!gl) return;
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
    host.appendChild(canvas);

    const trail = Array.from({ length: TRAIL }, () => [0, 0, 0]);
    const texture = new Texture(gl, { generateMipmaps: false, minFilter: gl.LINEAR });
    const program = new Program(gl, {
      vertex,
      fragment,
      transparent: true,
      depthTest: false,
      uniforms: {
        tMap: { value: texture },
        uTrail: { value: trail },
        uSweep: { value: -1 },
        uLine: { value: Math.PI / (2 * renderer.dpr) },
      },
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    let frame = 0;
    let last = 0;
    let sweepStart = 0;
    let head = 0;
    let ready = false;

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 16;
      last = now;

      let active = false;
      const cool = Math.exp(-dt / COOL_MS);
      for (const point of trail) {
        point[2] = point[2] < 0.02 ? 0 : point[2] * cool;
        if (point[2] > 0) active = true;
      }

      if (sweepStart) {
        const t = (now - sweepStart) / SWEEP_MS;
        program.uniforms.uSweep.value = t < 1 ? -0.3 + 1.7 * t : -1;
        if (t < 1) active = true;
        else sweepStart = 0;
      }

      renderer.render({ scene: mesh });
      frame = active ? requestAnimationFrame(tick) : 0;
      if (!active) last = 0;
    };
    const wake = () => {
      if (ready && !frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (!ready) return;
      const box = host.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width;
      const y = 1 - (e.clientY - box.top) / box.height;
      if (x < -0.1 || x > 1.1 || y < -0.1 || y > 1.1) return;
      const current = trail[head];
      if (Math.hypot(current[0] - x, current[1] - y) > 0.035) head = (head + 1) % TRAIL;
      trail[head][0] = x;
      trail[head][1] = y;
      trail[head][2] = 0.85;
      wake();
    };

    const resize = () => {
      renderer.setSize(host.clientWidth, host.clientHeight);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      wake();
    };
    const observer = new ResizeObserver(resize);

    const start = () => {
      if (ready) return;
      texture.image = img;
      ready = true;
      sweepStart = performance.now() + 250;
      observer.observe(host);
      wake();
    };
    if (img.complete && img.naturalWidth) start();
    else img.addEventListener("load", start, { once: true });

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      img.removeEventListener("load", start);
      window.removeEventListener("pointermove", onMove);
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [imageRef]);

  return <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />;
}
