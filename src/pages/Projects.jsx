import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "AWS", "Linux", "Web"];
  const visible = useMemo(() => projects.filter((project) => {
    if (filter === "All") return true;
    if (filter === "AWS") return project.category.includes("AWS");
    if (filter === "Linux") return project.category.includes("Linux") || project.title.includes("Linux");
    return project.category.includes("Web") || project.category.includes("NASA");
  }), [filter]);

  return (
    <div className="content-page">
      <PageHeader eyebrow="PORTFOLIO" title="Projects & practical work." description="A selection of infrastructure, cloud, Linux and software projects. Each case study explains the problem, implementation and key takeaways." />
      <div className="filter-row" role="group" aria-label="Filter projects">
        {categories.map((category) => <button key={category} onClick={() => setFilter(category)} className={filter === category ? "filter-chip selected" : "filter-chip"}>{category}</button>)}
        <span className="filter-count">{visible.length} projects</span>
      </div>
      <div className="project-grid">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </div>
  );
}
