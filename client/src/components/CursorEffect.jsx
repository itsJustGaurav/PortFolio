import { useEffect, useRef } from 'react';

export default function CursorEffect() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const dpr = Math.min(devicePixelRatio || 1, 2);
    const particles = [];
    let raf = 0;
    let width = 0;
    let height = 0;
    let lastSpawn = 0;

    const resize = () => {
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const animate = () => {
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy -= 0.025;
        p.life -= 1;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const progress = 1 - p.life / p.maxLife;
        const radius = p.size * (1 - progress * 0.45);
        const gradient = context.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        gradient.addColorStop(0, `rgba(255, 225, 160, ${p.alpha * (1 - progress)})`);
        gradient.addColorStop(0.4, `rgba(255, 124, 48, ${p.alpha * (1 - progress) * 0.75})`);
        gradient.addColorStop(0.75, `rgba(255, 55, 34, ${p.alpha * (1 - progress) * 0.45})`);
        gradient.addColorStop(1, 'rgba(255, 30, 20, 0)');
        context.fillStyle = gradient;
        context.beginPath();
        context.ellipse(p.x, p.y, radius * 0.72, radius, p.angle, 0, Math.PI * 2);
        context.fill();
      }

      context.globalCompositeOperation = 'source-over';
      raf = particles.length ? requestAnimationFrame(animate) : 0;
    };

    const move = (event) => {
      if (event.pointerType !== 'mouse') return;
      if (event.timeStamp - lastSpawn < 28) return;
      lastSpawn = event.timeStamp;

      const maxLife = 12 + Math.random() * 8;
      particles.push({
        x: event.clientX + (Math.random() - 0.5) * 8,
        y: event.clientY + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -(Math.random() * 1.1 + 0.4),
        size: Math.random() * 2.5 + 2.5,
        life: maxLife,
        maxLife,
        alpha: 0.45,
        angle: (Math.random() - 0.5) * 0.6,
      });

      if (particles.length > 36) particles.splice(0, particles.length - 36);
      if (!raf) raf = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas className="cursor-fx" ref={ref} aria-hidden="true" />;
}
