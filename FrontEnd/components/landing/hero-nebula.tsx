"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 a;
void main() {
  gl_Position = vec4(a, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 uRes;
uniform float uS;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 6; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

float rid(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    float n = 1.0 - abs(2.0 * noise(p) - 1.0);
    v += a * n * n;
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 P = vec2(
    (gl_FragCoord.x - 0.5 * uRes.x) / uRes.y,
    0.5 - gl_FragCoord.y / uRes.y
  );
  vec2 o = vec2(uS * 13.1, uS * 7.7);
  vec2 w = vec2(
    fbm(P * 3.0 + o + vec2(1.7, 9.2)),
    fbm(P * 3.0 + o + vec2(8.3, 2.8))
  );
  vec2 Q = P + (w - 0.5) * 0.28;

  float cloud = fbm(Q * 2.6 + o + w * 1.4);
  float fil = rid(Q * 4.2 + o + vec2(3.1, 1.4) + w);

  float left = exp(-length((Q - vec2(-0.2, 0.12)) * vec2(0.8, 1.0)) / 0.16);
  float F = fil * (0.35 + cloud) * (left * 0.9 + 0.5 * cloud);

  float R = cloud * cloud * (
    exp(-length(Q - vec2(0.04, -0.28)) / 0.17) +
    0.9 * exp(-length(Q - vec2(0.24, 0.15)) / 0.2) +
    0.7 * exp(-length(Q - vec2(0.26, 0.35)) / 0.26) +
    0.5 * exp(-length(Q - vec2(-0.2, 0.12)) / 0.4)
  ) * (0.5 + 0.9 * fil);

  float haze = max(fbm(Q * 1.4 + o + 7.0) - 0.3, 0.0) * exp(-length(P) / 0.7);

  float teal = exp(
    -pow(length((Q - vec2(0.064, 0.16)) * vec2(0.9, 1.35)) / 0.19, 2.0)
  ) * (0.45 + 0.9 * cloud);

  vec3 col = vec3(0.004, 0.018, 0.016);
  col += vec3(0.02, 0.14, 0.11) * haze * 1.4;
  col += vec3(0.04, 0.30, 0.22) * R * 1.2;
  col += vec3(0.55, 0.95, 0.70) * F * 1.1;
  col += vec3(1.0, 0.58, 0.18) * F * 0.18;
  col += vec3(0.02, 0.42, 0.34) * teal * 1.3;
  col += vec3(0.08, 0.72, 0.56) * teal * teal * 0.5;

  float dust = fbm(Q * 6.0 + o + 3.0);
  col *= 1.0 - 0.55 * smoothstep(0.55, 0.75, dust) * smoothstep(0.0, 0.3, length(P));

  col = 1.0 - exp(-col * 1.25);
  col = pow(col, vec3(0.9));

  vec2 V = P * vec2(0.6, 1.0);
  col *= 1.0 - 0.5 * dot(V, V);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function HeroNebula() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      preserveDrawingBuffer: true,
    }) as WebGLRenderingContext | null;

    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);

      if (!shader) return null;

      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }

      return shader;
    };

    const vertexShader = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

    if (!vertexShader || !fragmentShader) {
      canvas.style.display = "none";
      return;
    }

    const program = gl.createProgram();

    if (!program) {
      canvas.style.display = "none";
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.style.display = "none";
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const position = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const resolution = gl.getUniformLocation(program, "uRes");
    const seed = gl.getUniformLocation(program, "uS");

    let timer = 0;

    const render = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (!width || !height) return;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      let scale = Math.min(dpr, 1.5);
      const pixels = width * height * scale * scale;

      if (pixels > 2200000) {
        scale *= Math.sqrt(2200000 / pixels);
      }

      canvas.width = Math.max(2, Math.round(width * scale));
      canvas.height = Math.max(2, Math.round(height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(seed, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const scheduleRender = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(render, 120);
    };

    render();

    const observer = new ResizeObserver(scheduleRender);
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hero-nebula-canvas"
    />
  );
}
