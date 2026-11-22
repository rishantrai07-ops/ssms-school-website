import Image from "next/image";
import Link from "next/link";
import { schoolInfo } from "../lib/SchoolData";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaLocationDot, FaPhone, FaEnvelope } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#164624] text-white border-t border-[#0f3319]">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: School Identity & Ethos (4 cols) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-[#D4B763]/60 p-0.5 bg-white shadow-sm flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt="Sunshine Model School Crest"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold tracking-tight text-white">
                  SUNSHINE MODEL SCHOOL
                </h2>
                <p className="text-xs text-[#D4B763] font-serif italic">
                  Learning for Enlightenment
                </p>
              </div>
            </div>

            <p className="mt-5 text-xs text-white/75 leading-relaxed font-light">
              Founded in 2000 under the Sunshine Educational Society. Dedicated to nurturing scholarship, discipline, integrity, and lifelong learning across North Bengal.
            </p>

            <div className="mt-6 pt-6 border-t border-white/10">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4B763] block font-semibold mb-3">
                Connect With the School
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={schoolInfo.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 flex items-center justify-center border border-white/20 text-white/80 hover:text-white hover:border-[#D4B763] hover:bg-white/10 transition-colors"
                >
                  <FaInstagram />
                </a>
                <a
                  href={schoolInfo.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 flex items-center justify-center border border-white/20 text-white/80 hover:text-white hover:border-[#D4B763] hover:bg-white/10 transition-colors"
                >
                  <FaFacebookF />
                </a>
                {schoolInfo.socialLinks.whatsapp && (
                  <a
                    href={schoolInfo.socialLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="w-9 h-9 flex items-center justify-center border border-white/20 text-white/80 hover:text-white hover:border-[#D4B763] hover:bg-white/10 transition-colors"
                  >
                    <FaWhatsapp />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Column 2: Academics & Student Life (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-bold text-[#D4B763] mb-5 tracking-wide">
              Academics & Life
            </h3>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li>
                <Link href="/academics" className="hover:text-[#D4B763] transition-colors">
                  Academic Curriculum
                </Link>
              </li>
              <li>
                <Link href="/academics#programs" className="hover:text-[#D4B763] transition-colors">
                  Primary & Secondary Programs
                </Link>
              </li>
              <li>
                <Link href="/student-life" className="hover:text-[#D4B763] transition-colors">
                  Student Life & Co-Curriculars
                </Link>
              </li>
              <li>
                <Link href="/student-life#eco" className="hover:text-[#D4B763] transition-colors">
                  Eco Club & Mission LiFE
                </Link>
              </li>
              <li>
                <Link href="/silver-jubilee" className="hover:text-[#D4B763] transition-colors">
                  Silver Jubilee (2000–2026)
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#D4B763] transition-colors">
                  Campus Photography Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Institution & Admissions (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-bold text-[#D4B763] mb-5 tracking-wide">
              Institution
            </h3>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li>
                <Link href="/about" className="hover:text-[#D4B763] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/vision" className="hover:text-[#D4B763] transition-colors">
                  Vision & Mission
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="hover:text-[#D4B763] transition-colors">
                  Faculty & Leadership
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-[#D4B763] transition-colors">
                  Admissions 2026–27
                </Link>
              </li>
              <li>
                <Link href="/notices" className="hover:text-[#D4B763] transition-colors">
                  Public Notices
                </Link>
              </li>
              <li>
                <a
                  href="/Sunshine_Model_School_Admission_Form.pdf"
                  download="Sunshine_Model_School_Admission_Form.pdf"
                  className="text-[#D4B763] hover:underline"
                >
                  Download Blank PDF
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Directory & Office (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-bold text-[#D4B763] mb-5 tracking-wide">
              Campus Directory
            </h3>
            <div className="space-y-3 text-xs text-white/75">
              <div className="flex items-start gap-2.5">
                <FaLocationDot className="text-[#D4B763] flex-shrink-0 mt-0.5" />
                <a
                  href={schoolInfo.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4B763] transition-colors leading-relaxed"
                >
                  Hatipotha Bazaar, Alipurduar, West Bengal — 736201
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <FaPhone className="text-[#D4B763] flex-shrink-0" />
                <a href={`tel:${schoolInfo.phone}`} className="hover:text-[#D4B763] transition-colors">
                  {schoolInfo.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <FaEnvelope className="text-[#D4B763] flex-shrink-0" />
                <a href={`mailto:${schoolInfo.email}`} className="hover:text-[#D4B763] transition-colors">
                  {schoolInfo.email}
                </a>
              </div>

              <div className="pt-3 border-t border-white/10 text-[11px] text-white/60">
                <p><strong>Office Hours:</strong></p>
                <p>Monday – Saturday: 9:00 AM – 3:30 PM</p>
                <p>Closed on Sundays & National Holidays</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Footer */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <div>
            © {new Date().getFullYear()} Sunshine Model School. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Established 2000</span>
            <span>•</span>
            <span>Run by Sunshine Educational Society</span>
            <span>•</span>
            <Link href="/login" className="text-white/40 hover:text-white/70">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
