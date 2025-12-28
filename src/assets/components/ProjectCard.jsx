export default function ProjectCard({ project }) {
    return (
      <article className="project-card">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
  
        <div className="tags" aria-label="Tech stack">
          {(project.stack || []).map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>
  
        <div className="card-links">
          <a className="btn" href={project.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="btn primary" href={project.live} target="_blank" rel="noreferrer">
            Live
          </a>
        </div>
      </article>
    );
  }
  