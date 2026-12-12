import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

const serviceSymbols = ["◫", "⌘", "⊞"] as const;

export function Services() {
  return (
    <section id="services" tabIndex={-1} className="site-section services-section" aria-labelledby="services-title">
      <Container>
      <SectionHeading as="h1" eyebrow="Services" headingId="services-title" title="What I can build" accent="with you." description="Design, development, and internal tools for the people who use and manage them." />
        <div className="service-grid">
          {services.map(({ title, description, deliverables }, index) => (
            <article className="service-card" data-reveal key={title}>
              <span className="service-symbol" aria-hidden="true">{serviceSymbols[index]}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>{deliverables.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      <div className="section-actions" data-reveal>
        <Link className="button button-primary" href="/contact">Discuss a project <span aria-hidden="true">↗</span></Link>
        <Link className="text-link" href="/projects">See the work <span aria-hidden="true">→</span></Link>
      </div>
      </Container>
    </section>
  );
}
