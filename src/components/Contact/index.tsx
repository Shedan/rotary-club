import SectionTitle from "../Common/SectionTitle";

const Contact = () => {
  return (
    <>
      <section id="contact" className="overflow-hidden py-16 md:py-20 lg:py-28">
        <div className="container">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4 lg:w-7/12 xl:w-8/12">
              <SectionTitle
                title="Get In Touch"
                paragraph="We welcome inquiries about membership, project collaborations, donations, and general information about Rotary Club Kyiv International Business."
                mb="44px"
              />

              <div className="mb-12 flex w-full max-w-[370px]">
                <div className="mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded bg-primary bg-opacity-5 text-primary dark:bg-opacity-10">
                  <svg
                    width="28"
                    height="19"
                    viewBox="0 0 28 19"
                    className="fill-current"
                  >
                    <path
                      d="M25.3636 0H2.63636C1.18182 0 0 1.16785 0 2.6052V16.3948C0 17.8322 1.18182 19 2.63636 19H25.3636C26.8182 19 28 17.8322 28 16.3948V2.6052C28 1.16785 26.8182 0 25.3636 0ZM25.3636 1.5721C25.5909 1.5721 25.7727 1.61702 25.9545 1.75177L14.6364 8.53428C14.2273 8.75836 13.7727 8.75836 13.3636 8.53428L2.04545 1.75177C2.22727 1.66194 2.40909 1.5721 2.63636 1.5721H25.3636ZM25.3636 17.383H2.63636C2.09091 17.383 1.59091 16.9338 1.59091 16.3948V3.77889L12.5 10.2698C12.9545 10.494 13.4545 10.494 13.9091 10.2698L24.8182 3.77889V16.3948C24.8182 16.9338 24.3182 17.383 23.7727 17.383H25.3636Z"
                    />
                  </svg>
                </div>
                <div className="w-full">
                  <h4 className="mb-1 text-xl font-bold text-black dark:text-white">
                    Email Address
                  </h4>
                  <p className="text-base text-body-color dark:text-body-color-dark">
                    <a href="mailto:info@rckib.org.ua" className="text-primary hover:text-primary/80">
                      info@rckib.org.ua
                    </a>
                  </p>
                </div>
              </div>

              <div className="mb-12 flex w-full max-w-[370px]">
                <div className="mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded bg-primary bg-opacity-5 text-primary dark:bg-opacity-10">
                  <svg
                    width="24"
                    height="28"
                    viewBox="0 0 24 28"
                    className="fill-current"
                  >
                    <path d="M12 0C5.383 0 0 5.383 0 12C0 18.617 12 28 12 28S24 18.617 24 12C24 5.383 18.617 0 12 0ZM12 16C9.791 16 8 14.209 8 12C8 9.791 9.791 8 12 8C14.209 8 16 9.791 16 12C16 14.209 14.209 16 12 16Z" />
                  </svg>
                </div>
                <div className="w-full">
                  <h4 className="mb-1 text-xl font-bold text-black dark:text-white">
                    Location
                  </h4>
                  <p className="text-base text-body-color dark:text-body-color-dark">
                    Kyiv, Ukraine
                  </p>
                </div>
              </div>

              <div className="mb-12 flex w-full max-w-[370px]">
                <div className="mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded bg-primary bg-opacity-5 text-primary dark:bg-opacity-10">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    className="fill-current"
                  >
                    <path d="M14 0C6.268 0 0 6.268 0 14C0 21.732 6.268 28 14 28C21.732 28 28 21.732 28 14C28 6.268 21.732 0 14 0ZM14 26C7.373 26 2 20.627 2 14C2 7.373 7.373 2 14 2C20.627 2 26 7.373 26 14C26 20.627 20.627 26 14 26Z" />
                    <path d="M14 4C8.486 4 4 8.486 4 14C4 19.514 8.486 24 14 24C19.514 24 24 19.514 24 14C24 8.486 19.514 4 14 4ZM14 22C9.589 22 6 18.411 6 14C6 9.589 9.589 6 14 6C18.411 6 22 9.589 22 14C22 18.411 18.411 22 14 22Z" />
                    <path d="M14 8C10.686 8 8 10.686 8 14C8 17.314 10.686 20 14 20C17.314 20 20 17.314 20 14C20 10.686 17.314 8 14 8ZM14 18C11.794 18 10 16.206 10 14C10 11.794 11.794 10 14 10C16.206 10 18 11.794 18 14C18 16.206 16.206 18 14 18Z" />
                  </svg>
                </div>
                <div className="w-full">
                  <h4 className="mb-1 text-xl font-bold text-black dark:text-white">
                    Rotary International
                  </h4>
                  <p className="text-base text-body-color dark:text-body-color-dark">
                    <a href="https://www.rotary.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80">
                      www.rotary.org
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full px-4 lg:w-5/12 xl:w-4/12">
              <div className="wow fadeInUp rounded-sm bg-white p-8 shadow-three dark:bg-gray-dark dark:shadow-none sm:p-10 lg:px-12 xl:p-14">
                <h3 className="mb-8 text-2xl font-bold text-black dark:text-white">
                  Send us a Message
                </h3>
                <form>
                  <div className="mb-6">
                    <label
                      htmlFor="fullName"
                      className="mb-3 block text-sm font-medium text-dark dark:text-white"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full rounded-sm border border-transparent py-3 px-6 text-base text-body-color placeholder-body-color shadow-one outline-none focus:border-primary focus-visible:shadow-none dark:bg-[#242B51] dark:shadow-signUp"
                    />
                  </div>
                  <div className="mb-6">
                    <label
                      htmlFor="email"
                      className="mb-3 block text-sm font-medium text-dark dark:text-white"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full rounded-sm border border-transparent py-3 px-6 text-base text-body-color placeholder-body-color shadow-one outline-none focus:border-primary focus-visible:shadow-none dark:bg-[#242B51] dark:shadow-signUp"
                    />
                  </div>
                  <div className="mb-6">
                    <label
                      htmlFor="phone"
                      className="mb-3 block text-sm font-medium text-dark dark:text-white"
                    >
                      Phone Number
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your phone number"
                      className="w-full rounded-sm border border-transparent py-3 px-6 text-base text-body-color placeholder-body-color shadow-one outline-none focus:border-primary focus-visible:shadow-none dark:bg-[#242B51] dark:shadow-signUp"
                    />
                  </div>
                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="mb-3 block text-sm font-medium text-dark dark:text-white"
                    >
                      Message
                    </label>
                    <textarea
                      rows={6}
                      placeholder="Enter your message"
                      className="w-full resize-none rounded-sm border border-transparent py-3 px-6 text-base text-body-color placeholder-body-color shadow-one outline-none focus:border-primary focus-visible:shadow-none dark:bg-[#242B51] dark:shadow-signUp"
                    />
                  </div>
                  <div>
                    <button className="rounded-sm bg-primary py-4 px-9 text-base font-medium text-white transition duration-300 ease-in-out hover:bg-opacity-80 hover:shadow-signUp">
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
