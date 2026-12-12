import Link from "next/link";
import { Container } from "@/components/ui/container";
import { routeMetadata } from "@/lib/route-metadata";
import "./resume.css";

const filename = "RJ-B-Tolibas-Resume.pdf";
const fileUrl = `/documents/${filename}`;
const previewUrl = `${fileUrl}#view=Fit&navpanes=0`;
const openPdf = { href: fileUrl, target: "_blank", rel: "noopener noreferrer" };

export const metadata = routeMetadata({
  path: "/resume",
  title: "Resume",
  description: "View or download RJ B. Tolibas’s resume covering UI/UX design, web development, and professional experience.",
});

export default function ResumePage() {
  return (
    <section className="site-section resume-page" aria-labelledby="resume-title">
      <Container>
        <Link className="text-link resume-back" href="/about">
          <span aria-hidden="true">←</span> Back to About
        </Link>

        <div className="resume-header" data-reveal>
          <h1 className="display-heading" id="resume-title">My <span className="heading-accent">Resume</span></h1>
          <div className="resume-controls">
            <a className="button button-outline" {...openPdf} aria-describedby="resume-print-hint">
              Open PDF to print <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-primary" href={fileUrl} download={filename}>
              Download PDF <span aria-hidden="true">↓</span>
            </a>
            <p id="resume-print-hint">Open the file, then choose Print in your PDF viewer.</p>
          </div>
        </div>

        <section className="resume-viewer" aria-labelledby="resume-viewer-title">
          <div className="resume-viewer-bar">
            <h2 className="eyebrow" id="resume-viewer-title">Resume PDF</h2>
            <a className="text-link" {...openPdf}>
              Open PDF <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <p className="resume-mobile-note">Open the PDF directly or download it to read in your PDF app.</p>
          <object className="resume-embed" data={previewUrl} type="application/pdf" title="RJ B. Tolibas resume PDF">
            <p className="resume-embed-fallback">This browser couldn’t display the embedded PDF. Use Open PDF or Download PDF to read the resume.</p>
          </object>
          <p className="resume-preview-note">If the preview is blank or incomplete, use Open PDF to view the complete document.</p>
        </section>
      </Container>
    </section>
  );
}
