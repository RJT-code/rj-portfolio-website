import { technologyNames, type Technology } from "@/data/skills";

const textOnlyTools: readonly Technology[] = ["microsoftexcel", "opusclip"];

export function TechnologyBadge({ tool, description }: { tool: Technology; description?: string }) {
  return (
    <li className="technology-badge" title={description}>
      {!textOnlyTools.includes(tool) && (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
          <use href={`/images/about-technologies.svg#${tool}`} />
        </svg>
      )}
      <span>{technologyNames[tool]}</span>
    </li>
  );
}
