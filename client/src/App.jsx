import { useEffect, useState } from 'react';
import fallback from './data.json';
import Loader from './components/Loader.jsx';
import Particles from './components/Particles.jsx';
import CursorEffect from './components/CursorEffect.jsx';
import Hero from './components/Hero.jsx';
import { useReveal } from './components/ui.jsx';
import { Nav, Band, Projects, About, Services, Skills, Contact, Footer } from './components/Sections.jsx';

const API = import.meta.env.VITE_API_URL || '';

export default function App() {
  // Starts with bundled data, then switches to live data from the MongoDB-backed API
  const [d, setD] = useState(fallback);

  useEffect(() => {
    const get = (k) => fetch(`${API}/api/${k}`).then((r) => (r.ok ? r.json() : Promise.reject()));
    Promise.all([get('projects'), get('services'), get('skills')])
      .then(([projects, services, skills]) => projects.length && setD({ projects, services, skills }))
      .catch(() => {});
  }, []);

  useReveal(d);

  return (
    <>
      <Loader />
      <Particles />
      <CursorEffect />
      <Nav />
      <main>
        <Hero />
        <Band d={d} />
        <Projects d={d} />
        <About />
        <Services d={d} />
        <Skills d={d} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
