import Image from "next/image";

export default function PrincipalMessage() {
  return (
    <section className="py-24 bg-white border-b border-[#E5DFD5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-[#FAF8F5] border border-[#E5DFD5] shadow-sm">
          <div className="grid lg:grid-cols-12">
            {/* Left Column: Portrait Plate */}
            <div className="lg:col-span-5 bg-[#164624] text-white p-10 lg:p-14 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-[0.24em] font-medium text-[#D4B763] block mb-6">
                  School Leadership
                </span>
                <div className="relative aspect-[3/4] w-full max-w-sm mx-auto overflow-hidden border border-white/20 shadow-lg">
                  <Image
                    src="/images/principal.png"
                    alt="Principal Mr. Basant Rai"
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              <div className="pt-8 text-center sm:text-left border-t border-white/15 mt-8">
                <h3 className="font-serif text-2xl font-bold tracking-tight text-white">
                  Mr. Basant Rai
                </h3>
                <p className="text-xs uppercase tracking-[0.16em] text-[#D4B763] mt-1 font-medium">
                  Principal, Sunshine Model School
                </p>
                <p className="text-xs text-white/60 mt-1 font-light">
                  Serving Sunshine Model School Since Inception (2000)
                </p>
              </div>
            </div>

            {/* Right Column: Editorial Open Letter */}
            <div className="lg:col-span-7 p-10 lg:p-16 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="w-6 h-px bg-[#8C6D23]" />
                  <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#8C6D23]">
                    Head of School Statement
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#164624] leading-tight mb-8">
                  A Message from the Principal
                </h2>

                <div className="font-serif text-5xl text-[#B8973D]/60 leading-none select-none mb-3">
                  “
                </div>

                <div className="space-y-4 text-sm sm:text-base text-[#2D342E] leading-relaxed font-light">
                  <p className="font-medium text-[#164624]">
                    Dear Parents, Students, Alumni and Well-Wishers,
                  </p>
                  <p>
                    It gives me immense pleasure to welcome you to the official portal of Sunshine Model School. As we commemorate twenty-five years of educational service, I feel a profound sense of gratitude towards the families, educators, and community members who have walked alongside us.
                  </p>
                  <p>
                    Since our founding in 2000, our fundamental mission has remained unchanged: to impart meaningful, disciplined learning that develops intellect, integrity, and self-assurance in equal measure. Every student possesses unique gifts that require patience, structure, and sincere encouragement to unfold.
                  </p>
                  <p>
                    As we look ahead, we remain dedicated to strengthening foundational scholarship, fostering articulate communication, and creating an atmosphere where learning is experienced with joy and purpose.
                  </p>
                </div>
              </div>

              {/* Signature Block */}
              <div className="pt-8 border-t border-[#E5DFD5] mt-8 flex items-center justify-between">
                <div>
                  <p className="font-serif text-lg font-bold text-[#164624]">
                    Basant Rai
                  </p>
                  <p className="text-xs uppercase tracking-wider text-[#5E6660]">
                    Principal & Head of School
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C6D23] font-semibold">
                  <span>Silver Jubilee</span>
                  <span className="text-gray-300">•</span>
                  <span>2000–2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
