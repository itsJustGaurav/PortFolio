import { useState } from "react";
import { Counter, Tilt } from "./ui.jsx";
import ProjectSlider from "./ProjectSlider.jsx";

const API = import.meta.env.VITE_API_URL || "";
const Head = ({ eyebrow, title }) => (
  <div className="sh rv">
    <div className="eb">{eyebrow}</div>
    <h2>{title}</h2>
  </div>
);

export function Nav() {
  return (
    <nav>
      <div className="logo">
        <b>G</b>AURAV.
      </div>
      <ul>
        {["Projects", "About", "Services", "Skills", "Contact"].map((l) => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`}>{l}</a>
          </li>
        ))}
      </ul>
      <a className="btn" href="#contact">
        Let’s talk
      </a>
    </nav>
  );
}

export function Band({ d }) {
  const stack = d.skills.filter((s) => s.kind === "stack").length;
  return (
    <section style={{ paddingTop: 40 }}>
      <div className="bnd rv">
        <div>
          <Counter n={d.projects.length} />
          <span>Projects Built</span>
        </div>
        <div>
          <Counter n={stack} />
          <span>Technologies Used</span>
        </div>
        <div>
          <Counter n={d.services.length} />
          <span>Services Offered</span>
        </div>
      </div>
    </section>
  );
}

export function Projects({ d }) {
  return (
    <section id="projects">
      <Head eyebrow="Featured Works" title="Projects" />
      <ProjectSlider projects={d.projects} />
    </section>
  );
}

export function About() {
  return (
    <section id="about">
      <Head eyebrow="Engineer • Developer • Builder" title="About Me" />
      <div className="ab">
        <div className="cd rv">
          <p>
            I’m a MERN Stack Developer from Jodhpur, Rajasthan. A BCA graduate,
            currently pursuing MCA and working as a MERN Stack Developer Intern
            at Vande Digital.
          </p>
          <p style={{ color: "var(--mu)", marginTop: 10, fontSize: ".9rem" }}>
            With 6–12 months of hands-on experience, I turn ideas into working
            products, from REST APIs and databases to responsive front-ends. I’m
            also learning Flutter to build mobile apps.
          </p>
          <div className="lb">TECHNOLOGIES</div>
          <div className="ch">
            {["React.js", "Node.js", "Express.js", "MongoDB", "Firebase"].map(
              (t) => (
                <span className="c" key={t}>
                  {t}
                </span>
              ),
            )}
          </div>
          <div className="lb">AREAS OF FOCUS</div>
          <div className="ch">
            {[
              "Full-Stack Development",
              "Responsive Web Design",
              "REST APIs",
              "Flutter (Learning)",
            ].map((t) => (
              <span className="c r" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="fw rv">
          <div className="fr">
            <div className="im">
              <img src="/images/me-about.webp" alt="Gaurav Tiwari" />
            </div>
            <b>GAURAV</b>
            <span>MERN STACK DEVELOPER</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services({ d }) {
  return (
    <section id="services">
      <Head eyebrow="What I Do" title="Services & Pricing" />
      {d.services.map((s, i) => (
        <details className="rv" key={s._id || s.title}>
          <summary>
            <span className="nm">0{i + 1}</span>
            <b>
              {s.title}
              {s.badge && <span className="bd">{s.badge}</span>}
            </b>
            <span className="pr">
              STARTS FROM<em>{s.price}</em>
            </span>
            <span className="ar">→</span>
          </summary>
          <div>{s.description}</div>
        </details>
      ))}
    </section>
  );
}

export function Skills({ d }) {
  return (
    <section id="skills">
      <Head eyebrow="What I Work With" title="Technical Skills" />
      <div className="sk">
        {d.skills
          .filter((s) => s.kind === "card")
          .map((s) => (
            <Tilt className="cd rv" key={s._id || s.title}>
              <div>
                <h3>{s.title}</h3>
                <p style={{ color: "var(--mu)" }}>{s.subtitle}</p>
              </div>
              <span className="lv">{s.level}</span>
            </Tilt>
          ))}
      </div>
      <div className="sh rv" style={{ marginTop: 70 }}>
        <div className="eb">Language & Tools</div>
        <h2>My Tech Stack</h2>
      </div>
      <div className="ch" style={{ justifyContent: "center" }}>
        {d.skills
          .filter((s) => s.kind === "stack")
          .map((s) => (
            <span
              className="c"
              key={s.title}
              style={{ padding: "10px 18px", fontSize: ".8rem" }}
            >
              {s.title}
            </span>
          ))}
      </div>
    </section>
  );
}

export function Contact() {
  const empty = { name: "", email: "", message: "" };
  const [f, setF] = useState(empty);
  const [st, setSt] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSt("sending");
    try {
      const r = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      if (!r.ok) throw new Error((await r.json()).error);
      setF(empty);
      setSt("sent");
    } catch (err) {
      setSt("error:" + (err.message || "Could not send message"));
    }
  };

  return (
    <section id="contact">
      <Head eyebrow="Get In Touch" title="Let’s Build Together" />
      <form className="rv" onSubmit={submit}>
        <div className="em">
          <b>gaurav1ktiwari@gmail.com</b>
          <span>OPEN TO NEW PROJECTS</span>
        </div>
        <div className="fg">
          <div>
            <label>YOUR NAME</label>
            <input
              required
              maxLength={100}
              placeholder="Your Name"
              value={f.name}
              onChange={set("name")}
            />
          </div>
          <div>
            <label>YOUR EMAIL</label>
            <input
              required
              type="email"
              maxLength={200}
              placeholder="your.email@example.com"
              value={f.email}
              onChange={set("email")}
            />
          </div>
        </div>
        <div>
          <label>MESSAGE & PROJECT SCOPE</label>
          <textarea
            required
            rows={5}
            maxLength={3000}
            placeholder="Tell me about your idea, timeline and what you need built…"
            value={f.message}
            onChange={set("message")}
          />
        </div>
        <button className="btn" type="submit" disabled={st === "sending"}>
          {st === "sending" ? "Sending…" : "Send message"}
        </button>
        {st === "sent" && (
          <p role="status" style={{ color: "#2dd36f", fontSize: ".85rem" }}>
            Message sent. I’ll get back to you soon.
          </p>
        )}
        {st.startsWith("error") && (
          <p role="alert" style={{ color: "#ff8a9b", fontSize: ".85rem" }}>
            {st.slice(6)}
          </p>
        )}
      </form>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="fl">
        {["Projects", "About", "Services", "Skills", "Contact"].map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`}>
            {l}
          </a>
        ))}
      </div>
      © 2026 Gaurav Tiwari. All rights reserved.
    </footer>
  );
}
