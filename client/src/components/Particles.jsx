import { useEffect, useRef } from 'react';

export default function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d');
    let W, H, raf;
    const resize = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
    resize();
    addEventListener('resize', resize);
    const Q = Array.from({ length: 60 }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 3 + 1, v: Math.random() * 0.35 + 0.1, a: Math.random() * 0.5 + 0.25
    }));
    const frame = () => {
      x.clearRect(0, 0, W, H);
      for (const p of Q) {
        p.y -= p.v;
        if (p.y < -12) { p.y = H + 12; p.x = Math.random() * W; }
        const g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        g.addColorStop(0, `rgba(255,39,69,${p.a})`);
        g.addColorStop(1, 'rgba(255,39,69,0)');
        x.fillStyle = g; x.beginPath(); x.arc(p.x, p.y, p.r * 5, 0, 7); x.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    frame();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); };
  }, []);
  return <canvas id="fx" ref={ref} />;
}
