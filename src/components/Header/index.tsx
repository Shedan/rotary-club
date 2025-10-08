"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import menuData from "./menuData";

const Header = () => {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [dropdownToggler, setDropdownToggler] = useState(false);
  const [stickyMenu, setStickyMenu] = useState(false);

  const handleStickyMenu = () => {
    if (window.scrollY >= 80) {
      setStickyMenu(true);
    } else {
      setStickyMenu(false);
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", handleStickyMenu);
  }

  return (
    <>
      <header
        className={`left-0 top-0 z-99999 w-full py-4 ${
          stickyMenu
            ? "fixed z-[9999] bg-[#1e232e] !bg-opacity-80 shadow-sticky backdrop-blur-sm !transition"
            : "absolute bg-[#1e232e]"
        }`}
      >
        <div className="container">
          <div className="relative -mx-4 flex items-center justify-between">
            <div className="flex items-center px-4 xl:mr-12">
              <Link href="/" className="header-logo flex items-center space-x-2 lg:space-x-3">
                <Image
                  src="/images/logo/logo.png"
                  alt="Rotary Club Kyiv International Business"
                  width={60}
                  height={60}
                  className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 object-contain flex-shrink-0"
                  priority
                />
                <div className="flex flex-col">
                  <span className="text-sm sm:text-base lg:text-lg font-bold text-white leading-tight">
                    Rotary Club
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white/90 leading-tight hidden sm:block">
                    Kyiv International Business
                  </span>
                </div>
              </Link>
            </div>
            <div className="flex items-center justify-end pr-16 lg:pr-0 xl:pr-16 2xl:mr-10">
              <div>
                <button
                  onClick={() => setNavigationOpen(!navigationOpen)}
                  aria-label="toggle menu"
                  className="max-h-10 w-10 max-w-[60px] rounded-lg lg:hidden"
                >
                  <svg
                    width="16"
                    height="12"
                    viewBox="0 0 16 12"
                    className="fill-current"
                  >
                    <path d="M15 2H1C0.45 2 0 2.45 0 3C0 3.55 0.45 4 1 4H15C15.55 4 16 3.55 16 3C16 2.45 15.55 2 15 2Z" />
                    <path d="M15 7H1C0.45 7 0 7.45 0 8C0 8.55 0.45 9 1 9H15C15.55 9 16 8.55 16 8C16 7.45 15.55 7 15 7Z" />
                    <path d="M15 12H1C0.45 12 0 12.45 0 13C0 13.55 0.45 14 1 14H15C15.55 14 16 13.55 16 13C16 12.45 15.55 12 15 12Z" />
                  </svg>
                </button>
                <nav
                  className={`absolute right-0 top-full w-full max-w-[250px] rounded-lg bg-white p-4 shadow-signUp dark:bg-gray-dark lg:static lg:block lg:w-full lg:max-w-full lg:bg-transparent lg:p-0 lg:shadow-none ${
                    navigationOpen === true ? "block" : "hidden"
                  } `}
                >
                  <div className="flex items-center lg:flex lg:flex-row lg:space-x-8">
                    <div className="flex flex-col lg:flex-row lg:space-x-8">
                      {menuData.map((menuItem) => (
                        <Link
                          key={menuItem.id}
                          href={menuItem.path}
                          className={`flex py-2 text-base font-medium text-white hover:text-primary lg:inline-flex lg:whitespace-nowrap`}
                        >
                          {menuItem.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </nav>
              </div>
              <div className="ml-8 flex items-center justify-end space-x-4 pr-16 lg:pr-0 xl:pr-16 2xl:mr-10">
                <div>
                  <Link
                    href="/membership"
                    className="hidden rounded-sm border border-primary bg-transparent py-3 px-8 text-base font-bold text-primary transition duration-300 hover:bg-primary hover:text-white md:block md:px-9 lg:px-6 xl:px-9"
                  >
                    Join
                  </Link>
                </div>
                <div>
                  <Link
                    href="/donate"
                    className="ease-in-up hidden rounded-sm bg-primary py-3 px-8 text-base font-bold text-white transition duration-300 hover:bg-opacity-80 hover:shadow-signUp md:block md:px-9 lg:px-6 xl:px-9"
                  >
                    Donate
                  </Link>
                </div>
                <div>
                  <Link
                    href="/membership"
                    className="rounded-sm border border-primary bg-transparent py-3 px-8 text-base font-bold text-primary transition duration-300 hover:bg-primary hover:text-white md:hidden"
                  >
                    Join
                  </Link>
                </div>
                <div>
                  <Link
                    href="/donate"
                    className="ease-in-up rounded-sm bg-primary py-3 px-8 text-base font-bold text-white transition duration-300 hover:bg-opacity-80 hover:shadow-signUp md:hidden"
                  >
                    Donate
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
