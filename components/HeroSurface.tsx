'use client';

import { useEffect, useRef } from 'react';
import { debounce, prefersReducedMotion } from '@/lib/dom';
import { lerp } from '@/lib/math';

/** Hero background: an animated implied-volatility surface drawn as a perspective dot grid. */
export default function HeroSurface() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = prefersReducedMotion();
    const small = window.innerWidth < 720;
    const NX = small ? 56 : 84;
    const NZ = small ? 34 : 44;
    const N = NX * NZ;
    const SX = new Float32Array(N);
    const SY = new Float32Array(N);
    const HZ = new Float32Array(N);
    const BK = new Uint8Array(N);
    const BUCKETS = 16;
    const colors = Array.from({ length: BUCKETS }, (_, b) => {
      const k = b / (BUCKETS - 1);
      return `rgb(${Math.round(lerp(62, 246, k))},${Math.round(lerp(84, 224, k))},${Math.round(lerp(128, 172, k * k))})`;
    });
    let W = 0;
    let H = 0;
    let raf = 0;
    let visible = true;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    function resize() {
      const r = canvas!.getBoundingClientRect();
      W = r.width;
      H = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.max(1, Math.round(W * dpr));
      canvas!.height = Math.max(1, Math.round(H * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // u: strike (log-moneyness), v: maturity. IV smile + skew + term structure + slow waves.
    const height = (u: number, v: number, t: number) =>
      (0.6 * u * u) / (0.3 + 1.15 * v) -
      0.28 * u * (1 - 0.5 * v) +
      0.24 * Math.exp(-2.2 * v) +
      0.075 * Math.sin(3.2 * u + 2.6 * v - 0.85 * t) +
      0.05 * Math.sin(6 * v - 0.6 * t + 1.6 * u) +
      0.03 * Math.sin(9 * u - 1.3 * t);

    function draw(now: number) {
      const c = ctx!;
      const t = now / 1000;
      mouse.x = lerp(mouse.x, mouse.tx, 0.04);
      mouse.y = lerp(mouse.y, mouse.ty, 0.04);
      c.clearRect(0, 0, W, H);
      const f = Math.max(W, 760) * 0.5;
      const camH = 1;
      const horizon = H * 0.4 - mouse.y * 16;
      const zNear = (camH * f) / (H * 0.68);
      const zFar = zNear * 4.6;
      const halfW = 3.6;
      const cx = W * 0.5 - mouse.x * 46;

      let hMin = Infinity;
      let hMax = -Infinity;
      let k = 0;
      for (let j = 0; j < NZ; j++) {
        const v = j / (NZ - 1);
        const inv = f / (zNear + (zFar - zNear) * v);
        for (let i = 0; i < NX; i++, k++) {
          const u = (i / (NX - 1)) * 2 - 1;
          const h = height(u, v, t);
          SX[k] = cx + u * halfW * inv;
          SY[k] = horizon + (camH - h * 0.62) * inv;
          HZ[k] = h;
          if (h < hMin) hMin = h;
          if (h > hMax) hMax = h;
        }
      }
      const span = hMax - hMin || 1;
      for (let n = 0; n < N; n++) BK[n] = Math.min(BUCKETS - 1, (((HZ[n] - hMin) / span) * BUCKETS) | 0);

      // Grid lines along the strike axis (back to front)
      c.lineWidth = 1;
      for (let j = NZ - 1; j >= 0; j--) {
        const v = j / (NZ - 1);
        c.strokeStyle = `rgba(216,185,124,${(0.035 + 0.17 * Math.pow(1 - v, 1.5)).toFixed(3)})`;
        c.beginPath();
        const b = j * NX;
        c.moveTo(SX[b], SY[b]);
        for (let i = 1; i < NX; i++) c.lineTo(SX[b + i], SY[b + i]);
        c.stroke();
      }
      // Sparse grid lines along the maturity axis
      c.strokeStyle = 'rgba(120,150,215,0.07)';
      c.beginPath();
      for (let i = 0; i < NX; i += 4) {
        c.moveTo(SX[i], SY[i]);
        for (let j = 1; j < NZ; j++) c.lineTo(SX[j * NX + i], SY[j * NX + i]);
      }
      c.stroke();
      // Grid points: colored by height, layered by depth
      const BANDS = 4;
      for (let band = 0; band < BANDS; band++) {
        const j0 = Math.floor((band * NZ) / BANDS);
        const j1 = Math.floor(((band + 1) * NZ) / BANDS);
        const size = 2 - band * 0.38;
        c.globalAlpha = 0.9 - band * 0.2;
        for (let b = 0; b < BUCKETS; b++) {
          let any = false;
          c.beginPath();
          for (let n = j0 * NX; n < j1 * NX; n++) {
            if (BK[n] !== b) continue;
            c.rect(SX[n] - size / 2, SY[n] - size / 2, size, size);
            any = true;
          }
          if (any) {
            c.fillStyle = colors[b];
            c.fill();
          }
        }
      }
      c.globalAlpha = 1;
    }

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && !reduce) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    if (reduce) draw(6000);
    else start();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    io.observe(canvas);
    const onVisibility = () => (document.hidden || !visible ? stop() : start());
    const onResize = debounce(() => {
      resize();
      if (reduce) draw(6000);
    }, 120);
    const onPointer = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      stop();
      io.disconnect();
      onResize.cancel();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return <canvas ref={ref} className="hero__surface" aria-hidden="true" />;
}
