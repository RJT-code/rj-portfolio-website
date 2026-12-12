import type { ReactNode } from "react";
import type { Project } from "@/data/projects";

type Props = { project: Project; className?: string; children?: ReactNode };

export function ProjectExternalLink({ project, className = "text-link project-external", children }: Props) {
  if (!project.sourceUrl) return null;

  const action = project.category === "design" ? "Open Figma prototype" : "Visit website";
  const label = <>{action} <span aria-hidden="true">↗</span></>;

  return (
    <a
      className={className}
      href={project.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${action} for ${project.title} (opens in a new tab)`}
    >
      {children ? <>{children}<span className="text-link project-external project-card-cta">{label}</span></> : label}
    </a>
  );
}
