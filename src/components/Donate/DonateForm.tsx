import SectionTitle from "../Common/SectionTitle";

const DonateForm = () => {
  const donationOptions = [
    {
      amount: 50,
      description: "Provides educational materials for one child",
    },
    {
      amount: 100,
      description: "Supports healthcare equipment for patients",
    },
    {
      amount: 250,
      description: "Funds community development projects",
    },
    {
      amount: 500,
      description: "Major project contribution",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-2">
          {/* Donation Form */}
          <div>
            <SectionTitle
              title="Make a Donation"
              paragraph="Your contribution helps us continue our humanitarian work and create positive change in communities across Ukraine and beyond."
              mb="44px"
            />

            <div className="mb-8">
              <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
                Choose Your Donation Amount
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {donationOptions.map((option, index) => (
                  <div
                    key={index}
                    className="cursor-pointer rounded-lg border border-body-color/[.15] bg-white p-4 text-center transition-all hover:border-primary hover:shadow-md dark:border-white/[.15] dark:bg-gray-dark"
                  >
                    <div className="text-2xl font-bold text-primary">${option.amount}</div>
                    <div className="text-sm text-body-color dark:text-body-color-dark">
                      {option.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium text-black dark:text-white">
                Custom Amount
              </label>
              <input
                type="number"
                placeholder="Enter amount"
                className="w-full rounded-md border border-body-color/[.15] px-4 py-3 text-body-color placeholder-body-color focus:border-primary focus:outline-none dark:border-white/[.15] dark:bg-gray-dark dark:text-white"
              />
            </div>

            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium text-black dark:text-white">
                Project Preference (Optional)
              </label>
              <select className="w-full rounded-md border border-body-color/[.15] px-4 py-3 text-body-color focus:border-primary focus:outline-none dark:border-white/[.15] dark:bg-gray-dark dark:text-white">
                <option value="">General Fund</option>
                <option value="education">Education Support</option>
                <option value="healthcare">Healthcare Assistance</option>
                <option value="children">Children&apos;s Projects</option>
                <option value="community">Community Development</option>
              </select>
            </div>

            <button className="w-full rounded-md bg-primary px-6 py-3 text-white hover:bg-primary/80">
              Donate Now
            </button>
          </div>

          {/* Contact Information */}
          <div>
            <div className="rounded-lg bg-primary/10 p-8">
              <h3 className="mb-6 text-2xl font-bold text-black dark:text-white">
                Contact Us for Donations
              </h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="mb-2 font-semibold text-black dark:text-white">
                    Email
                  </h4>
                  <p className="text-body-color dark:text-body-color-dark">
                    <a href="mailto:info@rckib.org.ua" className="text-primary hover:text-primary/80">
                      info@rckib.org.ua
                    </a>
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 font-semibold text-black dark:text-white">
                    Bank Transfer Details
                  </h4>
                  <div className="text-sm text-body-color dark:text-body-color-dark">
                    <p>Account Name: Rotary Club Kyiv International Business</p>
                    <p>Bank: [Bank Name]</p>
                    <p>IBAN: [IBAN Number]</p>
                    <p>SWIFT: [SWIFT Code]</p>
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 font-semibold text-black dark:text-white">
                    Other Ways to Support
                  </h4>
                  <ul className="text-sm text-body-color dark:text-body-color-dark">
                    <li>• Become a member</li>
                    <li>• Volunteer your time</li>
                    <li>• Spread awareness</li>
                    <li>• Corporate partnerships</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-body-color/[.15] bg-white p-8 dark:border-white/[.15] dark:bg-gray-dark">
              <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
                Your Impact
              </h3>
              <div className="space-y-3 text-sm text-body-color dark:text-body-color-dark">
                <p>• $50 provides educational materials for one child</p>
                <p>• $100 supports healthcare equipment for patients</p>
                <p>• $250 funds community development projects</p>
                <p>• $500 enables major humanitarian initiatives</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonateForm;
