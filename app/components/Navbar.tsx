"use client";

import tritonLogo from "@/public/images/triton-ws-logo-01.png";
import Image from "next/image";
import NavButton from "../ui/NavButton";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Radio, Compass } from "lucide-react";
import { getHomeDict } from "@/dictionaries";

interface NavbarProps {
  isLiveEventOn?: boolean;
  language?: string;
}

const Navbar = ({ isLiveEventOn = false, language = "en" }: NavbarProps) => {
  const t = getHomeDict(language).navbar;
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const navLinks = [
    { name: t.about, href: "#formats" },
    { name: t.globalRanking, href: "#ranking" },
    { name: t.calendar, href: "#calendar" },
    { name: t.news, href: "/blog" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || isOpen
          ? "bg-black/95 backdrop-blur-md"
          : "bg-transparent md:bg-black/80"
      } border-b border-white/10`}
    >
      <div className="flex justify-between items-center mx-auto px-4 sm:px-6 lg:px-30 h-20 max-w-[1600px]">
        {/* Logo */}
        <div
          className="shrink-0 cursor-pointer flex items-center h-full"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            setIsOpen(false);
          }}
        >
          <Image
            src={tritonLogo}
            width={80}
            height={40}
            alt="Triton logo"
            className="w-auto h-12 md:h-16"
            priority
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-triton-red hover:bg-white/5 px-3 py-2 rounded-md text-sm font-bold uppercase transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          {isLiveEventOn && (
            <Link
              href="/results"
              className="relative group/live inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-sm font-black uppercase tracking-wider bg-neutral-950/90 text-white border border-triton-red/60 shadow-[0_0_20px_rgba(235,0,40,0.35)] hover:bg-triton-red hover:text-white hover:border-triton-red hover:shadow-[0_0_30px_rgba(235,0,40,0.7)] transition-all duration-300 backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-triton-red opacity-80"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-triton-red shadow-[0_0_8px_#eb0028] group-hover/live:bg-white group-hover/live:shadow-[0_0_8px_#ffffff]"></span>
              </span>
              <Radio className="w-4 h-4 text-triton-red group-hover/live:text-white animate-pulse shrink-0" />
              <span>{t.liveResults}</span>
            </Link>
          )}
          <NavButton
            isRed
            text="Find a Race"
            href="/events"
            icon={<Compass className="w-4 h-4 shrink-0" />}
          />
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleMenu}
            className="inline-flex items-center justify-center p-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 focus:outline-none transition-all active:scale-95"
            aria-expanded={isOpen}
          >
            <span className="sr-only">Open main menu</span>
            {!isOpen ? (
              <svg
                className="block h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            ) : (
              <svg
                className="block h-5 w-5 text-triton-red"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-x-0 top-20 bg-neutral-950/95 backdrop-blur-2xl border-b border-white/10 transition-all duration-500 ease-in-out overflow-y-auto ${
          isOpen
            ? "h-[calc(100vh-80px)] opacity-100 translate-y-0"
            : "h-0 opacity-0 -translate-y-10 pointer-events-none"
        }`}
      >
        <div className="px-6 py-10 flex flex-col items-center gap-6 min-h-full">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-white block px-4 py-2 text-xl sm:text-2xl font-black uppercase tracking-wider hover:text-triton-red transition-all duration-300 active:scale-95"
            >
              {link.name}
            </a>
          ))}
          <div className="mt-6 flex flex-col items-center gap-4 w-full max-w-xs">
            {isLiveEventOn && (
              <Link
                href="/results"
                onClick={() => setIsOpen(false)}
                className="w-full relative group/live inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full text-sm font-black uppercase tracking-wider bg-neutral-900/90 text-white border border-triton-red/60 shadow-[0_0_20px_rgba(235,0,40,0.35)] hover:bg-triton-red hover:text-white hover:border-triton-red transition-all duration-300 text-center"
              >
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-triton-red opacity-80"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-triton-red shadow-[0_0_8px_#eb0028] group-hover/live:bg-white"></span>
                </span>
                <Radio className="w-4 h-4 text-triton-red group-hover/live:text-white animate-pulse shrink-0" />
                <span>{t.liveResults}</span>
              </Link>
            )}
            <NavButton
              isRed
              text="Find a Race"
              href="/events"
              icon={<Compass className="w-4 h-4 shrink-0" />}
              className="w-full text-center"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
