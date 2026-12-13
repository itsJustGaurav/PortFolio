import { useEffect, useRef, useState } from "react";

export default function ProjectSlider({ projects }) {
  const n = projects.length;
  const [a, setA] = useState(0);
  const [pre, setPre] = useState(true); // cards start far away, then fly in
  const [stagger, setStagger] = useState(true);
  const sl = useRef(null),
    sx = useRef(null),
    swipeUntil = useRef(0);

  const go = (i) => setA(((i % n) + n) % n);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setPre(false);
        setTimeout(() => setStagger(false), 1800);
      },
      { threshold: 0.35 },
    );
    io.observe(sl.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (pre || stagger || n < 2) return;
    const t = setInterval(() => setA((x) => (x + 1) % n), 2500);
    return () => clearInterval(t);
  }, [pre, stagger, n]);

  useEffect(() => {
    const up = (e) => {
      if (sx.current === null) return;
      const d = e.clientX - sx.current;
      sx.current = null;
      if (Math.abs(d) > 50) {
        swipeUntil.current = Date.now() + 500;
        setA((x) => (((x + (d < 0 ? 1 : -1)) % n) + n) % n);
      }
    };
    addEventListener("pointerup", up);
    return () => removeEventListener("pointerup", up);
  }, [n]);

  useEffect(() => {
    let wheelTimer;
    let wheelLocked = false;
    let wheelDeltaX = 0;
    const el = sl.current;
    const wheel = (e) => {
      if (Math.abs(e.deltaX) < Math.max(2, Math.abs(e.deltaY) * 0.4)) return;
      e.preventDefault();
      if (!wheelLocked) {
        wheelDeltaX += e.deltaX;
        if (Math.abs(wheelDeltaX) >= 20) {
          const direction = wheelDeltaX > 0 ? 1 : -1;
          wheelDeltaX = 0;
          wheelLocked = true;
          swipeUntil.current = Date.now() + 500;
          setA((x) => (((x + direction) % n) + n) % n);
        }
      }
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => {
        wheelLocked = false;
        wheelDeltaX = 0;
      }, 250);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", wheel);
      clearTimeout(wheelTimer);
    };
  }, [n]);

  return (
    <>
      <div
        className="sl"
        ref={sl}
        onPointerDown={(e) => (sx.current = e.clientX)}
      >
        <div className={"trk" + (pre ? " pre" : "")}>
          {projects.map((p, i) => {
            let d = (((i - a) % n) + n) % n;
            if (d > n / 2) d -= n;
            const k = Math.abs(d);
            return (
              <article
                key={p._id || p.title}
                className={"sc" + (k ? "" : " on")}
                onClick={() => {
                  if (Date.now() >= swipeUntil.current && d) go(i);
                }}
                style={{
                  transform: `translate(-50%,-50%) translateX(${d * 60}%) translateZ(${-k * 190}px) rotateY(${-d * 28}deg) scale(${1 - k * 0.07})`,
                  opacity: k > 2 ? 0 : 1 - k * 0.3,
                  zIndex: 10 - k,
                  transitionDelay: stagger ? `${i * 140}ms` : "0ms",
                }}
              >
                <div className="th2">
                  <img src={p.image} alt={`${p.title} preview`} />
                  <b className="bn">0{i + 1}</b>
                </div>
                <small>PROJECT 0{i + 1}</small>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="ch">
                  {p.tags.map((t) => (
                    <span className="c" key={t}>
                      {t}
                    </span>
                  ))}
                  {p.liveUrl && (
                    <a
                      className="c r"
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Live ↗
                    </a>
                  )}
                  {p.githubUrl && (
                    <a
                      className="c r"
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="ctl">
        <button
          className="ar2"
          aria-label="Previous project"
          onClick={() => go(a - 1)}
        >
          ←
        </button>
        <div className="dt">
          {projects.map((p, i) => (
            <i
              key={p.title}
              className={i === a ? "on" : ""}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button
          className="ar2"
          aria-label="Next project"
          onClick={() => go(a + 1)}
        >
          →
        </button>
      </div>
    </>
  );
}
