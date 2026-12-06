import Image from "next/image";
import Link from "next/link";

const stages = [
  {
    grade: "Pre-Primary & Foundational",
    classes: "Pre-Nursery, Nursery, L.K.G & U.K.G",
    focus: "Phonics, early numeracy, sensory learning, creative expression, and social-emotional development in a nurturing, joyful environment.",
  },
  {
    grade: "Primary School",
    classes: "Classes I through V",
    focus: "Linguistic fluency (English, Bengali, Hindi), conceptual mathematics, environmental studies, computer literacy, and scientific observation.",
  },
  {
    grade: "Middle & Secondary School",
    classes: "Classes VI through VIII",
    focus: "Rigorous academic disciplines, laboratory experimentation, critical problem-solving, structured writing, and preparatory board orientation.",
  },
];

export default function AcademicShowcase() {
  return (
    <section className="py-24 bg-white border-b border-[#E2DDD5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Photographic Plate - Left Column */}
          <div className="lg:col-span-5">
            <div className="relative border border-[#E2DDD5] p-3 bg-[#F5F3F0] shadow-sm">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/images/campus2.png"
                  alt="Classroom instruction at Sunshine Model School"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="pt-3 pb-1 text-center">
                <p className="font-serif italic text-xs text-[#54626A]">
                  Academic instruction and dedicated faculty guidance at Sunshine Model School.
                </p>
              </div>
            </div>
          </div>

          {/* Academic Information - Right Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px bg-[#193659]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                Academics & Curriculum
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#741C32] leading-tight mb-6">
              A Curriculum Designed for Deep Comprehension.
            </h2>

            <p className="text-base text-[#54626A] leading-relaxed mb-10">
              Sunshine Model School structures its academic continuum around developmental stages, ensuring that students transition seamlessly from foundational play-based exploration to rigorous analytical scholarship.
            </p>

            {/* Structured Stage Register */}
            <div className="space-y-6">
              {stages.map((stage, idx) => (
                <div
                  key={stage.grade}
                  className="border-t border-[#E2DDD5] pt-5 pb-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                    <h3 className="font-serif text-xl font-bold text-[#741C32]">
                      {stage.grade}
                    </h3>
                    <span className="text-xs uppercase tracking-wider text-[#193659] font-medium font-sans">
                      {stage.classes}
                    </span>
                  </div>
                  <p className="text-sm text-[#54626A] leading-relaxed">
                    {stage.focus}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-[#E2DDD5] mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/academics"
                className="inline-flex items-center justify-center px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-white bg-[#741C32] hover:bg-[#581324] transition-colors"
              >
                View Academic Prospectus
              </Link>
              <Link
                href="/faculty"
                className="text-xs uppercase tracking-[0.16em] font-semibold text-[#741C32] hover:text-[#581324] underline underline-offset-4"
              >
                Meet Our Faculty →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
