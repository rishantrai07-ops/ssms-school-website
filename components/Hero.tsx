import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[#581324]">
      {/* ─── Split Editorial Hero ───────────────────────────────────────── */}
      <div className="max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-2 min-h-[80vh] lg:min-h-[88vh]">

          {/* LEFT COLUMN — Full-bleed Photographic Plate */}
          <div className="relative min-h-[50vh] lg:min-h-full overflow-hidden">
            <Image
              src="/images/campus1.png"
              alt="Sunshine Model School — Campus and Grounds, Hatipotha Bazaar, Alipurduar"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            {/* Atmospheric edge scrim toward the text column */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#581324]/60 hidden lg:block" />
            {/* Bottom scrim on mobile */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#581324]/80 via-transparent to-transparent lg:hidden" />

            {/* Caption Badge — lower-left */}
            <div className="absolute bottom-6 left-6 z-10 hidden lg:flex items-center gap-2 bg-[#741C32]/90 backdrop-blur-sm border border-[#2E5E96]/30 px-4 py-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#2E5E96] font-medium">
                📍 Hatipotha Bazaar, Alipurduar, West Bengal
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN — Institutional Identity & Content */}
          <div className="flex flex-col justify-center px-8 py-16 lg:px-14 lg:py-20 bg-[#581324]">
            {/* Overline */}
            <div className="inline-flex items-center gap-3 mb-7">
              <span className="w-8 h-px bg-[#2E5E96]" />
              <span className="text-[11px] uppercase tracking-[0.26em] font-medium text-[#2E5E96]">
                Estd. 2000 · Silver Jubilee 2000–2026
              </span>
            </div>

            {/* School Name in Serif */}
            <p className="text-xs uppercase tracking-[0.3em] text-white/50 font-medium mb-3">
              SUNSHINE MODEL SCHOOL
            </p>

            {/* Authoritative Serif Heading */}
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6">
              An Education Rooted in Purpose, Intellect &amp; Character.
            </h1>

            {/* Editorial Subtitle */}
            <p className="text-sm sm:text-base text-white/80 leading-relaxed font-light mb-10 max-w-lg">
              For a quarter-century, Sunshine Model School has provided rigorous academics, disciplined character formation, and a joyful environment for learners across North Bengal.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link
                href="/admissions"
                className="inline-flex items-center justify-center px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-white bg-[#741C32] hover:bg-[#1d6033] border border-[#2E5E96]/50 transition-all"
              >
                Admissions 2026–27
              </Link>
              <a
                href="/Sunshine_Model_School_Admission_Form.pdf"
                download="Sunshine_Model_School_Admission_Form.pdf"
                className="inline-flex items-center justify-center px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium text-white/90 hover:text-white border border-white/30 hover:border-white hover:bg-white/10 transition-all"
              >
                Download Form (PDF)
              </a>
              <Link
                href="/about"
                className="text-xs uppercase tracking-[0.14em] font-medium text-[#2E5E96] hover:text-white underline underline-offset-4 transition-colors"
              >
                Our 25-Year Story →
              </Link>
            </div>

            {/* Institutional Metrics Bar */}
            <div className="border-t border-white/15 pt-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  2000
                </div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-white/50 mt-1">
                  Year Founded
                </div>
              </div>

              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#2E5E96] tracking-tight">
                  25 Yrs
                </div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-white/50 mt-1">
                  Silver Jubilee
                </div>
              </div>

              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  400+
                </div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-white/50 mt-1">
                  Enrolled Students
                </div>
              </div>

              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  15+
                </div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-white/50 mt-1">
                  Dedicated Teachers
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Rotating Campus Photo Strip (reliable, no Swiper) ─────────── */}
      <div className="border-t border-white/10 bg-[#0a2714]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center gap-5 overflow-x-auto scrollbar-hide">
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/40 flex-shrink-0">
            Campus Life
          </span>
          {[
            { src: "/images/campus2.png", label: "Learning" },
            { src: "/images/campus3.png", label: "Activities" },
            { src: "/images/campus4.png", label: "Athletics" },
            { src: "/images/campus5.png", label: "Assemblies" },
          ].map((img) => (
            <div
              key={img.src}
              className="relative flex-shrink-0 w-28 h-18 overflow-hidden border border-white/10"
              style={{ height: "72px" }}
            >
              <Image
                src={img.src}
                alt={`Sunshine Model School — ${img.label}`}
                fill
                sizes="112px"
                className="object-cover opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
              <span className="absolute bottom-1 left-1 text-[9px] text-white/70 uppercase tracking-wider">
                {img.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
