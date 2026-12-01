import { useRef } from "react";
import { PROJECTS } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import useMasonry from "../hooks/useMasonry";

const SIGNATURE = PROJECTS.map((p) => p.title).join("\u0000");

export default function Projects() {
  const grid = useRef<HTMLUListElement>(null);
  useMasonry(grid, SIGNATURE);

  return (
    <section id="projects" className="page">
      <h2 className="page__title">Projects</h2>

      <ul className="projects" ref={grid}>
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </ul>
    </section>
  );
}
