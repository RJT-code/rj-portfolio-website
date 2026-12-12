import type { Metadata } from "next";
import type { ProjectImage } from "@/data/projects";

type Page = {
  path: `/${string}`;
  title: string;
  description: string;
  image?: ProjectImage;
};

export function routeMetadata({ path, title, description, image }: Page): Metadata {
  const socialTitle = `${title} | RJ B. Tolibas`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "RJ B. Tolibas Portfolio",
      locale: "en_US",
      url: path,
      title: socialTitle,
      description,
      images: image ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      images: image ? [image.src] : [],
    },
  };
}
