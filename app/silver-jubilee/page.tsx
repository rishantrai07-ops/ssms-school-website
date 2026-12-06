import PageHeader from "../../components/PageHeader";
import Link from "next/link";
import Image from "next/image";

const timelineEvents = [
  {
    year: "2000",
    title: "The Founding Year",
    desc: "The establishment of Sunshine Model School at Hatipotha Bazaar, opening doors to early learners with an enduring commitment to character and literacy.",
    highlight: true,
  },
  {
    year: "2008",
    title: "Institutional Charter",
    desc: "Formal registration of the Sunshine Educational Society — solidifying the school's governance structure, public charter, and community partnership.",
    highlight: false,
  },
  {
    year: "2012",
    title: "Governance & Academic Expansion",
    desc: "Constitution of the School Managing Committee, initiating expanded science laboratory facilities and secondary class progression.",
    highlight: false,
  },
  {
    year: "2026",
    title: "The Silver Jubilee",
    desc: "A celebration of a quarter-century of educational service — honouring generations of students, dedicated teachers, supportive families, and the wider North Bengal community.",
    highlight: true,
  },
];

const features = [
  {
    title: "Archival Photo Timeline",
    desc: "A visual chronicle tracing twenty-five years of campus development, classroom moments, sports meets, and annual day festivities.",
    id: "photo-timeline",
  },
  {
    title: "Alumni Voices & Reflections",
    desc: "Reflections from Sunshine graduates now serving as professionals, academics, public servants, and entrepreneurs across India.",
    id: "alumni",
  },
  {
    title: "Digital Souvenir Publication",
    desc: "A commemorative institutional monograph containing historical essays, founder reflections, and creative submissions from students and faculty.",
    id: "souvenir",
  },
  {
    title: "Commemorative Videos",
    desc: "Recorded memories, interviews with pioneering teachers, and archival footage from school celebrations across the decades.",
    id: "videos",
  },
  {
    title: "Congratulatory Messages",
    desc: "Formal greetings and blessings received from educational dignitaries, community leaders, and well-wishers on our 25th anniversary.",
    id: "messages",
  },
  {
    title: "Permanent Archival Gallery",
    desc: "Curated collection of historical documents, photographs, badges, and memorabilia preserved by the school administration.",
    id: "gallery",
  },
];

export default function SilverJubileePage() {
  return (
    <>
      <PageHeader
        title="Our Silver Jubilee: 2000–2026"
        description="Twenty-Five Years of Sunshine — Honouring our past. Celebrating our present. Inspiring our future."
        category="Commemorative Milestone"
      />

      <main className="max-w-7xl mx-auto px-6 py-24 space-y-24">
        {/* Commemorative Hero Banner */}
        <section>
          <div className="bg-[#741C32] border border-[#581324] p-10 lg:p-16 text-white text-center relative overflow-hidden shadow-sm">
            <div className="relative max-w-3xl mx-auto z-10">
              <div className="w-20 h-20 mx-auto mb-6 p-1 rounded-full border border-[#2E5E96]/60 bg-white">
                <Image
                  src="/logo.png"
                  alt="Sunshine Model School Crest"
                  width={80}
                  height={80}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="inline-flex items-center gap-2 border border-[#2E5E96]/50 px-4 py-1.5 mb-6 text-xs uppercase tracking-[0.24em] font-medium text-[#2E5E96]">
                <span>🥈 25 Years of Educational Service (2000–2026)</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
                A Quarter-Century of Learning for Enlightenment.
              </h2>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed font-light mb-8">
                In 2000, Sunshine Model School was established with a singular mission: to bring rigorous, grounded, and compassionate education to children in Hatipotha Bazaar. Twenty-five years later, we celebrate our founders, our pioneering educators, our proud alumni, and every family who has placed their trust in our hands.
              </p>

              <div className="flex flex-wrap justify-center gap-8 text-center pt-8 border-t border-white/20">
                <div>
                  <span className="font-serif text-3xl font-bold text-[#2E5E96] block">2000</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/70">Founding Year</span>
                </div>
                <div className="hidden sm:block text-white/30 text-2xl">•</div>
                <div>
                  <span className="font-serif text-3xl font-bold text-[#2E5E96] block">25</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/70">Years of Service</span>
                </div>
                <div className="hidden sm:block text-white/30 text-2xl">•</div>
                <div>
                  <span className="font-serif text-3xl font-bold text-[#2E5E96] block">400+</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/70">Enrolled Students</span>
                </div>
                <div className="hidden sm:block text-white/30 text-2xl">•</div>
                <div>
                  <span className="font-serif text-3xl font-bold text-[#2E5E96] block">2026</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/70">Silver Jubilee</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 25-Year Milestone Timeline */}
        <section>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-[#193659]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                Chronicle of Service
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#741C32]">
              Milestones Across 25 Years
            </h2>
            <p className="text-xs sm:text-sm text-[#54626A] mt-2">
              The seminal institutional markers that have defined Sunshine Model School from 2000 to 2026.
            </p>
          </div>

          <div className="space-y-6">
            {timelineEvents.map((event) => (
              <div
                key={event.year}
                className={`p-6 lg:p-8 border transition-colors ${
                  event.highlight
                    ? "bg-[#F5F3F0] border-[#741C32]/40 shadow-sm"
                    : "bg-white border-[#E2DDD5]"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-[#741C32]">
                      {event.year}
                    </span>
                    <span className="text-[#E2DDD5]">•</span>
                    <h3 className="font-serif text-xl font-bold text-[#741C32]">
                      {event.title}
                    </h3>
                  </div>
                  {event.highlight && (
                    <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#193659]">
                      Institutional Milestone
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#54626A] leading-relaxed max-w-3xl">
                  {event.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Commemorative Sections */}
        <section>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-[#193659]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                Commemorative Initiatives
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#741C32]">
              Silver Jubilee Retrospective
            </h2>
            <p className="text-xs sm:text-sm text-[#54626A] mt-2">
              Publications, memories, and records celebrating our quarter-century journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.id}
                id={feature.id}
                className="bg-white border border-[#E2DDD5] p-7 flex flex-col justify-between hover:border-[#741C32]/40 transition-colors"
              >
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#741C32] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-[#54626A] leading-relaxed mb-6">
                    {feature.desc}
                  </p>
                </div>

                <div className="border border-dashed border-[#E2DDD5] p-3 text-center text-[11px] text-[#193659] font-medium bg-[#F5F3F0]">
                  🌟 Commemorative content unveiling as our Silver Jubilee unfolds
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Founding Memories Invitation Plate */}
        <section className="bg-[#F5F3F0] border border-[#E2DDD5] p-10 lg:p-14 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-[#741C32] mb-3">
              Contribute to the School Archive
            </h2>
            <p className="text-xs sm:text-sm text-[#54626A] leading-relaxed mb-8">
              We are actively gathering photographs, written recollections, and anecdotes from alumni, former teachers, and founding patrons who were part of our 2000–2026 journey.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-white bg-[#741C32] hover:bg-[#581324] transition-colors"
            >
              Share Your Memories with the School
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
