import { useRef, useState } from "react";

const store = {
  get: () => {
    try {
      return localStorage.getItem("ph");
    } catch {
      return null;
    }
  },
  set: (v) => {
    try {
      localStorage.setItem("ph", v);
    } catch {
      /* storage full or blocked */
    }
  },
};

export default function Hero() {
  const file = useRef(null);
  const card = useRef(null);
  const [photo, setPhoto] = useState(
    () => store.get() || "/images/me-hero.webp",
  );

  const move = (ev) => {
    if (!card.current) return;
    const r = card.current.getBoundingClientRect();
    const x = ((ev.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((ev.clientY - r.top) / r.height - 0.5) * 2;
    card.current.style.setProperty("--mx", x.toFixed(3));
    card.current.style.setProperty("--my", y.toFixed(3));
  };

  const resetMove = () => {
    if (!card.current) return;
    card.current.style.setProperty("--mx", "0");
    card.current.style.setProperty("--my", "0");
  };

  const pick = (ev) => {
    const f = ev.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      setPhoto(rd.result);
      store.set(rd.result);
    };
    rd.readAsDataURL(f);
  };

  return (
    <div className="hero">
      <div
        className="card"
        ref={card}
        onPointerMove={move}
        onPointerLeave={resetMove}
      >
        <div className="clip">
          <svg
            className="panels"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="panel-one" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2b3a35" />
                <stop offset="1" stopColor="#0d1311" />
              </linearGradient>
              <linearGradient id="panel-two" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#35514a" />
                <stop offset="1" stopColor="#0b0f0e" />
              </linearGradient>
              <linearGradient id="panel-three" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2a3a36" />
                <stop offset="1" stopColor="#0b0f0e" />
              </linearGradient>
              <filter
                id="smoke-wisp"
                x="-30%"
                y="-30%"
                width="160%"
                height="160%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency=".008"
                  numOctaves="3"
                  seed="8"
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="60"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>
            <path
              className="panel p1"
              d="M36 28 Q0 28 0 64 L0 600 L680 600 L268 34 Q266 28 258 28 Z"
              fill="url(#panel-one)"
            />
            <path
              className="panel p2"
              d="M282 31 L560 40 Q577 40 588 55 L990 600 L700 600 L278 42 Z"
              fill="url(#panel-two)"
            />
            <path
              className="panel p3"
              d="M598 42 L966 40 Q1000 40 1000 76 L1000 600 Z"
              fill="url(#panel-three)"
            />
          </svg>

          <div className="smoke" aria-hidden="true">
            <span className="smoke-layer smoke-a" />
            <span className="smoke-layer smoke-b wisp" />
            <span className="smoke-layer smoke-c" />
            <span className="smoke-layer smoke-d" />
            <span className="smoke-layer smoke-e" />
          </div>

          <div
            className="portrait"
            title="Click to change photo"
            onClick={() => file.current.click()}
          >
            <img className="portrait-image" src={photo} alt="Gaurav Tiwari" />
            <svg
              className="crk"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <g className="crack-lines" fill="none" stroke="#fff">
                <path
                  d="M26 36L42 46L37 53L57 62L50 68L72 82"
                  strokeWidth=".45"
                />
                <path d="M64 28L56 44L67 51L60 66" strokeWidth=".3" />
              </g>
            </svg>
            <input
              ref={file}
              type="file"
              accept="image/*"
              hidden
              onClick={(event) => event.stopPropagation()}
              onChange={pick}
            />
          </div>

          <div className="copy">
            <div className="eb">
              MERN Stack Developer • Intern at Vande Digital
            </div>
            <h1>GAURAV</h1>
            <div className="sub">
              MERN STACK <i>/</i> FULL STACK DEVELOPER
            </div>
            <p>Building fast, scalable web apps that solve real problems.</p>
            <div className="bt">
              <a className="btn o" href="#projects">
                Explore my work
              </a>
              <a className="btn o" href="#contact">
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
