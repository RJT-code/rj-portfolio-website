import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechnologyBadge } from "@/components/sections/technology-badge";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" tabIndex={-1} className="site-section about-experience" aria-labelledby="experience-title">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
          <SectionHeading eyebrow="Experience" headingId="experience-title" title="Experience," accent="in practice." description="My background spans interface design, website content, and remote digital support." />
          <Link className="button button-outline" href="/resume" data-reveal>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10Zm0 0v7h7M8 14h8m-8 3h6" />
            </svg>
            View Resume
          </Link>
        </div>
        <ol className="experience-list" role="list" aria-label="Professional experience">
          {experience.map((entry) => (
            <li className="experience-entry" key={`${entry.role}-${entry.organization}`}>
              <div className="experience-period" data-reveal>
                <p className="fine-print">{entry.period}</p>
                <p className="experience-arrangement">{entry.arrangement}</p>
              </div>
              <div className="experience-content" data-reveal>
                <h3>{entry.role}</h3>
                <p className="experience-organization">{entry.organization}{entry.location ? ` · ${entry.location}` : ""}</p>
                <ul className="experience-highlights">{entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                {entry.tools && (
                  <ul className="technology-badges experience-tools" role="list" aria-label="Tools used">
                    {entry.tools.map((tool) => <TechnologyBadge key={tool} tool={tool} />)}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
