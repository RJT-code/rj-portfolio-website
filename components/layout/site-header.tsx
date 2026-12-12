import Image from "next/image";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavLink } from "@/components/layout/nav-link";
import { contactNavigation, primaryNavigation } from "@/components/layout/site-navigation";
import { Container } from "@/components/ui/container";

const [contactLabel, contactHref] = contactNavigation;

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container className="flex min-h-(--header-height) items-center justify-between gap-3">
        <NavLink href="/" className="brand">
          <Image src="/brand/logo-white.webp" alt="" width={36} height={36} />
          <span>RJ Tolibas<span className="sr-only">, home</span></span>
        </NavLink>
        <nav className="hidden items-center gap-8 xl:flex" aria-label="Primary navigation">
          {primaryNavigation.map(([label, href]) => <NavLink key={href} href={href}>{label}</NavLink>)}
        </nav>
        <div className="hidden xl:block">
          <NavLink href={contactHref} className="button button-outline">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </NavLink>
        </div>
        <MobileMenu>
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {primaryNavigation.map(([label, href]) => <NavLink key={href} href={href}>{label}</NavLink>)}
            <NavLink href={contactHref}>{contactLabel} <span aria-hidden="true">↗</span></NavLink>
          </nav>
        </MobileMenu>
      </Container>
      <div className="reading-progress" aria-hidden="true" />
    </header>
  );
}
