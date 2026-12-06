import Image from "next/image";
import Link from "next/link";
import PageHeader from "../../components/PageHeader";

const divisions = [
  {
    stage: "Foundational & Pre-Primary",
    grades: "Pre-Nursery, Nursery, L.K.G & U.K.G",
    desc: "A warm, structured environment where early learners cultivate curiosity, social confidence, and foundational motor and linguistic skills through activity-centred learning.",
    curriculum: [
      "Early Phonics, Vocabulary & Rhyme Recitation",
      "Foundational Numeracy & Spatial Patterning",
      "Sensory Exploration, Art, Music & Free Play",
      "Social Etiquette, Sharing & Basic Self-Care",
    ],
  },
  {
    stage: "Primary School",
    grades: "Classes I through V",
    desc: "Building solid competence in reading, computational logic, scientific observation, and bilingual communication, laying an unshakeable base for advanced scholarship.",
    curriculum: [
      "Linguistic Fluency: English, Bengali and Hindi",
      "Conceptual Mathematics & Arithmetic Logic",
      "Environmental Studies (EVS) & Basic Sciences",
      "Computer Literacy & Hands-On Digital Exposure",
      "General Knowledge, Value Education & Creative Writing",
    ],
  },
  {
    stage: "Middle & Secondary School",
    grades: "Classes VI through VIII",
    desc: "Rigorous disciplinary inquiry, laboratory experimentation, abstract reasoning, and structured examination preparation to equip students for higher board studies.",
    curriculum: [
      "Integrated Sciences: Physics, Chemistry & Biology",
      "Advanced Mathematics, Algebra & Geometry",
      "Social Sciences: History, Civics & Geography",
      "Computer Science & Practical Laboratory Sessions",
      "Debate, Essay Writing & Advanced Language Studies",
    ],
  },
];

const facilities = [
  {
    title: "Science & Practical Labs",
    desc: "Equipped for hands-on experimentation in physics, chemistry, and biology, fostering empirical scientific thinking.",
  },
  {
    title: "Computer Laboratory",
    desc: "Dedicated computing systems introducing learners to software tools, typing, digital literacy, and logic.",
  },
  {
    title: "School Library",
    desc: "A curated collection of English, Bengali, and Hindi literature, reference texts, and periodicals encouraging daily reading habits.",
  },
  {
    title: "Continuous Evaluation",
    desc: "Regular unit evaluations, oral assessments, and project portfolios designed to identify and support each student’s unique pace.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHeader
        title="Curriculum & Academic Life"
        description="A structured, intellectually rigorous continuum from foundational discovery through secondary school."
        category="Academic Prospectus"
      />

      <main className="max-w-7xl mx-auto px-6 py-24 space-y-24">
        {/* Editorial Introduction */}
        <section className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px bg-[#193659]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                Pedagogical Philosophy
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#741C32] leading-tight mb-6">
              Cultivating Independent Thinkers and Confident Scholars.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#263238] leading-relaxed font-light">
              <p>
                At Sunshine Model School, the academic program is engineered to move beyond mechanical memorization. We believe that true learning occurs when a child understands the foundational principles behind concepts, learns to formulate independent questions, and develops the linguistic confidence to articulate ideas with clarity.
              </p>
              <p>
                Our teachers act as mentors, offering individual attention in small cohorts and maintaining high academic standards while ensuring every student receives the remedial encouragement needed to master complex subjects.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#E2DDD5] p-3 bg-[#F5F3F0] shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/campus2.png"
                  alt="Students engaged in classroom learning at Sunshine Model School"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="pt-3 text-center">
                <p className="font-serif italic text-xs text-[#54626A]">
                  Classroom learning and student collaboration at Sunshine Model School.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Academic Divisions Section */}
        <section id="programs">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-[#193659]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                Divisions of Study
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#741C32]">
              The Three Academic Divisions
            </h2>
          </div>

          <div className="space-y-8">
            {divisions.map((div, i) => (
              <div
                key={div.stage}
                className="bg-white border border-[#E2DDD5] p-8 lg:p-10 hover:border-[#741C32]/40 transition-colors"
              >
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5">
                    <span className="font-serif text-xs font-bold text-[#193659] uppercase tracking-widest block mb-1">
                      Division {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#741C32] mb-1">
                      {div.stage}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-[#193659] font-medium mb-4">
                      {div.grades}
                    </p>
                    <p className="text-xs sm:text-sm text-[#54626A] leading-relaxed">
                      {div.desc}
                    </p>
                  </div>

                  <div className="lg:col-span-7 bg-[#F5F3F0] border border-[#E2DDD5] p-6">
                    <h4 className="font-serif text-sm font-bold text-[#741C32] mb-3 uppercase tracking-wider">
                      Key Curricular Focus Areas
                    </h4>
                    <ul className="space-y-2 text-xs text-[#263238]">
                      {div.curriculum.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-[#193659] font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Academic Resources & Infrastructure */}
        <section className="bg-[#F5F3F0] border border-[#E2DDD5] p-10 lg:p-14">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-[#193659]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                Academic Resources
              </span>
            </div>
            <h2 className="font-serif text-3xl font-bold text-[#741C32]">
              Facilities Supporting Scholarship
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((fac) => (
              <div
                key={fac.title}
                className="bg-white border border-[#E2DDD5] p-6 hover:border-[#741C32]/40 transition-colors"
              >
                <h3 className="font-serif text-lg font-bold text-[#741C32] mb-2">
                  {fac.title}
                </h3>
                <p className="text-xs text-[#54626A] leading-relaxed">
                  {fac.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Admissions Link */}
        <div className="text-center pt-8 border-t border-[#E2DDD5] flex flex-wrap justify-center gap-4">
          <Link
            href="/admissions"
            className="inline-flex items-center justify-center px-8 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-white bg-[#741C32] hover:bg-[#581324] transition-colors"
          >
            Apply for Admission 2026–27
          </Link>
          <a
            href="/Sunshine_Model_School_Admission_Form.pdf"
            download="Sunshine_Model_School_Admission_Form.pdf"
            className="inline-flex items-center justify-center px-8 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#741C32] border border-[#741C32] hover:bg-[#741C32] hover:text-white transition-colors"
          >
            Download Blank Form (PDF)
          </a>
        </div>
      </main>
    </>
  );
}
