import type { Metadata } from "next";
import { AllProjects } from "@/components/projects/AllProjects";
import { site } from "@/items/site";

const title = "Projects";
const shareTitle = `Projects | ${site.fullName}`;
// A page that sets openGraph replaces the root one, so restate the site name and share image.
const image = "/opengraph-image.png";
const description = "Every project in detail: a trading platform, a travel planner, a wallpaper hub and a data pipeline.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title: shareTitle, description, url: "/projects", siteName: site.fullName, locale: "en_IN", type: "website", images: image },
  twitter: { card: "summary_large_image", title: shareTitle, description, creator: site.xHandle, images: image },
};

export default function ProjectsPage() {
  return <AllProjects />;
}
