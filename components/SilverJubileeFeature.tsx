import Link from "next/link";
import Image from "next/image";

export default function SilverJubileeFeature() {
  return (
    <section className="py-24 bg-[#741C32] text-white relative overflow-hidden border-b border-[#581324]">
      {/* Delicate Architectural Background Grid Lines */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(#2E5E96_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#2E5E96]" />
              <span className="text-xs uppercase tracking-[0.24em] font-medium text-[#2E5E96]">
                1999–2000 Founding • 2026 Milestone
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-6">
              Commemorating 25 Years of Educational Journey.
            </h2>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl font-light mb-8">
              In 2026, Sunshine Model School marks a proud milestone: twenty-five years of dedicated service to education in North Bengal. We celebrate our founders, our pioneering faculty, our accomplished alumni, and the generations of students who have carried the values of Sunshine into the world.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/silver-jubilee"
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#741C32] bg-[#2E5E96] hover:bg-white transition-colors"
              >
                Visit the Silver Jubilee Archive
              </Link>
              <Link
                href="/contact"
                className="text-xs uppercase tracking-[0.16em] font-medium text-white/80 hover:text-white underline underline-offset-4"
              >
                Share an Alumni Memory →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="border border-[#2E5E96]/40 p-8 text-center bg-[#581324]/70 backdrop-blur-sm max-w-xs w-full">
              <div className="relative w-24 h-24 mx-auto mb-4 p-1 rounded-full border border-[#2E5E96]/60 bg-white">
                <Image
                  src="/logo.jpeg"
                  alt="Sunshine Model School Crest"
                  width={96}
                  height={96}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-serif text-3xl font-bold text-[#2E5E96] block">
                25 YEARS
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/70 block mt-1">
                2000 — 2026
              </span>
              <div className="w-12 h-px bg-[#2E5E96]/40 mx-auto my-4" />
              <p className="font-serif italic text-xs text-white/80 leading-relaxed">
                “Learning for Enlightenment”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
