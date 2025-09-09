import SectionTitle from "../Common/SectionTitle";

const ProjectsList = () => {
  const projects = [
    {
      title: "Music School Support",
      description: "Opening of the Barvinsky hall at Music Lyceum in Lviv. RCKIB sponsored stools for the hall and Ukrainian-Austrian Association. Major renovation costs borne by Austrian institutions.",
      category: "Education",
      status: "Completed",
      image: "/images/projects/music-school.jpg",
    },
    {
      title: "Support for Children Project MRIYA",
      description: "Supporting children's development and education through various initiatives and programs.",
      category: "Children",
      status: "Active",
      image: "/images/projects/children.jpg",
    },
    {
      title: "Rehabilitation for Amputees",
      description: "Providing medical assistance and rehabilitation support for amputees in Ukraine.",
      category: "Healthcare",
      status: "Active",
      image: "/images/projects/healthcare.jpg",
    },
    {
      title: "Education Support",
      description: "Scholarships and mentorship programs for youth, supporting educational development.",
      category: "Education",
      status: "Active",
      image: "/images/projects/education.jpg",
    },
    {
      title: "Healthcare Assistance",
      description: "Providing aid and equipment to hospitals and patients in need across Ukraine.",
      category: "Healthcare",
      status: "Active",
      image: "/images/projects/healthcare-aid.jpg",
    },
    {
      title: "Community Development",
      description: "Rebuilding and supporting local communities across Ukraine through various initiatives.",
      category: "Community",
      status: "Active",
      image: "/images/projects/community.jpg",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle
          title="Our Humanitarian Projects"
          paragraph="We create and support meaningful projects that bring positive change to communities in Ukraine and beyond."
          center
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="w-full rounded-lg border border-body-color/[.15] bg-white p-8 shadow-three dark:border-white/[.15] dark:bg-gray-dark dark:shadow-none"
              data-wow-delay={`${index * 0.1}s`}
            >
              <div className="mb-8 flex h-[60px] w-[60px] items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary">
                <svg width="30" height="30" viewBox="0 0 30 30" className="fill-current">
                  <path d="M15 0C6.716 0 0 6.716 0 15s6.716 15 15 15 15-6.716 15-15S23.284 0 15 0zm0 28C7.832 28 2 22.168 2 15S7.832 2 15 2s13 5.832 13 13-5.832 13-13 13z"/>
                  <path d="M15 5C9.486 5 5 9.486 5 15s4.486 10 10 10 10-4.486 10-10S20.514 5 15 5zm0 18C10.589 23 7 19.411 7 15s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/>
                </svg>
              </div>
              <h3 className="mb-5 text-xl font-bold text-black dark:text-white">
                {project.title}
              </h3>
              <p className="text-body-color dark:text-body-color-dark mb-4">
                {project.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {project.category}
                </span>
                <span className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                  project.status === 'Completed' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                }`}>
                  {project.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="rounded-lg bg-primary/10 p-8">
            <h3 className="mb-5 text-2xl font-bold text-black dark:text-white">
              Support Our Projects
            </h3>
            <p className="mb-8 text-lg text-body-color dark:text-body-color-dark">
              Your donation helps us continue our humanitarian work and create positive change in communities.
            </p>
            <a
              href="/donate"
              className="inline-block rounded-xs bg-primary px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-primary/80"
            >
              Donate Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsList;
