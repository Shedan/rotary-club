import Image from "next/image";
import SectionTitle from "../Common/SectionTitle";

const AboutSectionTwo = () => {
  const boardMembers = [
    {
      name: "Lada Roslycky",
      position: "President",
      image: "/images/board/lada-roslycky.jpg",
      description: "A Canadian, American citizen of Ukrainian heritage. Founder of Black Trident LLC helping businesses, government representatives and non-governmental organisations understand and work with Ukraine better.",
    },
    {
      name: "Steve Dyball",
      position: "Committee Chair for Service Projects, Public Image Chair",
      image: "/images/board/steve-dyball.jpg",
      description: "A British Chemist and engineer with an international career working across the globe in the Chemical Industry managing Manufacturing Supply Chains and Engineering Projects.",
    },
    {
      name: "Alfred F. Praus",
      position: "Past President",
      image: "/images/board/alfred-praus.jpg",
      description: "An Austrian with a distinguished international career in top level management of Austrian-based, worldwide acting industrial and engineering groups such as RHI and Waagner-Biro.",
    },
    {
      name: "Ibrahim Baladzhaiev",
      position: "Treasurer",
      image: "/images/board/ibrahim-baladzhaiev.jpg",
      description: "International political scientist, Interpreter (English,Turkish, Azerbaijani), CEO & Founder of Balifo LLC, Adviser for Strategic issues in the SA 'UkraineInvest'.",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="-mx-4 flex flex-wrap items-center">
          <div className="w-full px-4 lg:w-1/2">
            <SectionTitle
              title="RCKIB BOARD"
              paragraph="Our leadership team consists of international professionals and entrepreneurs committed to service above self and creating positive change in Ukraine and beyond."
              mb="44px"
            />

            <div className="mb-12 max-w-[570px] lg:mb-0">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {boardMembers.map((member, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-body-color/[.15] bg-white p-6 shadow-three dark:border-white/[.15] dark:bg-gray-dark dark:shadow-none"
                  >
                    <div className="mb-4 flex items-center">
                      <div className="mr-4 h-16 w-16 overflow-hidden rounded-full">
                        <Image
                          src={member.image}
                          alt={member.name}
                          width={64}
                          height={64}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-black dark:text-white">
                          {member.name}
                        </h3>
                        <p className="text-sm text-primary">
                          {member.position}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-body-color dark:text-body-color-dark">
                      {member.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full px-4 lg:w-1/2">
            <div className="relative mx-auto aspect-[25/24] max-w-[500px] lg:mr-0">
              <Image
                src="/images/about/about-image-2.svg"
                alt="RCKIB Board Members"
                fill
                className="mx-auto max-w-full drop-shadow-three dark:hidden dark:drop-shadow-none lg:mr-0"
              />
              <Image
                src="/images/about/about-image-2-dark.svg"
                alt="RCKIB Board Members"
                fill
                className="mx-auto hidden max-w-full drop-shadow-three dark:block dark:drop-shadow-none lg:mr-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionTwo;
