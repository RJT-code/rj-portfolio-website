import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechnologyBadge } from "@/components/sections/technology-badge";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="site-section about-skills" aria-labelledby="skills-title">
      <Container>
        <SectionHeading eyebrow="Skills & technologies" headingId="skills-title" title="What I" accent="build with." />
        <dl className="about-skill-list">
          {skillGroups.map(({ title, skills }) => (
            <div className="about-skill-row" key={title} data-reveal>
              <dt>{title}</dt>
              <dd>
                <ul className="technology-badges" role="list">
                  {skills.flatMap(({ tools, use }) => tools.map((tool) => (
                    <TechnologyBadge key={tool} tool={tool} description={use} />
                  )))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
