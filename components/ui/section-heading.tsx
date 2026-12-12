import { Reveal } from "@/components/ui/reveal";

type Props = { eyebrow: string; title: string; accent?: string; description?: string; headingId: string; as?: "h1" | "h2" };

export function SectionHeading({ eyebrow, title, accent, description, headingId, as: Heading = "h2" }: Props) {
  return (
    <Reveal className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <Heading id={headingId} className="display-heading">{title}{accent && <> <span className="heading-accent">{accent}</span></>}</Heading>
      {description && <p className="section-intro">{description}</p>}
    </Reveal>
  );
}
