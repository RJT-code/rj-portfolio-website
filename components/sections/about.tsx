import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { profileLocation } from "@/data/profile";

const highlights = [
  ["500h", "UI/UX design internship"],
  ["3+ years", "Working remotely"],
  ["BSIT", "Information Technology graduate"],
] as const;

export function About() {
  return (
    <section id="about" tabIndex={-1} className="site-section about-section" aria-labelledby="about-title">
      <Container>
        <div className="section-split">
          <SectionHeading as="h1" eyebrow="About me" headingId="about-title" title="From first sketch" accent="to working software." />
          <Reveal className="about-copy">
            <p>I&apos;m RJ B. Tolibas, an Information Technology graduate based in {profileLocation}. I enjoy turning complex ideas into approachable digital experiences, from wireframes and prototypes to responsive websites and the systems behind them.</p>
            <p>At REGGIEJAN Web Design Services, I created high-fidelity website designs, interactive prototypes, brand guidelines, and reusable components for B2B and B2C projects. My earlier remote work in content management and data research taught me how much a good interface depends on clear, well-organized information.</p>
          </Reveal>
        </div>
        <dl id="education" className="about-facts" aria-label="Education and experience highlights" data-reveal>
          {highlights.map(([value, label]) => <div key={value}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </Container>
    </section>
  );
}
