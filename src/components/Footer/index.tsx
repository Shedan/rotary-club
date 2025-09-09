"use client";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <>
      <footer className="relative z-10 bg-white pt-16 dark:bg-gray-dark md:pt-[120px] xl:pt-[160px]">
        <div className="container">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4 md:w-1/2 lg:w-4/12 xl:w-5/12">
              <div className="mb-12 max-w-[360px] lg:mb-16">
                <Link href="/" className="mb-8 inline-block">
                  <Image
                    src="/images/logo/logo.svg"
                    alt="logo"
                    className="w-full dark:hidden"
                    width={140}
                    height={30}
                  />
                  <Image
                    src="/images/logo/logo-white.svg"
                    alt="logo"
                    className="hidden w-full dark:block"
                    width={140}
                    height={30}
                  />
                </Link>
                <p className="text-body-color dark:text-body-color-dark mb-9 text-base font-medium leading-relaxed">
                  Rotary Club Kyiv International Business is a young Rotary Club in Kyiv uniting Ukrainian and foreign professionals and entrepreneurs for the implementation of humanitarian projects.
                </p>
                <div className="flex items-center space-x-4">
                  <a
                    href="#"
                    aria-label="social-link"
                    className="text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                  >
                    <svg width="20" height="20" fill="currentColor" className="fill-current">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                  <a
                    href="#"
                    aria-label="social-link"
                    className="text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                  >
                    <svg width="20" height="20" fill="currentColor" className="fill-current">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                  <a
                    href="#"
                    aria-label="social-link"
                    className="text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                  >
                    <svg width="20" height="20" fill="currentColor" className="fill-current">
                      <path d="M10 0C4.477 0 0 4.477 0 10c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0110 4.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C17.137 18.163 20 14.418 20 10c0-5.523-4.477-10-10-10z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-2/12 xl:w-2/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="text-body-color dark:text-white mb-10 text-xl font-semibold">
                  Quick Links
                </h2>
                <ul>
                  <li>
                    <Link
                      href="/about"
                      className="text-body-color dark:text-body-color-dark mb-4 inline-block text-base font-medium hover:text-primary"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/membership"
                      className="text-body-color dark:text-body-color-dark mb-4 inline-block text-base font-medium hover:text-primary"
                    >
                      Membership
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/projects"
                      className="text-body-color dark:text-body-color-dark mb-4 inline-block text-base font-medium hover:text-primary"
                    >
                      Projects
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/news"
                      className="text-body-color dark:text-body-color-dark mb-4 inline-block text-base font-medium hover:text-primary"
                    >
                      News
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-3/12 xl:w-2/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="text-body-color dark:text-white mb-10 text-xl font-semibold">
                  Contact Info
                </h2>
                <ul className="space-y-4">
                  <li>
                    <p className="text-body-color dark:text-body-color-dark text-base font-medium">
                      Email:{" "}
                      <a
                        href="mailto:info@rckib.org.ua"
                        className="text-primary hover:text-primary/80"
                      >
                        info@rckib.org.ua
                      </a>
                    </p>
                  </li>
                  <li>
                    <p className="text-body-color dark:text-body-color-dark text-base font-medium">
                      Kyiv, Ukraine
                    </p>
                  </li>
                  <li>
                    <p className="text-body-color dark:text-body-color-dark text-base font-medium">
                      Rotary International Member
                    </p>
                  </li>
                </ul>
              </div>
            </div>

            <div className="w-full px-4 md:w-1/2 lg:w-3/12 xl:w-3/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="text-body-color dark:text-white mb-10 text-xl font-semibold">
                  Our Mission
                </h2>
                <p className="text-body-color dark:text-body-color-dark text-base font-medium leading-relaxed">
                  &ldquo;Where business leaders connect and serve on a voluntary basis to improve lives of those in need.&rdquo;
                </p>
                <div className="mt-6">
                  <Link
                    href="/donate"
                    className="inline-block rounded-md bg-primary px-6 py-3 text-white hover:bg-primary/80"
                  >
                    Donate Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-body-color/[.15] py-8 dark:border-white/[.15]">
          <div className="container">
            <div className="flex flex-col items-center justify-between lg:flex-row">
              <div className="text-body-color dark:text-body-color-dark text-center lg:text-left">
                <p className="text-base">
                  © 2024 Rotary Club Kyiv International Business. All rights reserved.
                </p>
              </div>
              <div className="mt-6 lg:mt-0">
                <p className="text-body-color dark:text-body-color-dark text-base">
                  Part of{" "}
                  <a
                    href="https://www.rotary.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80"
                  >
                    Rotary International
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
