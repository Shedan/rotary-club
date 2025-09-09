import Breadcrumb from "@/components/Common/Breadcrumb";
import MembershipBenefits from "@/components/Membership/MembershipBenefits";
import MembershipProcess from "@/components/Membership/MembershipProcess";
import MembershipRequirements from "@/components/Membership/MembershipRequirements";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Membership | Rotary Club Kyiv International Business",
  description: "Join Rotary Club Kyiv International Business - discover the benefits, requirements, and application process for becoming a member of our international business community.",
  keywords: "Rotary Club Membership, Join Rotary, Kyiv Business Club, International Networking, Professional Development",
  openGraph: {
    title: "Membership | Rotary Club Kyiv International Business",
    description: "Join our international business community and make a difference.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Membership | Rotary Club Kyiv International Business",
    description: "Join our international business community and make a difference.",
  },
};

const MembershipPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Membership"
        description="Join Rotary Club Kyiv International Business and become part of a global network of business leaders committed to service above self."
      />
      <MembershipBenefits />
      <MembershipRequirements />
      <MembershipProcess />
    </>
  );
};

export default MembershipPage;
