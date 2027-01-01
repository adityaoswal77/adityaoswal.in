export const vertex = /* glsl */ `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

/** Warps the painting in place. Coordinates are pixels of the 2048x1152 artwork, y down. */
export const fragment = /* glsl */ `
precision highp float;
uniform sampler2D tMap;
uniform vec4 uView;
uniform float uTime;
uniform vec3 uGust;
uniform float uNight;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

void main() {
  vec2 p = uView.xy + vec2(vUv.x, 1.0 - vUv.y) * uView.zw;
  float t = uTime;

  float fromTrunk = length((p - vec2(1780.0, 430.0)) * vec2(1.0, 1.25));
  float leaves = smoothstep(260.0, 1500.0, fromTrunk) * (1.0 - smoothstep(470.0, 640.0, p.y)) * (0.35 + 0.65 * smoothstep(0.0, 70.0, p.y));
  vec2 sway = vec2(
    0.6 * sin(t * 0.55 + p.x * 0.0016) + 0.4 * sin(t * 0.93 + p.x * 0.004 + p.y * 0.003),
    0.45 * cos(t * 0.7 + p.x * 0.003)
  ) * 7.5;
  vec2 flutter = (vec2(noise(p * 0.035 + vec2(t * 0.9, t * 0.4)), noise(p * 0.035 + vec2(40.0 - t * 0.6, t * 0.8))) - 0.5) * 4.5;
  vec2 shift = (sway + flutter) * leaves;

  vec2 g = p - uGust.xy;
  float gust = uGust.z * exp(-dot(g, g) / 36000.0) * (1.0 - smoothstep(470.0, 640.0, p.y));
  shift += vec2(sin(t * 6.0 + p.x * 0.03), cos(t * 5.0 + p.y * 0.04)) * 4.5 * gust;

  float grass = smoothstep(905.0, 1152.0, p.y);
  shift.x += sin(p.x * 0.018 + t * 1.25 + 4.0 * noise(p * 0.01)) * 3.6 * grass;

  vec3 color = texture2D(tMap, vec2((p.x + shift.x) / 2048.0, 1.0 - (p.y + shift.y) / 1152.0)).rgb;

  float lum = dot(color, vec3(0.299, 0.587, 0.114));
  float across = dot(p, vec2(-0.62, 0.78));
  float beam = noise(vec2(across * 0.013 + t * 0.14, t * 0.05));
  float mist = smoothstep(mix(0.45, 0.16, uNight), mix(0.8, 0.45, uNight), lum) * (1.0 - smoothstep(850.0, 900.0, p.y));
  color *= mix(vec3(1.0), mix(vec3(0.93, 0.965, 0.93), vec3(1.035), beam), mist);

  vec2 l = p - vec2(1204.0, 872.0);
  color *= 1.0 + uNight * (noise(vec2(t * 2.6, 3.0)) - 0.5) * 0.3 * exp(-dot(l, l) / 26000.0);

  gl_FragColor = vec4(color, 1.0);
}
`;
