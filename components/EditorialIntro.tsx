import Link from "next/link";
import Image from "next/image";

export default function EditorialIntro() {
  return (
    <section className="py-24 bg-[#FAF8F5] border-b border-[#E5DFD5]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-12 items-start mb-20">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px bg-[#8C6D23]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#8C6D23]">
                Institutional Ethos
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#164624] leading-tight">
              Learning for Enlightenment Since 2000.
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-lg text-[#2D342E] leading-relaxed mb-6 font-light">
              Established in Hatipotha Bazaar by the Sunshine Educational Society, Sunshine Model School was founded upon a clear principle: that every child, regardless of background, deserves an education of intellectual substance, moral depth, and enduring relevance.
            </p>
            <p className="text-sm sm:text-base text-[#5E6660] leading-relaxed mb-8">
              Across twenty-five years, our classrooms have remained places of purposeful exploration. We combine structured curricula with individual attention, instilling scholarly discipline while nurturing each child’s innate curiosity and creativity.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/about"
                className="text-xs uppercase tracking-[0.16em] font-semibold text-[#164624] hover:text-[#0f3319] underline underline-offset-4"
              >
                Read Our Founding Story →
              </Link>
              <span className="text-[#E5DFD5]">•</span>
              <Link
                href="/vision"
                className="text-xs uppercase tracking-[0.16em] font-semibold text-[#8C6D23] hover:text-[#164624]"
              >
                Vision & Mission
              </Link>
            </div>
          </div>
        </div>

        {/* Asymmetric 3-Pillar Editorial Grid */}
        <div className="grid md:grid-cols-3 gap-8 pt-12 border-t border-[#E5DFD5]">
          <div className="bg-white p-8 border border-[#E5DFD5] relative group hover:border-[#164624]/40 transition-colors">
            <span className="font-serif text-3xl font-light text-[#B8973D] block mb-4">01</span>
            <h3 className="font-serif text-xl font-bold text-[#164624] mb-3">
              Intellectual Rigour & Foundations
            </h3>
            <p className="text-sm text-[#5E6660] leading-relaxed">
              We cultivate strong foundational literacy, mathematical reasoning, and scientific inquiry from the earliest primary years, preparing students for confident academic progression.
            </p>
          </div>

          <div className="bg-white p-8 border border-[#E5DFD5] relative group hover:border-[#164624]/40 transition-colors">
            <span className="font-serif text-3xl font-light text-[#B8973D] block mb-4">02</span>
            <h3 className="font-serif text-xl font-bold text-[#164624] mb-3">
              Character & Moral Grounding
            </h3>
            <p className="text-sm text-[#5E6660] leading-relaxed">
              Discipline and moral clarity form the bedrock of daily life at Sunshine. Students learn respect, integrity, and active environmental stewardship under India’s Mission LiFE initiative.
            </p>
          </div>

          <div className="bg-white p-8 border border-[#E5DFD5] relative group hover:border-[#164624]/40 transition-colors">
            <span className="font-serif text-3xl font-light text-[#B8973D] block mb-4">03</span>
            <h3 className="font-serif text-xl font-bold text-[#164624] mb-3">
              Holistic Expression & Leadership
            </h3>
            <p className="text-sm text-[#5E6660] leading-relaxed">
              Through elocution, quiz leagues, sports competitions, cultural festivals, and community service, our students develop confidence, composure, and genuine collaborative capability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
