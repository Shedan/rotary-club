import SectionTitle from "../Common/SectionTitle";

const NewsList = () => {
  const news = [
    {
      title: "Music School Support - Barvinsky Hall Opening",
      excerpt: "Opening of the Barvinsky hall at Music Lyceum in Lviv on 17 February. Representing Rotary Club Kyiv International Business which has sponsored stools for the hall and Ukrainian-Austrian Association.",
      content: "Congratulations to the director Lev Zakopets who has been tireless and successful in his endeavours to renovate the lyceum. Major part of the renovation costs of the hall have been borne by Austrian institutions which were represented, among others, by deputy major of city of Graz, Judith Schwendtner and Honorary Consul of Ukraine in Styria region of Austria, Friedrich Moestl.",
      date: "February 17, 2024",
      category: "Education",
      image: "/images/news/music-school.jpg",
    },
    {
      title: "Support for Children Project MRIYA",
      excerpt: "Supporting children's development and education through various initiatives and programs.",
      content: "Our ongoing support for the MRIYA children's project continues to make a positive impact on young lives. Through various educational and developmental programs, we help children reach their full potential.",
      date: "January 15, 2024",
      category: "Children",
      image: "/images/news/children-project.jpg",
    },
    {
      title: "Rehabilitation for Amputees",
      excerpt: "Providing medical assistance and rehabilitation support for amputees in Ukraine.",
      content: "Our healthcare initiative focuses on providing comprehensive rehabilitation support for amputees, including medical equipment, therapy, and psychological support to help them rebuild their lives.",
      date: "December 10, 2023",
      category: "Healthcare",
      image: "/images/news/rehabilitation.jpg",
    },
    {
      title: "International Partnership Strengthened",
      excerpt: "Enhanced collaboration with Austrian institutions and Ukrainian-Austrian Association.",
      content: "We continue to strengthen our international partnerships, particularly with Austrian institutions and the Ukrainian-Austrian Association, working together on humanitarian projects and cultural exchange programs.",
      date: "November 20, 2023",
      category: "Partnerships",
      image: "/images/news/partnership.jpg",
    },
    {
      title: "Community Development Initiative",
      excerpt: "Launching new community development programs across Ukraine.",
      content: "Our latest community development initiative focuses on rebuilding and supporting local communities across Ukraine through various programs including infrastructure improvement, education, and healthcare support.",
      date: "October 5, 2023",
      category: "Community",
      image: "/images/news/community.jpg",
    },
    {
      title: "Rotary International Recognition",
      excerpt: "RCKIB receives recognition for outstanding humanitarian work.",
      content: "Rotary Club Kyiv International Business has been recognized by Rotary International for our outstanding contributions to humanitarian work and our commitment to service above self.",
      date: "September 15, 2023",
      category: "Recognition",
      image: "/images/news/recognition.jpg",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle
          title="Latest News & Updates"
          paragraph="Stay informed about our latest initiatives, success stories, and Rotary International news."
          center
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item, index) => (
            <div
              key={index}
              className="w-full rounded-lg border border-body-color/[.15] bg-white p-8 shadow-three dark:border-white/[.15] dark:bg-gray-dark dark:shadow-none"
              data-wow-delay={`${index * 0.1}s`}
            >
              <div className="mb-6">
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {item.category}
                </span>
                <span className="ml-3 text-sm text-body-color dark:text-body-color-dark">
                  {item.date}
                </span>
              </div>
              
              <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
                {item.title}
              </h3>
              
              <p className="text-body-color dark:text-body-color-dark mb-6">
                {item.excerpt}
              </p>
              
              <div className="flex items-center justify-between">
                <a
                  href={`/news/${index + 1}`}
                  className="text-primary hover:text-primary/80 font-medium"
                >
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="rounded-lg bg-primary/10 p-8">
            <h3 className="mb-5 text-2xl font-bold text-black dark:text-white">
              Stay Connected
            </h3>
            <p className="mb-8 text-lg text-body-color dark:text-body-color-dark">
              Subscribe to our newsletter to receive the latest updates about our projects and initiatives.
            </p>
            <div className="flex max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-l-md border border-body-color/[.15] px-4 py-3 text-body-color placeholder-body-color focus:border-primary focus:outline-none dark:border-white/[.15] dark:bg-gray-dark dark:text-white"
              />
              <button className="rounded-r-md bg-primary px-6 py-3 text-white hover:bg-primary/80">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsList;
