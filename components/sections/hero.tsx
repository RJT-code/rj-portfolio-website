import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { profileLocation } from "@/data/profile";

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
                  alt="Black-and-white portrait of RJ B. Tolibas in a suit"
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
