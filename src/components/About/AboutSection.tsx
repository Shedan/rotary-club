import Image from "next/image";
import SectionTitle from "../Common/SectionTitle";

const AboutSection = () => {
  return (
    <section id="about" className="pt-16 md:pt-20 lg:pt-28">
      <div className="container">
        <div className="border-b border-body-color/[.15] pb-16 dark:border-white/[.15] md:pb-20 lg:pb-28">
          <div className="-mx-4 flex flex-wrap items-center">
            <div className="w-full px-4 lg:w-1/2">
              <SectionTitle
                title="WHO WE ARE"
                paragraph="A young Rotary Club in Kyiv uniting Ukrainian and foreign professionals and entrepreneurs for the implementation of humanitarian projects, development of high ethical standards in the professional field, assistance in the establishment of peace and good will in Ukraine and the world."
                mb="44px"
              />

              <div className="mb-12 max-w-[570px] lg:mb-0">
                <p className="text-body-color dark:text-body-color-dark text-base font-medium leading-relaxed">
                  Rotary Club Kyiv International Business is presently being registered in Kyiv, Ukraine. Our aims are encouragement and support of decent entrepreneurship, establishing relations between business entities for mutual assistance and service to society.
                </p>
                <p className="text-body-color dark:text-body-color-dark mt-4 text-base font-medium leading-relaxed">
                  We are part of the international Rotary family, an elite worldwide highly-esteemed charity institution with 1.2 million members in 35,000 clubs worldwide.
                </p>
              </div>
            </div>

            <div className="w-full px-4 lg:w-1/2">
              <div className="relative mx-auto aspect-25/24 max-w-[500px] lg:mr-0">
                <Image
                  src="/images/about/about-image.svg"
                  alt="Rotary Club Kyiv International Business"
                  fill
                  className="mx-auto max-w-full drop-shadow-three dark:hidden dark:drop-shadow-none lg:mr-0"
                />
                <Image
                  src="/images/about/about-image-dark.svg"
                  alt="Rotary Club Kyiv International Business"
                  fill
                  className="mx-auto hidden max-w-full drop-shadow-three dark:block dark:drop-shadow-none lg:mr-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
