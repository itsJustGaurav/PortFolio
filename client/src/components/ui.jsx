import { useEffect, useRef, useState } from 'react';

// Adds the "on" class to .rv elements when they scroll into view
export function useReveal(dep) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('on')),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.rv:not(.on)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

// Counts up to n (shown as "n+") once visible
export function Counter({ n, step = 140 }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let i = 0;
      const t = setInterval(() => { setV(++i); if (i >= n) clearInterval(t); }, step);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [n, step]);
  return <b ref={ref}>{v}+</b>;
}

// Card that tilts in 3D following the mouse
export function Tilt({ className = '', children }) {
  const move = (ev) => {
    const c = ev.currentTarget, r = c.getBoundingClientRect();
    const dx = (ev.clientX - r.left) / r.width - 0.5, dy = (ev.clientY - r.top) / r.height - 0.5;
    c.style.transform = `rotateY(${dx * 10}deg) rotateX(${-dy * 10}deg) translateY(-4px)`;
  };
  return (
    <div className={className} onMouseMove={move} onMouseLeave={(e) => (e.currentTarget.style.transform = '')}>
      {children}
    </div>
  );
}
