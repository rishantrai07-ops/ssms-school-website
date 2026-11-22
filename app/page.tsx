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
