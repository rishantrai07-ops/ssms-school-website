import Image from "next/image";
import Link from "next/link";

export default function StudentLifeEditorial() {
  return (
    <section className="py-24 bg-[#FAF8F5] border-b border-[#E5DFD5]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px bg-[#8C6D23]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#8C6D23]">
                Student Life & Co-Curriculars
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#164624] leading-tight">
              Life Beyond the Chalkboard.
            </h2>
          </div>
          <div>
            <Link
              href="/student-life"
              className="text-xs uppercase tracking-[0.16em] font-semibold text-[#164624] hover:text-[#0f3319] underline underline-offset-4"
            >
              Explore Student Activities →
            </Link>
          </div>
        </div>

        {/* Art-Directed Asymmetric Photographic Grid */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          {/* Main Large Photo Plate */}
          <div className="lg:col-span-7">
            <div className="relative border border-[#E5DFD5] p-3 bg-white shadow-sm h-full flex flex-col justify-between">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/campus3.png"
                  alt="Student gatherings and campus life at Sunshine Model School"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="pt-4 pb-2">
                <span className="text-xs uppercase tracking-widest text-[#8C6D23] font-semibold">
                  Campus Gatherings & Co-Curriculars
                </span>
                <p className="font-serif italic text-sm text-[#2D342E] mt-1">
                  Active participation in morning assemblies, debate forums, and collaborative teamwork outdoors.
                </p>
              </div>
            </div>
          </div>

          {/* Secondary Stacked Photos */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <div className="border border-[#E5DFD5] p-3 bg-white shadow-sm">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src="/images/campus4.png"
                  alt="School grounds and physical athletics"
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
              <div className="pt-3 pb-1">
                <span className="text-xs uppercase tracking-widest text-[#8C6D23] font-semibold">
                  Athletics & Physical Education
                </span>
                <p className="text-xs text-[#5E6660] mt-0.5">
                  Football training, track events, and structured sports fostering endurance and teamwork.
                </p>
              </div>
            </div>

            <div className="border border-[#E5DFD5] p-3 bg-white shadow-sm">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src="/images/campus5.png"
                  alt="Academic assembly and student ceremonies"
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
              <div className="pt-3 pb-1">
                <span className="text-xs uppercase tracking-widest text-[#8C6D23] font-semibold">
                  Community & National Observances
                </span>
                <p className="text-xs text-[#5E6660] mt-0.5">
                  Independence Day, Republic Day, Saraswati Puja, and annual student exhibitions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Distinct Co-Curricular Tracks */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-[#E5DFD5]">
          <div className="border-l-2 border-[#164624] pl-5">
            <h3 className="font-serif text-lg font-bold text-[#164624] mb-1">
              Sports & Games
            </h3>
            <p className="text-xs text-[#5E6660] leading-relaxed">
              Regular football matches, inter-house athletic meets, and physical conditioning.
            </p>
          </div>

          <div className="border-l-2 border-[#164624] pl-5">
            <h3 className="font-serif text-lg font-bold text-[#164624] mb-1">
              Literary & Oratory
            </h3>
            <p className="text-xs text-[#5E6660] leading-relaxed">
              Annual elocution, spelling bees, general knowledge quizzes, and creative writing.
            </p>
          </div>

          <div className="border-l-2 border-[#164624] pl-5">
            <h3 className="font-serif text-lg font-bold text-[#164624] mb-1">
              Eco Club (Mission LiFE)
            </h3>
            <p className="text-xs text-[#5E6660] leading-relaxed">
              Sapling plantation, waste segregation, water conservation, and environmental action.
            </p>
          </div>

          <div className="border-l-2 border-[#164624] pl-5">
            <h3 className="font-serif text-lg font-bold text-[#164624] mb-1">
              Cultural Traditions
            </h3>
            <p className="text-xs text-[#5E6660] leading-relaxed">
              Folk music, theatrical performances, festive commemorations, and art showcases.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
