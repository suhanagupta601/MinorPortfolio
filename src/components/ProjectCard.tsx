import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, tags, blurb, href, shot, tint } = project;

  const away = href !== "#";

  return (
    <li className="project">
      <div className="project__shot" style={{ background: tint }}>
        {shot ? (
          <img className="project__img" src={shot} alt={`${title} screenshot`} />
        ) : (
          <span className="project__shot-name">{title}</span>
        )}
      </div>

      <p className="project__tags">{tags.join(" · ")}</p>
      <h3 className="project__title">{title}</h3>
      <p className="project__blurb">{blurb}</p>

      <a
        className="project__link"
        href={href}
        target={away ? "_blank" : undefined}
        rel={away ? "noreferrer" : undefined}
      >
        View <span aria-hidden="true">↗</span>
      </a>
    </li>
  );
}
