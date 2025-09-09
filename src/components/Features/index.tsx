import SectionTitle from "../Common/SectionTitle";
import featuresData from "./featuresData";
import SingleFeature from "./SingleFeature";

const Features = () => {
  return (
    <>
      <section
        id="features"
        className="py-16 md:py-20 lg:py-28"
      >
        <div className="container">
          <SectionTitle
            title="Our Main Pillars of Charity Activity"
            paragraph="Where business leaders connect and serve on a voluntary basis to improve lives of those in need."
            center
          />

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {featuresData.map((feature) => (
              <SingleFeature key={feature.id} feature={feature} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;
