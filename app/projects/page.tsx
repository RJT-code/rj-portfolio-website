import { Projects } from "@/components/sections/projects";
import type { GallerySearchParams } from "@/components/projects/project-filters";
import { projects } from "@/data/projects";
import { routeMetadata } from "@/lib/route-metadata";

export const metadata = routeMetadata({
  path: "/projects",
  title: "Projects",
  description: "Browse RJ B. Tolibas’s UI/UX designs, responsive websites, and full-stack web applications.",
  image: projects[0]?.image,
});

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<GallerySearchParams> }) {
  return <Projects searchParams={await searchParams} />;
}
