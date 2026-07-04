"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { schoolInfo } from "../lib/SchoolData";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/academics", label: "Academics" },
    { href: "/admissions", label: "Admissions" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">

        <div className="max-w-7xl mx-auto px-6">

          <div className="flex items-center justify-between h-24">

            {/* Logo Section */}

            <Link
              href="/"
              className="flex items-center gap-4 flex-shrink-0"
            >

              <Image
                src="/logo.png"
                alt="Sunshine Model School"
                width={52}
                height={52}
                priority
                className="rounded-full object-contain"
              />

              <div>

                <h1 className="text-2xl font-bold text-[#800020] leading-tight">
                  {schoolInfo.name}
                </h1>

                <div className="flex items-center gap-2 mt-1">

                  <p className="text-sm text-gray-500">
                    {schoolInfo.motto}
                  </p>

                  <span className="bg-yellow-400 text-black text-[11px] px-2 py-1 rounded-full font-bold">
                    🏆 25 Years
                  </span>

                </div>

              </div>

            </Link>
                        {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">

              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-medium transition-colors duration-300 ${
                    pathname === link.href
                      ? "text-[#800020] border-b-2 border-[#800020] pb-1"
                      : "text-gray-700 hover:text-[#800020]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <Link
                href="/admissions"
                className="bg-[#800020] hover:bg-[#650019] text-white px-6 py-3 rounded-xl font-semibold transition duration-300 shadow-md"
              >
                Admissions Open
              </Link>

            </div>

            {/* Mobile Menu Button */}

            <button
              className="lg:hidden text-3xl text-[#800020]"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? "✕" : "☰"}
            </button>

          </div>
                  {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">

            <div className="flex flex-col py-6 px-6 gap-5">

              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg transition-colors duration-300 ${
                    pathname === link.href
                      ? "text-[#800020] font-semibold"
                      : "text-gray-700 hover:text-[#800020]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <Link
                href="/admissions"
                onClick={() => setIsOpen(false)}
                className="bg-[#800020] hover:bg-[#650019] text-white py-3 rounded-xl text-center font-semibold transition duration-300"
              >
                Admissions Open
              </Link>

            </div>

          </div>
        )}
              </div>

    </nav>
    </>
  );
}