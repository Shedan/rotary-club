import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Rotary Club Kyiv International Business",
  description: "Get in touch with Rotary Club Kyiv International Business. Contact us for membership inquiries, project collaborations, or general information.",
  keywords: "contact Rotary Club Kyiv, Rotary International Ukraine contact, membership inquiry, humanitarian projects",
  openGraph: {
    title: "Contact Us | Rotary Club Kyiv International Business",
    description: "Get in touch with us for membership inquiries, project collaborations, or general information.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Rotary Club Kyiv International Business",
    description: "Get in touch with us for membership inquiries, project collaborations, or general information.",
  },
};

const ContactPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Contact Us"
        description="Get in touch with Rotary Club Kyiv International Business. We welcome inquiries about membership, project collaborations, and general information."
      />
      <Contact />
    </>
  );
};

export default ContactPage;
