"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { schoolInfo } from "../lib/SchoolData";

interface NavItem {
  href?: string;
  label: string;
  children?: { href: string; label: string; desc?: string }[];
}

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  {
    label: "About Us",
    children: [
      { href: "/about", label: "Our Story & Heritage", desc: "Founding journey, ethos, and milestones" },
      { href: "/vision", label: "Vision & Philosophy", desc: "Core values, student creed, and principles" },
      { href: "/faculty", label: "Faculty & Leadership", desc: "School administration and educators" },
    ],
  },
  { href: "/academics", label: "Academics" },
  { href: "/student-life", label: "Student Life" },
  { href: "/admissions", label: "Admissions" },
  { href: "/silver-jubilee", label: "Silver Jubilee" },
  { href: "/gallery", label: "Campus Gallery" },
  { href: "/notices", label: "Notices" },
  { href: "/contact", label: "Contact" },
];

function DropdownMenu({
  item,
  pathname,
  onClose,
}: {
  item: NavItem;
  pathname: string;
  onClose?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isChildActive = item.children?.some((c) => pathname === c.href);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1 py-2 text-xs uppercase tracking-[0.06em] font-medium whitespace-nowrap transition-colors ${
          isChildActive
            ? "text-[#741C32] font-semibold border-b-2 border-[#741C32]"
            : "text-[#263238] hover:text-[#741C32]"
        }`}
        aria-expanded={open}
      >
        <span>{item.label}</span>
        <svg
          className={`w-3 h-3 text-[#193659] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-[#F5F3F0] border border-[#E2DDD5] shadow-lg py-2 z-50 animate-fadeIn">
          {item.children?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              onClick={() => { setOpen(false); onClose?.(); }}
              className={`block px-5 py-3 transition-colors ${
                pathname === child.href
                  ? "bg-[#EFECE4] text-[#741C32]"
                  : "hover:bg-white text-[#263238] hover:text-[#741C32]"
              }`}
            >
              <div className="text-sm font-serif font-medium">{child.label}</div>
              {child.desc && (
                <div className="text-xs text-[#54626A] mt-0.5 font-sans leading-snug">{child.desc}</div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E2DDD5] shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Top Institutional Masthead Bar */}
      <div className="bg-[#741C32] text-white/95 border-b border-[#581324]">
        <div className="max-w-7xl mx-auto px-6 h-11 flex items-center justify-between whitespace-nowrap text-[11px] gap-4">
          <div className="flex items-center gap-3 sm:gap-4 tracking-wide">
            <span className="font-serif italic text-white font-semibold">Estd. 2000</span>
            <span className="hidden md:inline text-white/40">•</span>
            <span className="hidden md:inline uppercase tracking-[0.1em]">25 Years of Educational Service (2000–2026)</span>
            <span className="hidden xl:inline text-white/40">•</span>
            <span className="hidden xl:inline text-white/85">Hatipotha Bazaar, Alipurduar, West Bengal</span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 tracking-wide uppercase">
            <a href="tel:+919635650048" className="hidden sm:inline hover:text-white/80 transition-colors">
              Tel: +91 96356 50048
            </a>
            <span className="hidden sm:inline text-white/40">|</span>
            <Link href="/notices" className="hidden md:inline hover:text-white/80 transition-colors">
              Notice Board
            </Link>
            <span className="hidden md:inline text-white/40">|</span>
            <Link href="/admissions" className="text-white font-semibold hover:underline">
              Admissions 2026–27 Open
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* School Emblem & Name */}
          <Link href="/" className="flex items-center gap-3 group shrink-0 mr-6">
            <div className="relative aspect-square w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden shrink-0 flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="Sunshine Model School Emblem"
                width={56}
                height={56}
                priority
                className="w-full h-full rounded-full object-contain"
              />
            </div>
            <div className="whitespace-nowrap">
              <div className="font-serif text-base sm:text-lg md:text-xl font-bold tracking-tight text-[#741C32] group-hover:text-[#581324] transition-colors">
                SUNSHINE MODEL SCHOOL
              </div>
              <div className="flex items-center gap-2 text-[11px] text-[#54626A]">
                <span className="italic font-serif">Learning for Enlightenment</span>
                <span className="text-[#234A78]">•</span>
                <span className="uppercase tracking-[0.12em] text-[10px] font-semibold text-[#193659]">
                  Silver Jubilee
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-4" aria-label="Main Navigation">
            {navItems.map((item) =>
              item.children ? (
                <DropdownMenu key={item.label} item={item} pathname={pathname} />
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={`py-2 text-xs uppercase tracking-[0.06em] font-medium whitespace-nowrap transition-colors ${
                    pathname === item.href
                      ? "text-[#741C32] font-semibold border-b-2 border-[#741C32]"
                      : "text-[#263238] hover:text-[#741C32]"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}

            <Link
              href="/admissions"
              className="ml-2 shrink-0 whitespace-nowrap inline-flex items-center justify-center px-4 py-2 text-xs uppercase tracking-[0.08em] font-semibold text-white bg-[#741C32] hover:bg-[#581324] border border-[#741C32] transition-all duration-200 shadow-sm"
            >
              Apply Online
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden p-2 text-[#741C32] hover:text-[#581324] focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="xl:hidden bg-[#F5F3F0] border-t border-[#E2DDD5] shadow-xl max-h-[85vh] overflow-y-auto">
          <div className="py-4 px-6 space-y-1">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label} className="border-b border-[#E2DDD5]/60 py-2">
                  <button
                    onClick={() =>
                      setMobileExpanded(
                        mobileExpanded === item.label ? null : item.label
                      )
                    }
                    className="w-full flex justify-between items-center py-2 text-sm uppercase tracking-[0.12em] font-serif font-bold text-[#741C32]"
                  >
                    <span>{item.label}</span>
                    <svg
                      className={`w-4 h-4 text-[#193659] transition-transform ${mobileExpanded === item.label ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {mobileExpanded === item.label && (
                    <div className="pl-4 space-y-2 py-2 bg-white/60 border-l-2 border-[#741C32]">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setIsOpen(false)}
                          className={`block py-1.5 text-sm ${
                            pathname === child.href
                              ? "text-[#741C32] font-semibold"
                              : "text-[#54626A] hover:text-[#741C32]"
                          }`}
                        >
                          <div className="font-serif">{child.label}</div>
                          {child.desc && <div className="text-xs text-[#54626A]/80">{child.desc}</div>}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  onClick={() => setIsOpen(false)}
                  className={`block py-3 text-xs uppercase tracking-[0.14em] font-medium border-b border-[#E2DDD5]/60 ${
                    pathname === item.href
                      ? "text-[#741C32] font-bold"
                      : "text-[#263238] hover:text-[#741C32]"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}

            <div className="pt-4 pb-2 space-y-3">
              <Link
                href="/admissions"
                onClick={() => setIsOpen(false)}
                className="block text-center py-3 text-xs uppercase tracking-[0.14em] font-semibold text-white bg-[#741C32] hover:bg-[#581324]"
              >
                Apply Online 2026–27
              </Link>
              <a
                href="/Sunshine_Model_School_Admission_Form.pdf"
                download="Sunshine_Model_School_Admission_Form.pdf"
                className="block text-center py-3 text-xs uppercase tracking-[0.14em] font-semibold text-[#741C32] border border-[#741C32] bg-white"
              >
                Download Blank Form (PDF)
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
