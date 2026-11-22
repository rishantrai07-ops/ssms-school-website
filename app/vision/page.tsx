import PageHeader from "../../components/PageHeader";
import Link from "next/link";

const coreValues = [
  {
    num: "I",
    title: "Intellectual Rigour",
    desc: "The pursuit of knowledge as a lifelong discipline. We cultivate deep comprehension, analytical observation, and intellectual honesty.",
  },
  {
    num: "II",
    title: "Moral Integrity & Honour",
    desc: "Unwavering commitment to truthfulness, ethical judgment, and consistency between one’s words and actions.",
  },
  {
    num: "III",
    title: "Discipline & Self-Governance",
    desc: "Respect for structure, punctuality, academic focus, and the deliberate development of personal accountability.",
  },
  {
    num: "IV",
    title: "Compassion & Respect",
    desc: "Empathy towards peers, respect for elders and teachers, and active kindness toward every member of our diverse community.",
  },
  {
    num: "V",
    title: "Environmental Stewardship",
    desc: "Living by India’s Mission LiFE tenets: revering the natural world through waste reduction, tree planting, and mindful resource use.",
  },
  {
    num: "VI",
    title: "Civic Duty & Service",
    desc: "Recognizing that education is a sacred trust to be used for the upliftment of one’s family, community, and country.",
  },
];

const missionPledges = [
  "To maintain a disciplined, supportive, and intellectually stimulating academic environment.",
  "To impart comprehensive literacy, mathematical mastery, scientific inquiry, and articulate bilingual expression.",
  "To cultivate clear spoken and written communication in English, alongside respect for regional languages.",
  "To foster habits of integrity, civic duty, courtesy, and mutual respect among all students.",
  "To encourage active participation in athletics, public speaking, environmental action, and cultural traditions.",
  "To build an enduring partnership between families, teachers, and school leadership in service of the child.",
];

export default function VisionPage() {
  return (
    <>
      <PageHeader
        title="Vision, Mission & Institutional Creed"
        description="The foundational philosophy, ethical commitments, and educational charter of Sunshine Model School."
        category="Philosophy & Governance"
      />

      <main className="max-w-5xl mx-auto px-6 py-24 space-y-24">
        {/* The Vision Statement - Scholarly Framing */}
        <section>
          <div className="border border-[#E5DFD5] bg-[#FAF8F5] p-10 md:p-16 text-center shadow-sm relative">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-8 h-px bg-[#8C6D23]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#8C6D23]">
                The Institutional Vision
              </span>
              <span className="w-8 h-px bg-[#8C6D23]" />
            </div>

            <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-[#164624] font-medium leading-relaxed max-w-3xl mx-auto mb-6">
              “To nurture confident, compassionate, knowledgeable, and responsible young learners through an inclusive, value-grounded education that illuminates minds for lifelong service.”
            </blockquote>

            <p className="text-xs uppercase tracking-[0.2em] text-[#5E6660]">
              Motto: Learning for Enlightenment (Estd. 2000)
            </p>
          </div>
        </section>

        {/* Mission Pledges - Formal Register */}
        <section>
          <div className="max-w-2xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-[#8C6D23]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#8C6D23]">
                Our Charter of Objectives
              </span>
              <span className="w-6 h-px bg-[#8C6D23]" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#164624]">
              The Educational Mission
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {missionPledges.map((pledge, i) => (
              <div
                key={i}
                className="bg-white border border-[#E5DFD5] p-6 flex items-start gap-4 hover:border-[#164624]/40 transition-colors"
              >
                <span className="font-serif text-lg font-bold text-[#8C6D23] flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <p className="text-xs sm:text-sm text-[#2D342E] leading-relaxed">
                  {pledge}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Values - Classical Roman Numeral Inscription */}
        <section className="bg-[#FAF8F5] border border-[#E5DFD5] p-10 lg:p-14">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-[#8C6D23]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#8C6D23]">
                Ethical Pillars
              </span>
              <span className="w-6 h-px bg-[#8C6D23]" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#164624]">
              Six Guiding Values
            </h2>
            <p className="text-xs sm:text-sm text-[#5E6660] mt-2">
              Principles woven into daily classroom life, assemblies, and co-curricular programs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((v) => (
              <div
                key={v.num}
                className="bg-white border border-[#E5DFD5] p-6 hover:border-[#164624]/40 transition-colors"
              >
                <span className="font-serif text-2xl font-bold text-[#8C6D23] block mb-2">
                  {v.num}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#164624] mb-2">
                  {v.title}
                </h3>
                <p className="text-xs text-[#5E6660] leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Links to Academics & Faculty */}
        <div className="pt-8 border-t border-[#E5DFD5] flex flex-wrap justify-center gap-6">
          <Link
            href="/academics"
            className="inline-flex items-center justify-center px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-white bg-[#164624] hover:bg-[#0f3319] transition-colors"
          >
            Explore Academic Programs
          </Link>
          <Link
            href="/faculty"
            className="inline-flex items-center justify-center px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#164624] border border-[#164624] hover:bg-[#164624] hover:text-white transition-colors"
          >
            School Leadership & Faculty
          </Link>
        </div>
      </main>
    </>
  );
}
