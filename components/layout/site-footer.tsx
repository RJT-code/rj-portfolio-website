import Image from "next/image";
import Link from "next/link";
import { contactNavigation, primaryNavigation } from "@/components/layout/site-navigation";
import { Container } from "@/components/ui/container";
import { LinkedInLink } from "@/components/ui/linkedin-link";

const footerNavigation = [...primaryNavigation, contactNavigation];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex items-center gap-3">
          <Image src="/brand/logo-white.webp" alt="" width={30} height={30} />
          <p>© {new Date().getFullYear()} RJ B. Tolibas</p>
        </div>
        <nav className="order-last flex w-full flex-wrap gap-x-5 sm:order-none sm:w-auto" aria-label="Footer navigation">
          {footerNavigation.map(([label, href]) => <Link key={href} className="nav-link" href={href}>{label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <LinkedInLink compact />
          <a className="text-link" href="#main-content">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </Container>
    </footer>
  );
}
