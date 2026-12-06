import CallToAction from "@/components/CallToAction/CallToAction";
import ProjectsIntro from "@/components/Projects/ProjectsIntro";
import ProjectsList from "@/components/Projects/ProjectsList";

// Page title and description for Google (replace with the final text)
export const metadata = {
  title: "Projects | Apara Hotel Advisers",
  description: "Selected hotel advisory and management projects across Asia-Pacific.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsIntro />
      <ProjectsList />
      <CallToAction />
    </>
  );
}