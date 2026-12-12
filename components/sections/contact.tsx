import Link from "next/link";
import { Container } from "@/components/ui/container";
import { LinkedInLink } from "@/components/ui/linkedin-link";
import { profileLocation } from "@/data/profile";

export function Contact({ preview = false }: { preview?: boolean }) {
  const Heading = preview ? "h2" : "h1";

  return (
    <section id="contact" tabIndex={-1} className="contact-section" aria-labelledby="contact-title">
      <Container>
        <div className={preview ? "contact-grid contact-preview" : "contact-grid"} data-reveal>
          <div>
            <p className="eyebrow">Contact</p>
            <Heading id="contact-title" className="display-heading">Have something <span className="heading-accent">in mind?</span></Heading>
            <p className="section-intro">{preview ? "Tell me what you’re working on." : "I’m open to work and freelance opportunities, including remote roles. Tell me what you’re working on."}</p>
            {preview ? (
              <Link className="button button-primary" href="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
            ) : (
              <a className="button button-primary" href="mailto:tolibasrjb682@gmail.com">Send an email <span aria-hidden="true">↗</span></a>
            )}
          </div>
          {!preview && (
            <address className="contact-address">
              <div><span className="fine-print">Email</span><a href="mailto:tolibasrjb682@gmail.com">tolibasrjb682@gmail.com</a></div>
              <div><span className="fine-print">Phone</span><a href="tel:+639512348866">+63 951 234 8866</a></div>
              <div><span className="fine-print">LinkedIn</span><LinkedInLink /></div>
              <div><span className="fine-print">Based in</span><p>{profileLocation}</p></div>
            </address>
          )}
        </div>
      </Container>
    </section>
  );
}
