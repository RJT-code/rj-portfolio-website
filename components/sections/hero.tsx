import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { profileLocation } from "@/data/profile";

const portraitNotes = [
  {
    kind: "web",
    title: "Web Developer",
    detail: "Frontend · Backend",
    iconPath: "M3 4h18v13H3zM12 17v4m-4 0h8M9 8l-2 2.5L9 13m6-5 2 2.5-2 2.5m-2-5-2 5",
  },
  {
    kind: "design",
    title: "UI/UX Designer",
    detail: "Figma · Prototypes",
    iconPath: "M4 12a8 8 0 0 1 16 0M3 4h18M12 8l5 8-2 4H9l-2-4 5-8Zm0 2v5m-3 5v2h6v-2",
  },
  {
    kind: "wordpress",
    title: "Freelance Experience",
    detail: "Started in 2022",
    iconPath: "M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10Zm0 0v7h7M8 14h8m-8 3h6",
  },
  {
    kind: "tools",
    title: "Digital Support",
    detail: "Content · Data Research",
    iconPath: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5m-18 4 9 5 9-5",
  },
];

export function Hero() {
  return (
    <section id="home" tabIndex={-1} className="hero" aria-labelledby="hero-title">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Independent designer &amp; developer</p>
            <h1 id="hero-title" className="hero-title">Design with intent.<br /><span className="heading-accent">Build with depth.</span></h1>
            <p className="hero-intro">
              I&apos;m <strong>RJ B. Tolibas</strong>, a UI/UX designer and full-stack web developer based in {profileLocation}. I turn design concepts into responsive websites and functional web applications.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span data-pointer-effect className="magnetic-button">
                <a className="button button-primary" href="#projects">Explore work <span aria-hidden="true">↘</span></a>
              </span>
              <Link className="text-link" href="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
            </div>
          </div>

          <div className="portrait" data-pointer-effect data-reveal>
            <figure className="portrait-plate">
              <div className="portrait-photo">
                <Image
                  src="/images/profile/profile-editorial.webp"
                  alt="Portrait of RJ B. Tolibas in a suit"
                  data-intro-portrait
                  fill
                  preload
                  sizes="(max-width: 639px) calc(100vw - 56px), (max-width: 767px) 480px, (max-width: 1023px) 42vw, 520px"
                  className="portrait-image"
                />
              </div>
              <figcaption className="portrait-caption">
                <span>RJ B. Tolibas</span>
                <span>{profileLocation}</span>
              </figcaption>
            </figure>
            <ul className="portrait-notes" aria-label="Professional highlights" role="list">
              {portraitNotes.map(({ kind, title, detail, iconPath }) => (
                <li key={kind} className="portrait-note" data-kind={kind}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                    <path d={iconPath} />
                  </svg>
                  <strong>{title}</strong>
                  <small>{detail}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hero-footer">
          <span className="availability"><span aria-hidden="true" /> OPEN TO WORK &amp; FREELANCE OPPORTUNITIES</span>
          <a className="hero-scroll" href="#projects">Scroll to selected work <span aria-hidden="true">↓</span></a>
        </div>
      </Container>
    </section>
  );
}
