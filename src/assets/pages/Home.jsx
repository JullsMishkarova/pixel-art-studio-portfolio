import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Home() {
  return (
    <main id="top">
      <section className="hero">
        <div className="container">
          <div className="hero-card">
            <h1>Pixel Art Studio</h1>
            <p>
              Web + branding + automation-minded build. Clean UI, real-world logic and
              projects that actually ship.
            </p>

            <div className="hero-cta">
              <a className="btn primary" href="#projects">View Projects</a>
              <a className="btn" href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <p className="subtle">Selected builds — clean, practical, and shippable.</p>

          <div className="projects-grid">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">Contact</h2>
          <p className="subtle">
            Email: <strong>your-email-here</strong>
          </p>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Pixel Art Studio
      </footer>
    </main>
  );
}
