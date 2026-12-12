import Link from "next/link";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { profileLocation } from "@/data/profile";

const profileLinks = [
  ["skills", "Explore skills & tools", "/about#skills"],
  ["experience", "See experience", "/about#experience"],
  ["services", "Browse services", "/services"],
] as const;

export default function Home() {
  return (
    <>
      <Hero />
      <Projects featured />
      <section id="about" className="site-section about-section" aria-labelledby="about-preview-title">
        <Container className="section-split">
          <SectionHeading eyebrow="About me" headingId="about-preview-title" title="From first sketch" accent="to working software." />
          <div className="about-copy" data-reveal>
            <p>I’m an Information Technology graduate based in {profileLocation}. My work spans Figma prototypes, responsive websites, and internal tools that make everyday workflows easier to manage.</p>
            <Link className="text-link justify-start" href="/about">More about me <span aria-hidden="true">↗</span></Link>
            <ul className="profile-links">
              {profileLinks.map(([id, label, href]) => (
                <li key={id} id={id}><Link className="text-link" href={href}>{label} <span aria-hidden="true">↗</span></Link></li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <Contact preview />
    </>
  );
}
