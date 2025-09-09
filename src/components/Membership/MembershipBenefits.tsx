import SectionTitle from "../Common/SectionTitle";

const MembershipBenefits = () => {
  const benefits = [
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" className="fill-current">
          <path d="M20 0C8.95431 0 0 8.95431 0 20C0 31.0457 8.95431 40 20 40C31.0457 40 40 31.0457 40 20C40 8.95431 31.0457 0 20 0ZM20 30C14.4772 30 10 25.5228 10 20C10 14.4772 14.4772 10 20 10C25.5228 10 30 14.4772 30 20C30 25.5228 25.5228 30 20 30Z" />
        </svg>
      ),
      title: "Global Network",
      description: "Connect with over 1.4 million Rotary members worldwide across 200+ countries and territories.",
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" className="fill-current">
          <path d="M20 0C8.95431 0 0 8.95431 0 20C0 31.0457 8.95431 40 20 40C31.0457 40 40 31.0457 40 20C40 8.95431 31.0457 0 20 0ZM20 30C14.4772 30 10 25.5228 10 20C10 14.4772 14.4772 10 20 10C25.5228 10 30 14.4772 30 20C30 25.5228 25.5228 30 20 30Z" />
        </svg>
      ),
      title: "Leadership Development",
      description: "Enhance your leadership skills through workshops, training programs, and mentorship opportunities.",
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" className="fill-current">
          <path d="M20 0C8.95431 0 0 8.95431 0 20C0 31.0457 8.95431 40 20 40C31.0457 40 40 31.0457 40 20C40 8.95431 31.0457 0 20 0ZM20 30C14.4772 30 10 25.5228 10 20C10 14.4772 14.4772 10 20 10C25.5228 10 30 14.4772 30 20C30 25.5228 25.5228 30 20 30Z" />
        </svg>
      ),
      title: "Business Opportunities",
      description: "Access international business connections, partnerships, and collaborative projects.",
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" className="fill-current">
          <path d="M20 0C8.95431 0 0 8.95431 0 20C0 31.0457 8.95431 40 20 40C31.0457 40 40 31.0457 40 20C40 8.95431 31.0457 0 20 0ZM20 30C14.4772 30 10 25.5228 10 20C10 14.4772 14.4772 10 20 10C25.5228 10 30 14.4772 30 20C30 25.5228 25.5228 30 20 30Z" />
        </svg>
      ),
      title: "Community Impact",
      description: "Make a positive difference in your community through service projects and charitable initiatives.",
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" className="fill-current">
          <path d="M20 0C8.95431 0 0 8.95431 0 20C0 31.0457 8.95431 40 20 40C31.0457 40 40 31.0457 40 20C40 8.95431 31.0457 0 20 0ZM20 30C14.4772 30 10 25.5228 10 20C10 14.4772 14.4772 10 20 10C25.5228 10 30 14.4772 30 20C30 25.5228 25.5228 30 20 30Z" />
        </svg>
      ),
      title: "Cultural Exchange",
      description: "Experience diverse cultures and perspectives through international exchanges and programs.",
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" className="fill-current">
          <path d="M20 0C8.95431 0 0 8.95431 0 20C0 31.0457 8.95431 40 20 40C31.0457 40 40 31.0457 40 20C40 8.95431 31.0457 0 20 0ZM20 30C14.4772 30 10 25.5228 10 20C10 14.4772 14.4772 10 20 10C25.5228 10 30 14.4772 30 20C30 25.5228 25.5228 30 20 30Z" />
        </svg>
      ),
      title: "Lifelong Friendships",
      description: "Build lasting relationships with like-minded professionals who share your values.",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle
          title="Membership Benefits"
          paragraph="Discover the advantages of joining Rotary Club Kyiv International Business and becoming part of our global community."
          center
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="w-full"
              data-wow-delay={`${index * 0.1}s`}
            >
              <div className="group mb-8 flex h-[70px] w-[70px] items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary">
                {benefit.icon}
              </div>
              <h3 className="mb-5 text-xl font-bold text-black dark:text-white">
                {benefit.title}
              </h3>
              <p className="text-body-color dark:text-body-color-dark">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipBenefits;
