import Link from "next/link";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Container } from "@/components/ui/container";
import { routeMetadata } from "@/lib/route-metadata";
import "./about.css";

export const metadata = routeMetadata({
  path: "/about",
  title: "About",
  description: "Learn about RJ B. Tolibas’s background in Information Technology, UI/UX design, and full-stack web development.",
});

export default function AboutPage() {
  return (
    <>
      <About />
      <Experience />
      <Skills />
      <section className="about-contact" aria-labelledby="about-contact-title">
        <Container>
          <div className="about-contact-panel" data-reveal>
            <div>
              <p className="eyebrow">Open to work &amp; freelance opportunities</p>
              <h2 className="display-heading" id="about-contact-title">
                Good things start with <span className="heading-accent">a conversation.</span>
              </h2>
              <p className="section-intro">
                Whether it&apos;s a full-time opportunity or a project collaboration, I&apos;d love to hear from you.
              </p>
            </div>
            <Link className="button button-primary" href="/contact">
              Let&apos;s talk <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
