import Image from "next/image";
import PageHeader from "@/components/PageHeader";

export default function FacultyPage() {
  return (
    <>
      <PageHeader
        title="Leadership & Faculty"
        description="The dedicated educators, mentors, and administrators guiding Sunshine Model School."
        category="Faculty & Administration"
      />

      <main className="max-w-7xl mx-auto px-6 py-24 space-y-24">
        {/* Principal Profile */}
        <section className="bg-white border border-[#E2DDD5] shadow-sm">
          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Portrait Plate */}
            <div className="lg:col-span-5 bg-[#741C32] p-8 lg:p-12 flex flex-col justify-center items-center">
              <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden border border-white/20 shadow-md">
                <Image
                  src="/images/faculty/principal.png"
                  alt="Principal Mr. Basant Rai"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Profile Narrative */}
            <div className="lg:col-span-7 p-8 lg:p-14 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-6 h-px bg-[#193659]" />
                <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                  School Leadership
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#741C32] tracking-tight">
                Mr. Basant Rai
              </h2>

              <p className="font-serif italic text-lg text-[#54626A] mt-1">
                Principal & Head of School
              </p>

              <div className="mt-4 pb-4 border-b border-[#E2DDD5]">
                <p className="text-xs uppercase tracking-wider text-[#263238]">
                  <strong>Institutional Service:</strong> 25+ Years at Sunshine Model School (Founding Principal)
                </p>
              </div>

              <div className="mt-6">
                <h3 className="font-serif text-lg font-bold text-[#741C32] mb-3">
                  Philosophy & Guidance
                </h3>
                <blockquote className="text-xs sm:text-sm text-[#263238] leading-relaxed italic font-light border-l-2 border-[#741C32] pl-4">
                  “At Sunshine Model School, we are committed to nurturing knowledge, character, confidence, and creativity. Our aim is to provide every student with a supportive learning environment that inspires them to achieve their full potential.”
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* Vice Principal Profile */}
        <section className="bg-white border border-[#E2DDD5] shadow-sm">
          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Profile Narrative */}
            <div className="lg:col-span-7 p-8 lg:p-14 flex flex-col justify-center order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-6 h-px bg-[#193659]" />
                <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                  Academic Leadership
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#741C32] tracking-tight">
                Mr. Santosh Sawra
              </h2>

              <p className="font-serif italic text-lg text-[#54626A] mt-1">
                Vice Principal
              </p>

              <div className="mt-4 pb-4 border-b border-[#E2DDD5]">
                <p className="text-xs uppercase tracking-wider text-[#263238]">
                  <strong>Institutional Service:</strong> 15+ Years in Academic Administration
                </p>
              </div>

              <div className="mt-6">
                <h3 className="font-serif text-lg font-bold text-[#741C32] mb-3">
                  Academic Focus & Mentorship
                </h3>
                <blockquote className="text-xs sm:text-sm text-[#263238] leading-relaxed italic font-light border-l-2 border-[#741C32] pl-4">
                  “We strive to make learning engaging, meaningful, and inclusive. Through academic excellence, discipline, and individual guidance, we encourage every student to grow into a confident, responsible, and compassionate individual.”
                </blockquote>
              </div>
            </div>

            {/* Portrait Plate */}
            <div className="lg:col-span-5 bg-[#F5F3F0] p-8 lg:p-12 flex flex-col justify-center items-center order-1 lg:order-2 border-l border-[#E2DDD5]">
              <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden border border-[#E2DDD5] shadow-md bg-white">
                <Image
                  src="/images/faculty/vice-principal.png"
                  alt="Vice Principal Mr. Santosh Sawra"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-contain p-4"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Full Faculty Group Photo Plate */}
        <section className="bg-[#F5F3F0] border border-[#E2DDD5] p-8 lg:p-14">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-[#193659]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                The Teaching Fraternity
              </span>
              <span className="w-6 h-px bg-[#193659]" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#741C32]">
              Our Complete Faculty
            </h2>
            <p className="text-xs sm:text-sm text-[#54626A] mt-2">
              Our multidisciplinary team of educators across primary, middle, language, and science departments.
            </p>
          </div>

          <div className="relative border border-[#E2DDD5] p-3 bg-white shadow-sm">
            <div className="relative w-full aspect-[16/9] overflow-hidden">
              <Image
                src="/images/faculty/faculty-group-2026.png"
                alt="Faculty and Staff Members of Sunshine Model School, Silver Jubilee 2026"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
            </div>
            <div className="pt-4 pb-2 text-center">
              <p className="font-serif italic text-xs sm:text-sm text-[#263238]">
                Official Faculty & Administration Commemorative Photograph — Silver Jubilee Session (2026).
              </p>
              <p className="text-[11px] text-[#54626A] mt-1 font-sans">
                Dedicated educators guiding students across Pre-Nursery through Secondary classes at Hatipotha Bazaar, Alipurduar.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
