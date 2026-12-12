"use client";

import { useId, useRef, type MouseEvent } from "react";

type Props = {
  title: string;
  role: string;
  technologies: readonly string[];
  deliverable: string;
};

function ProjectFacts({ role, technologies, deliverable }: Omit<Props, "title">) {
  return (
    <dl className="project-facts">
      <div>
        <dt>My role</dt>
        <dd>{role}</dd>
      </div>
      <div>
        <dt>Technologies</dt>
        <dd>
          <ul className="case-tools" role="list">
            {technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </dd>
      </div>
      <div>
        <dt>Deliverable</dt>
        <dd>{deliverable}</dd>
      </div>
    </dl>
  );
}

export function ProjectDetails({ title, ...facts }: Props) {
  const sheet = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  function openSheet(event: MouseEvent<HTMLElement>) {
    const dialog = sheet.current;
    if (typeof dialog?.showModal !== "function" || !window.matchMedia("(width < 48rem), (pointer: coarse)").matches) return;

    event.preventDefault();
    if (dialog.open) return;
    event.currentTarget.focus({ preventScroll: true });
    dialog.showModal();
  }

  function dismissBackdrop(event: MouseEvent<HTMLDialogElement>) {
    const dialog = event.currentTarget;
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  }

  return (
    <>
      <details
        className="project-details"
        name="project-details"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !event.currentTarget.open) return;
          event.preventDefault();
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus({ preventScroll: true });
        }}
      >
        <summary className="project-details-trigger" onClick={openSheet}>
          <span className="project-details-show">Details <span aria-hidden="true">+</span></span>
          <span className="project-details-hide">Close <span aria-hidden="true">×</span></span>
          <span className="sr-only"> for {title}</span>
        </summary>
        <div className="project-details-overlay">
          <div className="project-details-scroll" tabIndex={0} role="region" aria-label={`Project details for ${title}`}>
            <ProjectFacts {...facts} />
          </div>
        </div>
      </details>
      <dialog ref={sheet} className="project-details-sheet" aria-labelledby={titleId} onClick={dismissBackdrop}>
        <div className="project-sheet-content">
          <div className="project-sheet-header">
            <h2 id={titleId}>{title}</h2>
            <form method="dialog">
              <button className="project-details-trigger" type="submit">Close <span aria-hidden="true">×</span></button>
            </form>
          </div>
          <ProjectFacts {...facts} />
        </div>
      </dialog>
    </>
  );
}
