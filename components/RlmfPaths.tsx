'use client';

import { useEffect, useRef } from 'react';
import { debounce, MONO, prefersReducedMotion } from '@/lib/dom';
import { clamp, easeOut, gauss, mulberry32 } from '@/lib/math';

/** RLMF illustration: Monte Carlo candidate strategies; the gold path wins on OOS return − 1.6 × OOS drawdown. */
export default function RlmfPaths() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    const wrap = canvas?.parentElement;
    if (!canvas || !ctx || !wrap) return;

    const reduce = prefersReducedMotion();
    const N = 46;
    const T = 170;
    const SPLIT = Math.round(T * 0.62);
    const PAD = { l: 22, r: 26, t: 48, b: 24 };
    let W = 0;
    let H = 0;
    let paths: Float32Array[] = [];
    let best = 0;
    let lo = new Float32Array(T);
    let hi = new Float32Array(T);
    let yMin = 0;
    let yMax = 1;
    let raf = 0;
    let visible = false;
    let started = false;
    let seed = 20261202;
    let progress = 0;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
    };

    function resize() {
      const r = wrap!.getBoundingClientRect();
      W = r.width;
      H = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.max(1, Math.round(W * dpr));
      canvas!.height = Math.max(1, Math.round(H * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function generate() {
      const rand = mulberry32(seed++);
      paths = [];
      for (let p = 0; p < N; p++) {
        const mu = (rand() - 0.42) * 0.005;
        const sig = 0.011 + rand() * 0.014;
        const a = new Float32Array(T);
        for (let t = 1; t < T; t++) a[t] = a[t - 1] + mu + sig * gauss(rand);
        paths.push(a);
      }
      // Reward = OOS return − 1.6 × OOS max drawdown
      let bestScore = -Infinity;
      paths.forEach((a, idx) => {
        let peak = a[SPLIT];
        let mdd = 0;
        for (let t = SPLIT; t < T; t++) {
          if (a[t] > peak) peak = a[t];
          if (peak - a[t] > mdd) mdd = peak - a[t];
        }
        const score = a[T - 1] - a[SPLIT] - 1.6 * mdd;
        if (score > bestScore) {
          bestScore = score;
          best = idx;
        }
      });
      lo = new Float32Array(T);
      hi = new Float32Array(T);
      const col = new Float32Array(N);
      for (let t = 0; t < T; t++) {
        for (let p = 0; p < N; p++) col[p] = paths[p][t];
        col.sort();
        lo[t] = col[Math.floor(N * 0.1)];
        hi[t] = col[Math.min(N - 1, Math.floor(N * 0.9))];
      }
      yMin = Infinity;
      yMax = -Infinity;
      for (const a of paths) {
        for (let t = 0; t < T; t++) {
          if (a[t] < yMin) yMin = a[t];
          if (a[t] > yMax) yMax = a[t];
        }
      }
      const pad = (yMax - yMin) * 0.06;
      yMin -= pad;
      yMax += pad;
    }

    const X = (t: number) => PAD.l + (t / (T - 1)) * (W - PAD.l - PAD.r);
    const Y = (v: number) => PAD.t + (1 - (v - yMin) / (yMax - yMin)) * (H - PAD.t - PAD.b);

    function draw(pr: number) {
      const c = ctx!;
      c.clearRect(0, 0, W, H);
      if (W < 10 || H < 10) return;
      const upto = Math.max(2, Math.round(pr * (T - 1)) + 1);
      const xs = Math.round(X(SPLIT)) + 0.5;
      // Out-of-sample region
      c.fillStyle = 'rgba(255,255,255,0.02)';
      c.fillRect(xs, PAD.t - 20, W - PAD.r - xs, H - PAD.t - PAD.b + 20);
      c.lineWidth = 1;
      c.strokeStyle = 'rgba(255,255,255,0.15)';
      c.beginPath();
      c.moveTo(xs, PAD.t - 20);
      c.lineTo(xs, H - PAD.b);
      c.stroke();
      const y0 = Math.round(Y(0)) + 0.5;
      c.strokeStyle = 'rgba(255,255,255,0.07)';
      c.beginPath();
      c.moveTo(PAD.l, y0);
      c.lineTo(W - PAD.r, y0);
      c.stroke();
      c.font = `500 10.5px ${MONO}`;
      c.fillStyle = 'rgba(165,170,179,0.8)';
      c.fillText('IN-SAMPLE', PAD.l, PAD.t - 28);
      c.fillText(W - xs < 130 ? 'OOS' : 'OUT-OF-SAMPLE', xs + 10, PAD.t - 28);
      // 10th–90th percentile band
      c.beginPath();
      for (let t = 0; t < upto; t++) c.lineTo(X(t), Y(hi[t]));
      for (let t = upto - 1; t >= 0; t--) c.lineTo(X(t), Y(lo[t]));
      c.closePath();
      c.fillStyle = 'rgba(85,128,214,0.11)';
      c.fill();
      // Candidate paths
      c.lineJoin = 'round';
      c.strokeStyle = 'rgba(160,170,185,0.2)';
      paths.forEach((a, idx) => {
        if (idx === best) return;
        c.beginPath();
        c.moveTo(X(0), Y(a[0]));
        for (let t = 1; t < upto; t++) c.lineTo(X(t), Y(a[t]));
        c.stroke();
      });
      // Path selected by RLMF
      const a = paths[best];
      c.save();
      c.shadowColor = 'rgba(216,185,124,0.65)';
      c.shadowBlur = 14;
      c.strokeStyle = '#d8b97c';
      c.lineWidth = 2.2;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(X(0), Y(a[0]));
      for (let t = 1; t < upto; t++) c.lineTo(X(t), Y(a[t]));
      c.stroke();
      c.restore();
      const ex = X(upto - 1);
      const ey = Y(a[upto - 1]);
      c.beginPath();
      c.arc(ex, ey, 6, 0, Math.PI * 2);
      c.fillStyle = '#0d1016';
      c.fill();
      c.beginPath();
      c.arc(ex, ey, 4, 0, Math.PI * 2);
      c.fillStyle = '#f3e0b6';
      c.fill();
    }

    function animate() {
      cancelAnimationFrame(raf);
      const t0 = performance.now();
      const dur = 2600;
      const step = (now: number) => {
        progress = clamp((now - t0) / dur, 0, 1);
        draw(easeOut(progress));
        if (progress < 1) raf = requestAnimationFrame(step);
        else later(cycle, 4800);
      };
      raf = requestAnimationFrame(step);
    }

    function cycle() {
      if (!visible || document.hidden) {
        later(cycle, 800);
        return;
      }
      canvas!.classList.add('is-fading');
      later(() => {
        generate();
        progress = 0;
        draw(0);
        canvas!.classList.remove('is-fading');
        animate();
      }, 520);
    }

    resize();
    generate();
    draw(reduce ? 1 : 0);

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !started && !reduce) {
          started = true;
          animate();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(wrap);
    const onResize = debounce(() => {
      resize();
      draw(reduce ? 1 : easeOut(progress));
    }, 150);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      io.disconnect();
      onResize.cancel();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Illustration: thin gray lines are candidate strategy equity curves explored by the agent; the thick gold line is the strategy RLMF selects by out-of-sample risk-adjusted return; everything right of the vertical line is out of sample."
    />
  );
}
