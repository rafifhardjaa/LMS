"use client";

import { useEffect, useRef } from "react";

type RingZone = {
  r0: number;
  r1: number;
  n: number;
  t: number;
  pal: string[];
};

export function HeroSaturn() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let seed = 11;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };

    const palInner = [
      "255,236,190",
      "240,205,140",
      "225,185,120",
      "205,160,100",
      "170,130,85",
      "255,248,225",
    ];
    const palMid = [
      "215,190,150",
      "190,150,100",
      "165,125,80",
      "130,100,70",
      "240,225,195",
      "200,170,130",
      "150,150,160",
    ];
    const palOuter = [
      "225,225,235",
      "190,200,215",
      "160,170,185",
      "120,125,140",
      "190,150,100",
      "100,78,55",
      "240,240,245",
    ];

    const zones: RingZone[] = [
      { r0: 0.56, r1: 0.7, n: 260, t: 48, pal: palInner },
      { r0: 0.725, r1: 0.84, n: 320, t: 66, pal: palMid },
      { r0: 0.845, r1: 0.98, n: 240, t: 90, pal: palOuter },
    ];

    const shadows = (zone: RingZone) => {
      const out: string[] = [];

      for (let i = 0; i < zone.n; i += 1) {
        const angle = rnd() * Math.PI * 2;
        const radius =
          zone.r0 + (zone.r1 - zone.r0) * Math.pow(rnd(), 0.85);
        const x = (Math.cos(angle) * radius * 1.25).toFixed(4);
        const y = (Math.sin(angle) * radius * 1.25).toFixed(4);
        const haze = rnd() < 0.1;
        const big = rnd() < 0.04;
        const spread = (
          haze ? 2.6 : big ? 1.2 + rnd() * 0.7 : 0.3 + Math.pow(rnd(), 2.5) * 0.9
        ).toFixed(2);
        const alpha = (
          haze ? 0.06 + rnd() * 0.06 : 0.35 + rnd() * 0.65
        ).toFixed(2);

        out.push(
          `calc(var(--p) * ${x}) calc(var(--p) * ${y}) 0 ${spread}px rgba(${
            zone.pal[Math.floor(rnd() * zone.pal.length)]
          },${alpha})`,
        );
      }

      return out.join(",");
    };

    const sh = zones.map(shadows);

    const bandsBg = () => {
      const stops = ["transparent 0%", "transparent 55.5%"];
      let r = 55.5;

      while (r < 92.5) {
        const width = 0.12 + rnd() * 0.35;
        let alpha: number;
        let tone = rnd();

        if (r < 62) {
          alpha = 0.12 + rnd() * 0.22;
        } else if (r < 76.5) {
          alpha = 0.55 + rnd() * 0.4;
          tone = 0.35 + tone * 0.65;
        } else if (r < 78.5) {
          alpha = 0.04 + rnd() * 0.08;
        } else if (r > 87 && r < 87.9) {
          alpha = 0.05;
        } else {
          alpha = 0.35 + rnd() * 0.4;
        }

        if (r > 90) alpha *= (92.5 - r) / 2.5;

        const color =
          `${Math.floor(150 + 85 * tone)},` +
          `${Math.floor(112 + 105 * tone)},` +
          `${Math.floor(72 + 95 * tone)}`;

        stops.push(
          `rgba(${color},${alpha.toFixed(2)}) ${r.toFixed(2)}%`,
          `rgba(${color},${alpha.toFixed(2)}) ${(r + width).toFixed(2)}%`,
        );
        r += width;
      }

      stops.push("transparent 92.6%");
      return `radial-gradient(circle closest-side,${stops.join(",")})`;
    };

    const bandsCss = bandsBg();
    const rings = Array.from(
      wrap.querySelectorAll<HTMLElement>(".landing-saturn-ring"),
    );

    rings.forEach((ring) => {
      const tilt = document.createElement("div");
      tilt.className = "landing-saturn-tilt";

      const bands = document.createElement("div");
      bands.className = "landing-saturn-bands";
      bands.style.background = bandsCss;
      tilt.appendChild(bands);

      zones.forEach((zone, index) => {
        const spin = document.createElement("div");
        spin.className = "landing-saturn-spin";
        spin.style.setProperty("--t", `${zone.t}s`);
        spin.style.boxShadow = sh[index];
        tilt.appendChild(spin);
      });

      ring.appendChild(tilt);
    });

    return () => {
      rings.forEach((ring) => ring.replaceChildren());
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;

    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ROLL = (28 * Math.PI) / 180;
    const PITCH = (20 * Math.PI) / 180;
    const PERIOD = 18;
    const TW = 768;
    const TH = 384;

    let N = 0;
    let U0 = new Float32Array(0);
    let SP = new Float32Array(0);
    let ROW = new Int32Array(0);
    let SH = new Float32Array(0);
    let AL = new Uint8ClampedArray(0);
    let tex = new Uint8ClampedArray(0);
    let img: ImageData | null = null;

    const hash = (x: number, y: number) => {
      let h = (x * 374761393 + y * 668265263) | 0;
      h = (h ^ (h >>> 13)) * 1274126177 | 0;
      return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
    };

    const vnoise = (x: number, y: number, px: number) => {
      const x0 = Math.floor(x);
      const y0 = Math.floor(y);
      let fx = x - x0;
      let fy = y - y0;
      const a = ((x0 % px) + px) % px;
      const b = (((x0 + 1) % px) + px) % px;

      fx = fx * fx * (3 - 2 * fx);
      fy = fy * fy * (3 - 2 * fy);

      return (
        (hash(a, y0) * (1 - fx) + hash(b, y0) * fx) * (1 - fy) +
        (hash(a, y0 + 1) * (1 - fx) + hash(b, y0 + 1) * fx) * fy
      );
    };

    const fbm = (x: number, y: number, px: number) => {
      let sum = 0;
      let amp = 0.5;
      let freq = 1;

      for (let octave = 0; octave < 4; octave += 1) {
        sum += amp * vnoise(x * freq, y * freq, px * freq);
        amp *= 0.5;
        freq *= 2;
      }

      return sum;
    };

    const keys: number[][] = [
      [1, 100, 140, 168],
      [0.86, 128, 165, 185],
      [0.74, 190, 208, 208],
      [0.62, 250, 244, 225],
      [0.45, 244, 226, 180],
      [0.33, 252, 240, 208],
      [0.22, 238, 204, 146],
      [0.12, 216, 164, 100],
      [0.05, 170, 108, 54],
      [0, 78, 46, 26],
      [-0.06, 196, 142, 84],
      [-0.16, 238, 210, 158],
      [-0.32, 250, 238, 205],
      [-0.6, 242, 222, 176],
      [-0.85, 226, 202, 152],
      [-1, 204, 178, 134],
    ];

    const prof = (s: number) => {
      for (let i = 1; i < keys.length; i += 1) {
        if (s >= keys[i][0]) {
          const a = keys[i - 1];
          const b = keys[i];
          let k = (a[0] - s) / (a[0] - b[0]);
          k = k * k * (3 - 2 * k);

          return [
            a[1] + (b[1] - a[1]) * k,
            a[2] + (b[2] - a[2]) * k,
            a[3] + (b[3] - a[3]) * k,
          ];
        }
      }

      const last = keys[keys.length - 1];
      return [last[1], last[2], last[3]];
    };

    const spots: number[][] = [];
    const STORM = [0, 0.22, 0.085, 0.13];

    const sst = (a: number, b: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };

    const buildTex = () => {
      tex = new Uint8ClampedArray(TW * TH * 4);

      for (let y = 0; y < TH; y += 1) {
        const v = y / TH;
        const s = 1 - 2 * v;

        for (let x = 0; x < TW; x += 1) {
          const u = x / TW;
          const w = fbm(u * 5, v * 2 + 7, 5) - 0.47;
          let sdu = u - STORM[0];
          sdu -= Math.round(sdu);
          const sdx = sdu / STORM[2];
          const sdy = (s - STORM[1]) / STORM[3];
          const srho = Math.sqrt(sdx * sdx + sdy * sdy);
          const gw = Math.exp(-Math.pow((s - 0.08) / 0.14, 2));
          const ss =
            s +
            gw *
              (0.05 * Math.sin(u * 2 * Math.PI * 4 + 1.2) +
                0.03 * Math.sin(u * 2 * Math.PI * 9 + s * 8) +
                0.06 * w) +
            0.03 * Math.exp(-srho * srho * 0.8) * sdy;
          const c = prof(ss);
          let r = c[0];
          let g = c[1];
          let b = c[2];

          for (let k = 0; k < spots.length; k += 1) {
            const sp = spots[k];
            let du = Math.abs(u - sp[0]);
            if (du > 0.5) du = 1 - du;
            const q = du / sp[2];
            const e = (s - sp[1]) / sp[3];
            const m = Math.exp(-(q * q + e * e)) * sp[7];
            r += (sp[4] - r) * m;
            g += (sp[5] - g) * m;
            b += (sp[6] - b) * m;
          }

          let inside = 0;

          if (srho < 1.7) {
            inside = 1 - sst(0.86, 1, srho);
            const ph =
              2 * Math.atan2(sdy, sdx) -
              7 * srho +
              3 * (fbm(u * 30, v * 30, 30) - 0.47);
            const sw = 0.5 + 0.5 * Math.sin(ph);
            const mt = sw * (0.25 + 0.6 * Math.min(1, srho));
            const cr = 252 + (196 - 252) * mt;
            const cg = 240 + (128 - 240) * mt;
            const cb = 208 + (66 - 208) * mt;
            r += (cr - r) * inside * 0.92;
            g += (cg - g) * inside * 0.92;
            b += (cb - b) * inside * 0.92;
            const rim = Math.exp(-Math.pow((srho - 1) / 0.08, 2)) * 0.6;
            r += (118 - r) * rim;
            g += (68 - g) * rim;
            b += (36 - b) * rim;
            const halo = Math.exp(-Math.pow((srho - 1.22) / 0.12, 2)) * 0.3;
            r += (252 - r) * halo;
            g += (240 - g) * halo;
            b += (208 - b) * halo;
          }

          const ax = -sdx;

          if (ax > 0.9 && ax < 4.4) {
            const wk =
              sst(0.9, 1.4, ax) *
              (1 - sst(2.8, 4.4, ax)) *
              Math.exp(-sdy * sdy * 1.4);
            const t2 = fbm(u * 9, v * 90, 9) - 0.47;
            const mw = wk * Math.min(1, Math.abs(t2) * 3.2);
            const tg = t2 > 0 ? [250, 232, 196] : [170, 110, 58];
            r += (tg[0] - r) * mw;
            g += (tg[1] - g) * mw;
            b += (tg[2] - b) * mw;
          }

          const streak = fbm(u * 4, v * 70, 4) - 0.47;
          const mm =
            1 +
            0.05 * Math.sin(ss * 60) +
            0.04 * Math.sin(ss * 110 + 1.3) +
            0.22 * streak;
          const n = (hash(x, y) - 0.5) * 18;
          const cl = fbm(u * 18, v * 44, 18);
          const hs = hash(x * 3 + 17, y * 5 + 3);
          const wg = (1 - gw) * (1 - inside) * (0.4 + cl * 1.2);
          let pc = 0;

          if (hs > 1 - 0.012 * wg) pc = 35 + hash(x + 91, y + 7) * 55;
          else if (hs < 0.006 * wg) pc = -38;

          const dm = 0.84;
          const index = (y * TW + x) * 4;
          tex[index] = (r * mm + n) * dm + pc;
          tex[index + 1] = (g * mm + n) * dm * 0.98 + pc;
          tex[index + 2] = (b * mm + n) * dm * 0.94 + pc;
          tex[index + 3] = 255;
        }
      }
    };

    const setup = () => {
      const width = canvas.getBoundingClientRect().width || 200;
      N = Math.max(
        120,
        Math.min(360, Math.round(width * (window.devicePixelRatio || 1))),
      );
      canvas.width = N;
      canvas.height = N;
      img = ctx.createImageData(N, N);
      const total = N * N;
      U0 = new Float32Array(total);
      SP = new Float32Array(total);
      ROW = new Int32Array(total);
      SH = new Float32Array(total);
      AL = new Uint8ClampedArray(total);

      const ca = Math.cos(ROLL);
      const sa = Math.sin(ROLL);
      const cb = Math.cos(PITCH);
      const sb = Math.sin(PITCH);
      const light = [-0.3, 0.4, 0.87];
      const ln = Math.sqrt(
        light[0] * light[0] + light[1] * light[1] + light[2] * light[2],
      );
      light[0] /= ln;
      light[1] /= ln;
      light[2] /= ln;
      const px = 2 / N;

      for (let j = 0; j < N; j += 1) {
        const ny = 1 - ((j + 0.5) * 2) / N;

        for (let i = 0; i < N; i += 1) {
          const nx = ((i + 0.5) * 2) / N - 1;
          const r2 = nx * nx + ny * ny;
          const r = Math.sqrt(r2);
          const id = j * N + i;
          const cov = Math.max(0, Math.min(1, (1 - r) / px + 0.5));
          AL[id] = cov * 255;
          if (cov <= 0) continue;

          const nz = Math.sqrt(Math.max(0, 1 - r2));
          const dif = Math.max(0, nx * light[0] + ny * light[1] + nz * light[2]);
          SH[id] = (0.4 + 0.66 * Math.pow(dif, 0.8)) * (0.75 + 0.25 * nz);

          const x1 = nx * ca + ny * sa;
          const y1 = -nx * sa + ny * ca;
          const py = y1 * cb + nz * sb;
          const pz = -y1 * sb + nz * cb;
          U0[id] = Math.atan2(x1, pz) / (2 * Math.PI);

          const lat = Math.asin(Math.max(-1, Math.min(1, py)));
          ROW[id] =
            Math.min(TH - 1, Math.max(0, ((0.5 - lat / Math.PI) * TH) | 0)) * TW;
          const lz = lat < 0 ? lat : lat < 0.7 ? 0 : lat - 0.7;
          SP[id] = 0.9 + 0.2 * Math.cos(lz) * Math.cos(lz);
        }
      }
    };

    const draw = (theta: number) => {
      if (!img) return;

      const out = img.data;
      const total = N * N;
      const ut = theta / (2 * Math.PI);

      for (let id = 0; id < total; id += 1) {
        const offset = id * 4;
        const alpha = AL[id];

        if (alpha === 0) {
          out[offset + 3] = 0;
          continue;
        }

        let u = U0[id] - ut * SP[id];
        u -= Math.floor(u);
        const ti = (ROW[id] + ((u * TW) | 0)) * 4;
        const shade = SH[id];
        out[offset] = tex[ti] * shade;
        out[offset + 1] = tex[ti + 1] * shade;
        out[offset + 2] = tex[ti + 2] * shade;
        out[offset + 3] = alpha;
      }

      ctx.putImageData(img, 0, 0);
    };

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let started = false;
    let raf = 0;
    let t0 = performance.now();
    let cur = 0.6;

    const frame = (now: number) => {
      cur = (((now - t0) / 1000) * 2 * Math.PI) / PERIOD;
      draw(cur);
      raf = requestAnimationFrame(frame);
    };

    const ensure = () => {
      if (canvas.getBoundingClientRect().width === 0) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        return;
      }

      if (!started) {
        buildTex();
        started = true;
      }

      setup();

      if (reduce) {
        draw(cur);
        return;
      }

      if (!raf) {
        t0 = performance.now();
        raf = requestAnimationFrame(frame);
      } else {
        draw(cur);
      }
    };

    const observer = new ResizeObserver(ensure);
    observer.observe(wrap);
    ensure();

    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="landing-saturn hidden lg:block"
    >
      <div className="landing-saturn-ring landing-saturn-ring--back" />
      <div className="landing-saturn-planet">
        <canvas ref={canvasRef} />
      </div>
      <div className="landing-saturn-ring landing-saturn-ring--front" />
    </div>
  );
}
