import SectionTitle from "../Common/SectionTitle";

const MembershipRequirements = () => {
  const requirements = [
    {
      title: "Professional Status",
      description: "Be a business owner, executive, or professional in a leadership position with a good reputation in the community.",
    },
    {
      title: "Commitment to Service",
      description: "Demonstrate a genuine interest in community service and a willingness to contribute time and resources to Rotary projects.",
    },
    {
      title: "Ethical Standards",
      description: "Uphold high ethical standards in business and personal life, aligned with Rotary's Four-Way Test principles.",
    },
    {
      title: "Attendance",
      description: "Commit to regular attendance at club meetings and participation in club activities and service projects.",
    },
    {
      title: "Sponsorship",
      description: "Be sponsored by an existing club member who can vouch for your character and commitment to Rotary values.",
    },
    {
      title: "Application Process",
      description: "Complete the membership application and participate in an interview with club leadership to discuss your interest and goals.",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle
          title="Membership Requirements"
          paragraph="To maintain the high standards of Rotary International, we have specific requirements for membership in our club."
          center
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {requirements.map((requirement, index) => (
            <div
              key={index}
              className="w-full rounded-lg border border-body-color/[.15] bg-white p-8 shadow-three dark:border-white/[.15] dark:bg-gray-dark dark:shadow-none"
              data-wow-delay={`${index * 0.1}s`}
            >
              <h3 className="mb-5 text-xl font-bold text-black dark:text-white">
                {requirement.title}
              </h3>
              <p className="text-body-color dark:text-body-color-dark">
                {requirement.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="mb-5 text-2xl font-bold text-black dark:text-white">
            The Four-Way Test
          </h3>
          <p className="mb-8 text-lg text-body-color dark:text-body-color-dark">
            Of the things we think, say or do:
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-primary/10 p-6">
              <h4 className="mb-3 text-lg font-semibold text-primary">1. Is it the TRUTH?</h4>
            </div>
            <div className="rounded-lg bg-primary/10 p-6">
              <h4 className="mb-3 text-lg font-semibold text-primary">2. Is it FAIR to all concerned?</h4>
            </div>
            <div className="rounded-lg bg-primary/10 p-6">
              <h4 className="mb-3 text-lg font-semibold text-primary">3. Will it build GOODWILL and BETTER FRIENDSHIPS?</h4>
            </div>
            <div className="rounded-lg bg-primary/10 p-6">
              <h4 className="mb-3 text-lg font-semibold text-primary">4. Will it be BENEFICIAL to all concerned?</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MembershipRequirements;
