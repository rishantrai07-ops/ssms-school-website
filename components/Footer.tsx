import Image from "next/image";
import Link from "next/link";

import { schoolInfo } from "../lib/SchoolData";

import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaLocationDot,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#800020] text-white">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* School Information */}

          <div>

            <div className="flex items-center gap-3">

              <Image
                src="/logo.png"
                alt="Sunshine Model School Logo"
                width={58}
                height={58}
                className="rounded-full bg-white p-1 object-contain"
              />

              <div>

                <h2 className="text-xl font-bold leading-tight">
                  {schoolInfo.name}
                </h2>

                <p className="mt-1 text-sm text-white/70">
                  Established in {schoolInfo.established}
                </p>

              </div>

            </div>

            <p className="mt-5 italic text-white/80">
              {schoolInfo.motto}
            </p>

            <p className="mt-4 text-sm leading-7 text-white/80">
              Empowering students through academic excellence,
              character development, innovation, and holistic
              learning.
            </p>

            {/* Social Media */}

            <div className="mt-6">

              <h3 className="mb-3 font-semibold">
                Connect With Us
              </h3>

              <div className="flex items-center gap-3">

                <a
                  href={schoolInfo.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sunshine Model School on Instagram"
                  title="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#800020]"
                >
                  <FaInstagram />
                </a>

                <a
                  href={schoolInfo.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sunshine Model School on Facebook"
                  title="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#800020]"
                >
                  <FaFacebookF />
                </a>

                {schoolInfo.socialLinks.whatsapp && (

                  <a
                    href={schoolInfo.socialLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contact Sunshine Model School on WhatsApp"
                    title="WhatsApp"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#800020]"
                  >
                    <FaWhatsapp />
                  </a>

                )}

              </div>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold">
              Quick Links
            </h3>

            <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 lg:grid-cols-1">

              <Link
                href="/"
                className="text-white/80 transition hover:text-yellow-300"
              >
                Home
              </Link>

              <Link
                href="/about"
                className="text-white/80 transition hover:text-yellow-300"
              >
                About Us
              </Link>

              <Link
                href="/academics"
                className="text-white/80 transition hover:text-yellow-300"
              >
                Academics
              </Link>

              <Link
                href="/admissions"
                className="text-white/80 transition hover:text-yellow-300"
              >
                Admissions
              </Link>

              <Link
                href="/faculty"
                className="text-white/80 transition hover:text-yellow-300"
              >
                Faculty
              </Link>

              <Link
                href="/faq"
                className="text-white/80 transition hover:text-yellow-300"
              >
                FAQ
              </Link>

              <Link
                href="/gallery"
                className="text-white/80 transition hover:text-yellow-300"
              >
                Gallery
              </Link>

              <Link
                href="/contact"
                className="text-white/80 transition hover:text-yellow-300"
              >
                Contact
              </Link>

            </div>

          </div>

          {/* Contact Information */}

          <div>

            <h3 className="text-xl font-semibold">
              Contact Information
            </h3>

            <div className="mt-5 space-y-5">

              <a
                href={schoolInfo.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/80 transition hover:text-yellow-300"
              >

                <FaLocationDot className="mt-1 shrink-0" />

                <span className="leading-7">
                  {schoolInfo.address}
                </span>

              </a>

              <a
                href={`tel:${schoolInfo.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-white/80 transition hover:text-yellow-300"
              >

                <FaPhone className="shrink-0" />

                <span>
                  {schoolInfo.phone}
                </span>

              </a>

              <a
                href={`mailto:${schoolInfo.email}`}
                className="flex items-center gap-3 break-all text-white/80 transition hover:text-yellow-300"
              >

                <FaEnvelope className="shrink-0" />

                <span>
                  {schoolInfo.email}
                </span>

              </a>

            </div>

          </div>

          {/* School Hours */}

          <div>

            <h3 className="text-xl font-semibold">
              School Hours
            </h3>

            <div className="mt-5 space-y-5 text-white/80">

              <div>

                <p className="font-semibold text-white">
                  Monday – Friday
                </p>

                <p className="mt-1">
                  8:00 AM – 4:00 PM
                </p>

              </div>

              <div>

                <p className="font-semibold text-white">
                  Saturday
                </p>

                <p className="mt-1">
                  8:00 AM – 12:00 PM
                </p>

              </div>

              <div>

                <p className="font-semibold text-white">
                  Sunday
                </p>

                <p className="mt-1">
                  Closed
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Bar */}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-7 text-center text-sm text-white/70 md:flex-row">

          <p>
            © {new Date().getFullYear()} {schoolInfo.name}. All Rights Reserved.
          </p>

          <p>
            Designed & Developed for Sunshine Model School
          </p>

        </div>

      </div>

    </footer>
  );
}