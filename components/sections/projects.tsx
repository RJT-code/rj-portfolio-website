import Link from "next/link";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilters, type GallerySearchParams } from "@/components/projects/project-filters";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";
import "@/components/projects/project-showcase.css";

export function Projects({ featured = false, searchParams = {} }: { featured?: boolean; searchParams?: GallerySearchParams }) {
  return (
    <section id="projects" tabIndex={-1} className={featured ? "site-section work-section featured-work" : "site-section work-section"} aria-labelledby="projects-title">
      <Container>
        <SectionHeading
          as={featured ? "h2" : "h1"}
          eyebrow="Portfolio"
          headingId="projects-title"
          title={featured ? "Featured" : "Selected"}
          accent="work."
          description={featured ? undefined : "Responsive website concepts, full-stack builds, and tools for the people who run them."}
        />
        {featured ? (
          <>
            <div className="project-grid featured-grid">
              {projects.slice(0, 3).map((project) => (
                <div className="project-item" key={project.slug}>
                  <ProjectCard project={project} compact />
                </div>
              ))}
            </div>
            <div className="section-actions" data-reveal>
              <Link className="button button-primary" href="/projects">View All Projects <span aria-hidden="true">→</span></Link>
            </div>
          </>
        ) : (
          <ProjectFilters searchParams={searchParams} items={projects.map((project) => ({
            slug: project.slug,
            category: project.category,
            card: <ProjectCard project={project} />,
          }))} />
        )}
      </Container>
    </section>
  );
}
