import Link from "next/link";
import SectionTitle from "../Common/SectionTitle";

const MembershipProcess = () => {
  const steps = [
    {
      number: "01",
      title: "Express Interest",
      description: "Contact us to express your interest in joining Rotary Club Kyiv International Business.",
    },
    {
      number: "02",
      title: "Attend Meetings",
      description: "Visit our club meetings as a guest to learn more about our activities and culture.",
    },
    {
      number: "03",
      title: "Find a Sponsor",
      description: "Connect with an existing member who will sponsor your application for membership.",
    },
    {
      number: "04",
      title: "Submit Application",
      description: "Complete the membership application form with your professional and personal information.",
    },
    {
      number: "05",
      title: "Interview",
      description: "Participate in an interview with club leadership to discuss your goals and commitment.",
    },
    {
      number: "06",
      title: "Approval & Induction",
      description: "Upon approval, you'll be officially inducted as a member of our Rotary club.",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle
          title="How to Join"
          paragraph="Follow these simple steps to become a member of Rotary Club Kyiv International Business."
          center
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={index}
              className="w-full text-center"
              data-wow-delay={`${index * 0.1}s`}
            >
              <div className="mx-auto mb-8 flex h-[80px] w-[80px] items-center justify-center rounded-full bg-primary bg-opacity-10 text-2xl font-bold text-primary">
                {step.number}
              </div>
              <h3 className="mb-5 text-xl font-bold text-black dark:text-white">
                {step.title}
              </h3>
              <p className="text-body-color dark:text-body-color-dark">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="rounded-lg bg-primary/10 p-8">
            <h3 className="mb-5 text-2xl font-bold text-black dark:text-white">
              Ready to Join?
            </h3>
            <p className="mb-8 text-lg text-body-color dark:text-body-color-dark">
              Take the first step towards becoming part of our international business community.
            </p>
            <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
              <Link
                href="/contact"
                className="rounded-xs bg-primary px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-primary/80"
              >
                Contact Us
              </Link>
              <Link
                href="/about"
                className="inline-block rounded-xs bg-black px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-black/90 dark:bg-white/10 dark:text-white dark:hover:bg-white/5"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MembershipProcess;
