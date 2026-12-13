import { BrewPOSDemoViewer } from "@/components/projects/brewpos-demo-viewer";
import { brewposDemoPath, brewposDemoUrl, brewposProject, projectPath } from "@/data/projects";
import { routeMetadata } from "@/lib/route-metadata";

export const metadata = routeMetadata({
  path: brewposDemoPath,
  title: "BrewPOS Demo",
  description: "Preview BrewPOS on mobile, tablet, and desktop, and try the sample point-of-sale workspace.",
  image: brewposProject.image,
});

export default function BrewPOSDemoPage() {
  return <BrewPOSDemoViewer demoUrl={brewposDemoUrl} projectHref={projectPath(brewposProject.slug)} />;
}
