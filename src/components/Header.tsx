"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { syne, plex } from "@/fonts";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navLinks = [
    { name: "Services", path: "/services" },
    { name: "Industries", path: "/industries" },
    { name: "Solutions", path: "/solutions" },
    { name: "Technology", path: "/technology" },
    { name: "Work", path: "/work" },
    { name: "Team", path: "/team" },
  ];

  const isActive = (path: string) => pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth >= 768) {
        setShowHeader(window.scrollY <= lastScrollY);
        setLastScrollY(window.scrollY);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <header
        className={`w-full bg-white border-b border-gray-200 fixed top-0 left-0 z-[999] transition-transform duration-300 ${
          showHeader ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <nav className="max-w-[1200px] mx-auto flex items-center justify-between px-8 py-4 md:py-4">
          <Link href="/" className="flex items-center gap-3 cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=48&q=80"
              alt="LKMX Logo"
              className="w-12 h-12 rounded-full object-cover"
            />
            <span
              className={`${plex.className} text-black text-2xl tracking-wide`}
            >
              LKMX
            </span>
          </Link>

          <ul
            className={`${syne.className} hidden lg:flex gap-8 text-md font-bold uppercase`}

          >
            {navLinks.map((link) => (
              <li key={link.path}
               >
                <Link
                  href={link.path}
                  className={`transition-colors duration-200 ${
                    isActive(link.path)
                      ? "text-[#E21C5A]"
                      : "text-black hover:text-[#E21C5A]"
                  }`}
                >
                  {link.name}
                </Link>
                <span
                  className={`absolute bottom-0 left-0  bg-[#E21C5A] transition-all duration-300 ${
                    isActive(link.path) ? "w-full" : "w-0 hover:w-full"
                  }`}
                />
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="lg:hidden text-black focus:outline-none"
            aria-label="Open menu"
          >
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
              <path
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile Sidebar */}
      {menuOpen && (
        <div className="fixed inset-0 z-[2000] flex">
          <div
            className="flex-1 bg-black/70"
            onClick={() => setMenuOpen(false)}
          ></div>

          <div className="h-screen w-[300px] sm:w-[320px] bg-white shadow-lg flex flex-col justify-between overflow-y-auto relative">
            <div className="flex items-center justify-between px-6 py-6 border-b border-gray-200 bg-white sticky top-0 z-10">
              <button
                onClick={() => setMenuOpen(false)}
                className="text-black focus:outline-none"
              >
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
                  <path
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 6l12 12M6 18L18 6"
                  />
                </svg>
              </button>
              <Link href="/" onClick={() => setMenuOpen(false)}>
                <img
                  src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=48&q=80"
                  alt="LKMX Logo"
                  className="w-12 h-12 rounded-full object-cover cursor-pointer"
                />
              </Link>
            </div>

            <ul
              className={`${syne.className} flex flex-col gap-7 px-8 pt-4 pb-6 font-bold text-[18px] uppercase`}
            >
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className={`block py-2 transition-colors duration-200 ${
                      isActive(link.path)
                        ? "text-[#E21C5A]"
                        : "text-black hover:text-[#E21C5A]"
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="relative h-[500px] bg-white">
              <img
                src="/menu-triangle.svg"
                alt="Pattern"
                    className="absolute bottom-0 right-0 max-w-none h-full object-contain"

              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
