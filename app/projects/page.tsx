import type { Metadata } from "next";
import { AllProjects } from "@/components/projects/AllProjects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Every project in detail: a trading platform, a travel planner, a wallpaper hub and a data pipeline.",
};

export default function ProjectsPage() {
  return <AllProjects />;
}
