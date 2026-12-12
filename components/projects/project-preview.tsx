import Image from "next/image";
import type { ProjectImage } from "@/data/projects";

type Props = {
  image?: ProjectImage;
  variant?: "gallery" | "featured" | "case";
};

export function ProjectPreview({ image, variant = "gallery" }: Props) {
  const caseStudy = variant === "case";
  const sizes = caseStudy
    ? "(max-width: 767px) calc(100vw - 40px), (max-width: 1440px) 90vw, 1280px"
    : variant === "featured"
      ? "(max-width: 767px) calc(100vw - 40px), (max-width: 1440px) 30vw, 410px"
      : "(max-width: 767px) calc(100vw - 40px), (max-width: 1440px) 46vw, 628px";

  return (
    <div className={caseStudy ? "project-media case-media" : "project-media"}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          {...(caseStudy ? { width: image.width, height: image.height, preload: true } : { fill: true })}
          sizes={sizes}
          className="project-image"
        />
      ) : (
        <div className="project-fallback" aria-hidden="true">
          <div className="workflow">
            <p className="fine-print">Workflow overview</p>
            <p className="workflow-title">Hotel operations</p>
            <div className="workflow-modules">
              <span>Cash<br />vouchers</span>
              <span>Purchase<br />requests</span>
              <span>Maintenance<br />tickets</span>
            </div>
            <div className="workflow-line"><span>Submit</span><span>Review</span><span>Record</span></div>
          </div>
        </div>
      )}
    </div>
  );
}
