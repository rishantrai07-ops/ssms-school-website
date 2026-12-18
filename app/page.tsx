import Image from "next/image";
import Link from "next/link";
import Hero from "../components/Hero";
import EditorialIntro from "../components/EditorialIntro";
import AcademicShowcase from "../components/AcademicShowcase";
import StudentLifeEditorial from "../components/StudentLifeEditorial";
import PrincipalMessage from "../components/PrincipalMessage";
import NoticeBulletin from "../components/NoticeBulletin";
import SilverJubileeFeature from "../components/SilverJubileeFeature";
import AdmissionsCTA from "../components/AdmissionsCTA";

export default function Home() {
  return (
    <>
      {/* Silver Jubilee Commemorative Banner */}
      <section className="w-full bg-gradient-to-r from-[#4a0a1a] via-[#741C32] to-[#7a1426] py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/silver-jubilee"
            className="group block w-full"
            aria-label="Explore Sunshine Model School Silver Jubilee Celebrations (2000–2026)"
          >
            <Image
              src="/images/silver_jubilee_banner.jpeg"
              alt="Sunshine Model School Silver Jubilee Celebration Banner (2000–2026)"
              width={3200}
              height={2000}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="mx-auto w-auto max-w-full max-h-[75vh] object-contain rounded-md shadow-lg transition-transform duration-300 group-hover:scale-[1.01]"
              priority
            />
          </Link>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center px-6 py-2.5 text-xs uppercase tracking-[0.1em] font-semibold bg-white text-[#741C32] hover:bg-[#F5F3F0] transition-colors shadow-sm rounded-sm"
            >
              Apply Online
            </Link>
            <Link
              href="/silver-jubilee"
              className="inline-flex items-center justify-center px-6 py-2.5 text-xs uppercase tracking-[0.1em] font-semibold bg-[#234A78] text-white hover:bg-[#193659] border border-white/20 transition-colors shadow-sm rounded-sm"
            >
              View Silver Jubilee Events
            </Link>
          </div>
        </div>
      </section>

      {/* 1. Strong Photographic Hero & Elegant School Identity */}
      <Hero />

      {/* 2. Editorial Introduction & Institutional Ethos */}
      <EditorialIntro />

      {/* 3. Academic Structure & Curriculum */}
      <AcademicShowcase />

      {/* 4. Real Student-Life Photography & Co-Curriculars */}
      <StudentLifeEditorial />

      {/* 5. Principal's Message & Head of School Statement */}
      <PrincipalMessage />

      {/* 6. Notices, Events & Institutional Circulars (Live from Supabase) */}
      <NoticeBulletin />

      {/* 7. Commemorative Silver Jubilee Feature (2000–2026) */}
      <SilverJubileeFeature />

      {/* 8. Admissions Information & Blank PDF Form Download */}
      <AdmissionsCTA />
    </>
  );
}
