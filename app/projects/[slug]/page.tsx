import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectExternalLink } from "@/components/projects/project-external-link";
import { ProjectPreview } from "@/components/projects/project-preview";
import { Container } from "@/components/ui/container";
import { projectCategories, projectPath, projects } from "@/data/projects";
import { routeMetadata } from "@/lib/route-metadata";
import "@/components/projects/project-showcase.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return routeMetadata({
    path: projectPath(slug),
    title: project.title,
    description: project.shortDescription,
    image: project.image,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  const tools = project.tool.split(",").map((tool) => tool.trim());

  return (
    <article key={slug} className="site-section case-page" aria-labelledby="case-title">
      <Container>
        <header className="case-header" data-reveal>
          <div className="case-nav">
            <Link href="/projects" className="text-link"><span aria-hidden="true">←</span> All projects</Link>
            <ProjectExternalLink project={project} />
            {project.demoPath && (
              <Link href={project.demoPath} className="text-link">Open Demo <span aria-hidden="true">→</span></Link>
            )}
          </div>

          <div className="case-heading">
            <div>
              <div className="case-kicker">
                <p className="eyebrow">{project.categoryLabel ?? projectCategories[project.category]}</p>
                {project.status && <p className="project-status"><span aria-hidden="true" />{project.status}</p>}
              </div>
              <h1 id="case-title" className="display-heading case-title">{project.title}</h1>
            </div>
            <p className="case-intro">{project.summary ?? project.shortDescription}</p>
          </div>

          <dl className="case-facts">
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Project type</dt><dd>{project.projectType}</dd></div>
            <div><dt>Deliverable</dt><dd>{project.deliverable}</dd></div>
            <div>
              <dt>{project.category === "design" ? "Design tools" : "Technologies"}</dt>
              <dd><ul className="case-tools">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></dd>
            </div>
          </dl>
        </header>

        <div className="case-art" data-reveal>
          <ProjectPreview image={project.cover ?? project.image} variant="case" />
          <ul className="case-topics" aria-label="Project topics">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </div>

        {project.summary && (
          <section className="case-section" aria-labelledby="case-overview" data-reveal>
            <h2 id="case-overview">Overview</h2>
            <p>{project.shortDescription}</p>
          </section>
        )}

        {project.highlights && (
          <section className="case-section" aria-labelledby="case-highlights" data-reveal>
            <h2 id="case-highlights">What it covers</h2>
            <dl className="case-highlights">
              {project.highlights.map(({ title, description }) => (
                <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
              ))}
            </dl>
          </section>
        )}

        {project.fullPage && (
          <details className="case-full-page" data-reveal>
            <summary>Full-page screenshot <span className="disclosure-icon" aria-hidden="true" /></summary>
            <Image
              {...project.fullPage}
              alt={`Full-page website screenshot for ${project.title}`}
              unoptimized
              loading="lazy"
            />
          </details>
        )}
      </Container>
    </article>
  );
}
