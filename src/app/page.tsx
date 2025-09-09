import AboutSection from "@/components/About/AboutSection";
import Blog from "@/components/Blog";
import Brands from "@/components/Brands";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Video from "@/components/Video";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rotary Club Kyiv International Business - Ротарі Клуб Київ Інтернешнл Бізнес",
  description: "Where business leaders connect and serve on a voluntary basis to improve lives of those in need. A young Rotary Club in Kyiv uniting Ukrainian and foreign professionals and entrepreneurs for humanitarian projects.",
  keywords: "Rotary Club Kyiv, Rotary International Ukraine, business leaders Kyiv, humanitarian projects, volunteer work Ukraine, international cooperation",
  openGraph: {
    title: "Rotary Club Kyiv International Business",
    description: "Where business leaders connect and serve on a voluntary basis to improve lives of those in need.",
    type: "website",
    locale: "en_US",
    siteName: "Rotary Club Kyiv International Business",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rotary Club Kyiv International Business",
    description: "Where business leaders connect and serve on a voluntary basis to improve lives of those in need.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <Features />
      <Video />
      <Brands />
      <AboutSection />
      <Testimonials />
      <Pricing />
      <Blog />
      <Contact />
    </>
  );
}
