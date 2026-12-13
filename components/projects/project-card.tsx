import Link from "next/link";
import { ProjectDetails } from "@/components/projects/project-details";
import { ProjectExternalLink } from "@/components/projects/project-external-link";
import { ProjectPreview } from "@/components/projects/project-preview";
import { projectCategories, type Project } from "@/data/projects";

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const titleId = `project-${project.slug}`;

  const content = (
    <>
      <ProjectPreview image={project.cover ?? project.image} variant={compact ? "featured" : "gallery"} />
      <div className="project-copy">
        <p className="project-kicker">
          <span>{project.categoryLabel ?? projectCategories[project.category]}</span>
          <span>{project.projectType}</span>
        </p>
        <div className="project-heading">
          <h3 id={titleId}>{project.title}</h3>
          {project.sourceUrl && <span className="project-arrow" aria-hidden="true">↗</span>}
          {project.demoPath && <span className="project-arrow" aria-hidden="true">→</span>}
        </div>
        <p className="project-description">{project.summary ?? project.shortDescription}</p>
      </div>
    </>
  );

  return (
    <article className="project-card" data-reveal aria-labelledby={titleId}>
      {project.sourceUrl ? (
        <ProjectExternalLink project={project} className="project-action">{content}</ProjectExternalLink>
      ) : project.demoPath ? (
        <Link className="project-action" href={project.demoPath} aria-label={`Open Demo for ${project.title}`}>
          {content}
          <span className="text-link project-external project-card-cta">Open Demo <span aria-hidden="true">→</span></span>
        </Link>
      ) : (
        <div className="project-static">{content}</div>
      )}
      {project.status && <p className="project-status project-card-status"><span aria-hidden="true" />{project.status}</p>}
      <ProjectDetails
        title={project.title}
        role={project.role}
        technologies={project.tool.split(",").map((tool) => tool.trim())}
        deliverable={project.deliverable}
      />
    </article>
  );
}
