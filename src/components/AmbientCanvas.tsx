import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = 28;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * Math.max(width, 320),
      y: Math.random() * Math.max(height, 420),
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.12 - Math.random() * 0.22,
      r: 0.9 + Math.random() * 1.4,
      alpha: 0.12 + Math.random() * 0.28,
    }));

    const render = () => {
      if (document.hidden) {
        animId = window.requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural warm light glow behind portrait column
      const grad = ctx.createRadialGradient(
        width * 0.72,
        height * 0.48,
        20,
        width * 0.72,
        height * 0.48,
        Math.max(width * 0.42, 260)
      );
      grad.addColorStop(0, 'rgba(184, 138, 68, 0.14)');
      grad.addColorStop(0.55, 'rgba(184, 138, 68, 0.04)');
      grad.addColorStop(1, 'rgba(21, 20, 18, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(223, 188, 126, ${p.alpha})`;
        ctx.fill();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
