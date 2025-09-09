import Breadcrumb from "@/components/Common/Breadcrumb";
import ProjectsList from "@/components/Projects/ProjectsList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Rotary Club Kyiv International Business",
  description: "Discover our humanitarian projects and initiatives that create positive change in Ukraine and beyond. From education support to healthcare assistance.",
  keywords: "Rotary projects Ukraine, charity Kyiv, humanitarian aid Rotary, education support, healthcare assistance",
  openGraph: {
    title: "Projects | Rotary Club Kyiv International Business",
    description: "Our humanitarian projects and initiatives that create positive change.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Rotary Club Kyiv International Business",
    description: "Our humanitarian projects and initiatives that create positive change.",
  },
};

const ProjectsPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Our Projects"
        description="We create and support meaningful projects that bring positive change to communities in Ukraine and beyond."
      />
      <ProjectsList />
    </>
  );
};

export default ProjectsPage;
