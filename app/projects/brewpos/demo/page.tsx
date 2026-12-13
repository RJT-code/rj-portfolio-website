import Link from "next/link";
import { BrewPOSDemoViewer } from "@/components/projects/brewpos-demo-viewer";
import { Container } from "@/components/ui/container";
import { brewposDemoPath, brewposDemoUrl, brewposProject, brewposStandaloneUrl } from "@/data/projects";
import { routeMetadata } from "@/lib/route-metadata";
import styles from "@/components/projects/brewpos-demo-viewer.module.css";

export const metadata = routeMetadata({
  path: brewposDemoPath,
  title: "BrewPOS Demo",
  description: "Preview BrewPOS on mobile, tablet, and desktop, and try the sample point-of-sale workspace.",
  image: brewposProject.image,
});

export default function BrewPOSDemoPage() {
  return (
    <section className={styles.page} aria-labelledby="brewpos-demo-title">
      <Container className={styles.container}>
        <Link className={`text-link ${styles.back}`} href="/projects">
          <span aria-hidden="true">←</span> Back to Projects
        </Link>

        <header className={styles.header}>
          <div>
            <p className="eyebrow">Point-of-sale demo</p>
            <h1 id="brewpos-demo-title" className="display-heading">BrewPOS</h1>
          </div>
          <p className={styles.disclaimer}>
            <strong>PORTFOLIO DEMO</strong> · Sample data only. Transactions are simulated and data stays within your browser.
          </p>
        </header>

        <BrewPOSDemoViewer demoUrl={brewposDemoUrl} />

        <p className={styles.note}>
          For printing, downloads, installation, and offline testing, <a href={brewposStandaloneUrl} target="_blank" rel="noopener noreferrer">open the standalone application<span className="sr-only"> (opens in a new tab)</span></a>.
        </p>
      </Container>
    </section>
  );
}
