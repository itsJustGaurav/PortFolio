import { useEffect, useState } from 'react';

export default function Loader() {
  const [v, setV] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const t = setInterval(() => setV((x) => Math.min(100, x + Math.ceil(Math.random() * 6))), 45);
    return () => { clearInterval(t); document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    if (v < 100) return;
    const t = setTimeout(() => { setDone(true); document.body.style.overflow = ''; }, 500);
    return () => clearTimeout(t);
  }, [v]);

  return (
    <div id="ld" className={done ? 'h' : ''}>
      <b>{v}</b>
      <p>The <em>developer</em> who turns <em>ideas</em> into <em>software</em></p>
    </div>
  );
}
