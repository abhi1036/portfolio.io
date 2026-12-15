import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>
        <span className="project-status">{project.status}</span>
      </div>
      <p className="eyebrow project-category">{project.category}</p>
      <h3>{project.title}</h3>
      <p className="muted project-summary">{project.summary}</p>
      <div className="tag-list">
        {project.stack.slice(0, 4).map((item) => <span className="tag" key={item}>{item}</span>)}
        {project.stack.length > 4 && <span className="tag">+{project.stack.length - 4}</span>}
      </div>
      <div className="project-card-actions">
        <Link to={`/projects/${project.slug}`} className="text-link">View case study <ArrowUpRight size={16} /></Link>
        {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="icon-link" aria-label="Open source repository"><ExternalLink size={17} /></a>}
      </div>
    </article>
  );
}
