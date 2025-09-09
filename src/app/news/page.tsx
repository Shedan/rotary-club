import Breadcrumb from "@/components/Common/Breadcrumb";
import NewsList from "@/components/News/NewsList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "News & Updates | Rotary Club Kyiv International Business",
  description: "Stay informed about our latest initiatives, success stories, and Rotary International news. Updates about our projects, events, and partnerships.",
  keywords: "Rotary news Kyiv, Rotary International updates, Ukraine charity news, humanitarian projects",
  openGraph: {
    title: "News & Updates | Rotary Club Kyiv International Business",
    description: "Latest news and updates from our humanitarian projects and initiatives.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "News & Updates | Rotary Club Kyiv International Business",
    description: "Latest news and updates from our humanitarian projects and initiatives.",
  },
};

const NewsPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="News & Updates"
        description="Stay informed about our latest initiatives, success stories, and Rotary International news."
      />
      <NewsList />
    </>
  );
};

export default NewsPage;
