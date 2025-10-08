"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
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

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (navigationOpen && !target.closest('.mobile-menu-container')) {
        setNavigationOpen(false);
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleStickyMenu);
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", handleStickyMenu);
        document.removeEventListener("mousedown", handleClickOutside);
      }
    };
  }, [navigationOpen]);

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
              <div className="mobile-menu-container">
                <button
                  onClick={() => setNavigationOpen(!navigationOpen)}
                  aria-label="toggle menu"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 lg:hidden"
                >
                  <svg
                    width="20"
                    height="16"
                    viewBox="0 0 20 16"
                    className={`fill-current text-white transition-transform duration-300 ${
                      navigationOpen ? "rotate-45" : ""
                    }`}
                  >
                    <path d="M19 2H1C0.45 2 0 2.45 0 3C0 3.55 0.45 4 1 4H19C19.55 4 20 3.55 20 3C20 2.45 19.55 2 19 2Z" />
                    <path d="M19 7H1C0.45 7 0 7.45 0 8C0 8.55 0.45 9 1 9H19C19.55 9 20 8.55 20 8C20 7.45 19.55 7 19 7Z" />
                    <path d="M19 12H1C0.45 12 0 12.45 0 13C0 13.55 0.45 14 1 14H19C19.55 14 20 13.55 20 13C20 12.45 19.55 12 19 12Z" />
                  </svg>
                </button>
                <nav
                  className={`absolute right-0 top-full z-50 w-full max-w-[280px] rounded-lg bg-[#1e232e] p-6 shadow-2xl backdrop-blur-md border border-white/10 lg:static lg:block lg:w-full lg:max-w-full lg:bg-transparent lg:p-0 lg:shadow-none lg:border-none transition-all duration-300 ease-in-out ${
                    navigationOpen === true 
                      ? "opacity-100 visible translate-y-0" 
                      : "opacity-0 invisible -translate-y-2 pointer-events-none"
                  } `}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-8">
                    <div className="flex flex-col space-y-4 lg:flex-row lg:space-x-8 lg:space-y-0">
                      {menuData.map((menuItem) => (
                        <Link
                          key={menuItem.id}
                          href={menuItem.path}
                          className="flex py-3 px-2 text-base font-medium text-white hover:text-primary hover:bg-white/5 rounded-md transition-all duration-300 lg:inline-flex lg:whitespace-nowrap lg:px-0 lg:py-0 lg:hover:bg-transparent"
                          onClick={() => setNavigationOpen(false)}
                        >
                          {menuItem.title}
                        </Link>
                      ))}
                    </div>
                    {/* Mobile-only buttons */}
                    <div className="flex flex-col space-y-3 mt-6 lg:hidden">
                      <Link
                        href="/membership"
                        className="rounded-sm border border-primary bg-transparent py-3 px-6 text-center text-base font-bold text-primary transition duration-300 hover:bg-primary hover:text-white"
                        onClick={() => setNavigationOpen(false)}
                      >
                        Join Our Club
                      </Link>
                      <Link
                        href="/donate"
                        className="ease-in-up rounded-sm bg-primary py-3 px-6 text-center text-base font-bold text-white transition duration-300 hover:bg-opacity-80 hover:shadow-signUp"
                        onClick={() => setNavigationOpen(false)}
                      >
                        Donate
                      </Link>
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
