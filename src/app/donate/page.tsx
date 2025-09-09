import Breadcrumb from "@/components/Common/Breadcrumb";
import DonateForm from "@/components/Donate/DonateForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate | Rotary Club Kyiv International Business",
  description: "Support our humanitarian projects and initiatives. Your donation helps us create positive change in communities across Ukraine and beyond.",
  keywords: "donate Rotary Ukraine, charity donation, humanitarian aid, Rotary projects support",
  openGraph: {
    title: "Donate | Rotary Club Kyiv International Business",
    description: "Support our humanitarian projects and initiatives.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Donate | Rotary Club Kyiv International Business",
    description: "Support our humanitarian projects and initiatives.",
  },
};

const DonatePage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Donate"
        description="Your donation helps us continue our humanitarian work and create positive change in communities."
      />
      <DonateForm />
    </>
  );
};

export default DonatePage;
