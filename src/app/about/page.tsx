import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Rotary Club Kyiv International Business",
  description: "Learn about Rotary Club Kyiv International Business - a young Rotary Club in Kyiv uniting Ukrainian and foreign professionals and entrepreneurs for humanitarian projects.",
  keywords: "Rotary Club Kyiv, Rotary International Ukraine, business leaders Kyiv, volunteer projects Ukraine, humanitarian projects",
  openGraph: {
    title: "About Us | Rotary Club Kyiv International Business",
    description: "Learn about our mission, values, and leadership team.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Rotary Club Kyiv International Business",
    description: "Learn about our mission, values, and leadership team.",
  },
};

const AboutPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="About Us"
        description="Learn about Rotary Club Kyiv International Business - our mission, values, and the team that drives our humanitarian initiatives."
      />
      <AboutSectionOne />
      <AboutSectionTwo />
    </>
  );
};

export default AboutPage;
