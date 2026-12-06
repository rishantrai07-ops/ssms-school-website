import Image from "next/image";
import Link from "next/link";
import PageHeader from "../../components/PageHeader";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Our Heritage & Founding Story"
        description="A quarter-century of purposeful education, character formation, and service in North Bengal."
        category="About Sunshine Model School"
      />

      <main className="max-w-7xl mx-auto px-6 py-24">
        {/* Editorial Story: Photographic Plate + Founding Narrative */}
        <section className="mb-24">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            {/* Real Campus Photo Plate */}
            <div className="lg:col-span-6">
              <div className="relative border border-[#E2DDD5] p-3 bg-[#F5F3F0] shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/campus1.png"
                    alt="Sunshine Model School Campus in Hatipotha Bazaar, Alipurduar"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="pt-3 text-center">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#193659] font-semibold block">
                    Campus Grounds • Hatipotha Bazaar, Alipurduar
                  </span>
                  <p className="font-serif italic text-xs text-[#54626A] mt-1">
                    The permanent home of Sunshine Model School, serving students from early childhood through secondary grades.
                  </p>
                </div>
              </div>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-6 h-px bg-[#193659]" />
                <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                  Founding History • Estd. 2000
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#741C32] leading-tight mb-6">
                Rooted in Community. Dedicated to Enlightenment.
              </h2>

              <div className="space-y-5 text-sm sm:text-base text-[#263238] leading-relaxed font-light">
                <p>
                  Sunshine Model School was established in the year 2000 under the auspices of the <strong>Sunshine Educational Society</strong>. Conceived by local educationists and community leaders, the school sought to address a critical need: delivering rigorous, modern, and value-grounded English-medium education to families in and around Hatipotha Bazaar, Alipurduar.
                </p>
                <p>
                  What began as a modest institution with an initial cohort of dedicated teachers and eager learners has grown into a cornerstone of academic excellence in the region. Over twenty-five years, hundreds of graduates have passed through our gates, going on to higher secondary distinctions, university degrees, and professional careers across India.
                </p>
                <p>
                  Yet our fundamental ethos has never wavered. We believe that true education does not simply prepare a child for examinations; it cultivates intellectual curiosity, ethical judgment, moral courage, and a deep reverence for the natural world.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2DDD5] flex items-center gap-6">
                <div>
                  <span className="font-serif text-2xl font-bold text-[#741C32] block">2000</span>
                  <span className="text-[11px] uppercase tracking-wider text-[#54626A]">Founded</span>
                </div>
                <span className="text-[#E2DDD5]">•</span>
                <div>
                  <span className="font-serif text-2xl font-bold text-[#741C32] block">400+</span>
                  <span className="text-[11px] uppercase tracking-wider text-[#54626A]">Learners</span>
                </div>
                <span className="text-[#E2DDD5]">•</span>
                <div>
                  <span className="font-serif text-2xl font-bold text-[#193659] block">Silver Jubilee</span>
                  <span className="text-[11px] uppercase tracking-wider text-[#54626A]">1999–2026</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Institutional Pillars: Vision & Mission */}
        <section className="mb-24">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#741C32] text-white p-10 lg:p-12 border border-[#581324] shadow-sm">
              <span className="text-xs uppercase tracking-[0.24em] font-medium text-[#2E5E96] block mb-4">
                Our Institutional Purpose
              </span>
              <h3 className="font-serif text-3xl font-bold text-white mb-4">
                Our Vision
              </h3>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed font-light">
                To nurture independent, intellectually confident, and morally grounded young citizens who contribute positively to society through knowledge, innovation, compassionate leadership, and lifelong learning.
              </p>
            </div>

            <div className="bg-[#F5F3F0] p-10 lg:p-12 border border-[#E2DDD5] shadow-sm">
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659] block mb-4">
                Our Educational Pledge
              </span>
              <h3 className="font-serif text-3xl font-bold text-[#741C32] mb-4">
                Our Mission
              </h3>
              <p className="text-sm sm:text-base text-[#263238] leading-relaxed font-light">
                To provide quality education in a structured, safe, and stimulating environment that emphasizes foundational literacy, scientific inquiry, moral discipline, and individual mentorship for every enrolled child.
              </p>
            </div>
          </div>
        </section>

        {/* Institutional Milestones Timeline */}
        <section className="mb-24 bg-[#F5F3F0] border border-[#E2DDD5] p-10 lg:p-16">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-[#193659]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                Chronicle of Service
              </span>
            </div>
            <h2 className="font-serif text-3xl font-bold text-[#741C32]">
              Milestones in Our 25-Year Journey
            </h2>
          </div>

          <div className="space-y-8 border-l-2 border-[#741C32] pl-6 ml-3">
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#741C32] border-2 border-white" />
              <span className="font-serif text-xl font-bold text-[#741C32] block">2000 — The Beginning</span>
              <p className="text-xs sm:text-sm text-[#54626A] mt-1 leading-relaxed">
                Establishment of Sunshine Model School in Hatipotha Bazaar, opening classrooms to foundational learners.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#741C32] border-2 border-white" />
              <span className="font-serif text-xl font-bold text-[#741C32] block">2008 — Society Registration</span>
              <p className="text-xs sm:text-sm text-[#54626A] mt-1 leading-relaxed">
                Formal registration of the Sunshine Educational Society, cementing our governance and public charter.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#741C32] border-2 border-white" />
              <span className="font-serif text-xl font-bold text-[#741C32] block">2012 — Managing Committee</span>
              <p className="text-xs sm:text-sm text-[#54626A] mt-1 leading-relaxed">
                Establishment of the School Managing Committee to steer long-term academic quality and infrastructure growth.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#193659] border-2 border-white" />
              <span className="font-serif text-xl font-bold text-[#193659] block">2026 — Silver Jubilee</span>
              <p className="text-xs sm:text-sm text-[#54626A] mt-1 leading-relaxed">
                Celebration of twenty-five years of educational excellence, community partnership, and alumni accomplishment.
              </p>
            </div>
          </div>
        </section>

        {/* Action Link to Leadership */}
        <div className="text-center pt-8 border-t border-[#E2DDD5]">
          <Link
            href="/faculty"
            className="inline-flex items-center justify-center px-8 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-white bg-[#741C32] hover:bg-[#581324] transition-colors"
          >
            Meet Our School Leadership & Faculty
          </Link>
        </div>
      </main>
    </>
  );
}
