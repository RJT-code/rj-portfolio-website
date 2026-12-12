import { Contact } from "@/components/sections/contact";
import { profileLocation } from "@/data/profile";
import { routeMetadata } from "@/lib/route-metadata";

export const metadata = routeMetadata({
  path: "/contact",
  title: "Contact",
  description: `Email or call RJ B. Tolibas, a UI/UX designer and full-stack web developer based in ${profileLocation}.`,
});

export default function ContactPage() {
  return <Contact />;
}
