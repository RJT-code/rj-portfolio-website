import { Services } from "@/components/sections/services";
import { routeMetadata } from "@/lib/route-metadata";

export const metadata = routeMetadata({
  path: "/services",
  title: "Services",
  description: "Explore UI/UX design, full-stack websites, and internal web applications by RJ B. Tolibas.",
});

export default function ServicesPage() {
  return <Services />;
}
