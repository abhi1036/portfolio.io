import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFound />;

  return (
    <motion.div className="content-page project-detail" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <Link to="/projects" className="back-link"><ArrowLeft size={15} /> Back to projects</Link>
      <div className="detail-heading">
        <p className="eyebrow">{project.number} / {project.category}</p>
        <h1>{project.title}</h1>
        <p className="page-description">{project.summary}</p>
        <div className="detail-actions">
          <span className="project-status">{project.status}</span>
          {project.repo && <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">View source <ExternalLink size={15} /></a>}
        </div>
      </div>

      <div className="detail-callout">
        <p className="eyebrow">PROJECT OVERVIEW</p>
        <p className="lead">{project.overview}</p>
      </div>

      <div className="detail-columns">
        <section className="detail-section">
          <p className="eyebrow">01 / THE CHALLENGE</p><h2>Problem</h2><p className="muted">{project.problem}</p>
        </section>
        <section className="detail-section">
          <p className="eyebrow">02 / IMPLEMENTATION</p><h2>Solution</h2><p className="muted">{project.solution}</p>
        </section>
      </div>

      <section className="detail-section">
        <p className="eyebrow">03 / BUILD DETAILS</p><h2>Architecture at a glance</h2>
        {project.architectureImage && (
          <a className="architecture-image-wrap" href={project.architectureImage} target="_blank" rel="noreferrer">
            <img className="architecture-image" src={project.architectureImage} alt={`${project.title} architecture diagram`} loading="lazy" />
          </a>
        )}
        <div className="architecture-list">
          {project.architecture.map((item, index) => <div className="architecture-step" key={item}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong>{index < project.architecture.length - 1 && <span className="architecture-arrow">↓</span>}</div>)}
        </div>
      </section>

      {project.gallery?.length > 0 && (
        <section className="detail-section">
          <p className="eyebrow">04 / PROJECT EVIDENCE</p><h2>Deployment screenshots</h2>
          <div className="project-gallery">
            {project.gallery.map((item) => (
              <a className="gallery-item" href={item.src} target="_blank" rel="noreferrer" key={item.src}>
                <img src={item.src} alt={item.title} loading="lazy" />
                <span>{item.title}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="detail-section">
        <p className="eyebrow">05 / WHAT WAS DONE</p><h2>Implementation highlights</h2>
        <ul className="check-list">{project.highlights.map((item) => <li key={item}><CheckCircle2 size={17} />{item}</li>)}</ul>
      </section>

      <section className="detail-section">
        <p className="eyebrow">06 / TECHNOLOGIES</p><h2>Tools & services</h2>
        <div className="tag-list large-tags">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
      </section>

      <section className="detail-section">
        <p className="eyebrow">07 / TAKEAWAYS</p><h2>What I learned</h2>
        <ul className="plain-list">{project.lessons.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <div className="detail-bottom"><p>Interested in the approach or implementation?</p><Link to="/contact" className="text-link">Let's talk <ArrowUpRight size={16} /></Link></div>
    </motion.div>
  );
}
