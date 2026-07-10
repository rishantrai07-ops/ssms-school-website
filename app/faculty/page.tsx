import Image from "next/image";
import PageHeader from "@/components/PageHeader";

export default function FacultyPage() {
  return (
    <>
      <PageHeader
        title="Our Faculty"
        description="Meet the dedicated educators who guide, inspire, and support every student."
      />

      <main className="max-w-7xl mx-auto px-6 py-20">

        {/* Principal */}

        <section className="mb-24">
          <div className="grid lg:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden">

            <div className="relative min-h-[500px]">
             <Image
             src="/images/faculty/principal.png"
             alt="Principal of Sunshine Model School"
             fill
             priority
             sizes="(max-width: 1024px) 100vw, 50vw"
             className="object-cover"
             />
            </div>

            <div className="p-10 lg:p-14 flex flex-col justify-center">

              <span className="uppercase tracking-[0.3em] text-sm text-[#800020] font-semibold">
                School Leadership
              </span>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#800020] mt-4">
                Mr. Basant Rai
              </h2>

              <p className="text-2xl text-gray-500 mt-3">
                Principal
              </p>

              <div className="mt-8 space-y-4">
                <p>
                  <span className="font-semibold">Qualification:</span>{" "}
                  Add qualification
                </p>

                <p>
                  <span className="font-semibold">Experience:</span>{" "}
                  25+ years of experience
                </p>
              </div>

              <div className="mt-10">
                <h3 className="text-2xl font-bold text-[#800020] mb-4">
                  Message from the Principal
                </h3>

                <p className="text-gray-600 leading-8">
                  “At Sunshine Model School, we are committed to nurturing knowledge, character, confidence, and creativity. Our aim is to provide every student with a supportive learning environment that inspires them to achieve their full potential.”
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Vice Principal */}

        <section className="mb-24">
          <div className="grid lg:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden">

            <div className="p-10 lg:p-14 flex flex-col justify-center order-2 lg:order-1">

              <span className="uppercase tracking-[0.3em] text-sm text-[#800020] font-semibold">
                Academic Leadership
              </span>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#800020] mt-4">
                Mr. Santosh Sawra
              </h2>

              <p className="text-2xl text-gray-500 mt-3">
                Vice Principal
              </p>

              <div className="mt-8 space-y-4">
                <p>
                  <span className="font-semibold">Qualification:</span>{" "}
                  Add qualification
                </p>

                <p>
                  <span className="font-semibold">Experience:</span>{" "}
                  15+ years of experience
                </p>
              </div>

              <div className="mt-10">
                <h3 className="text-2xl font-bold text-[#800020] mb-4">
                  Message from the Vice Principal
                </h3>

                <p className="text-gray-600 leading-8">
                  “We strive to make learning engaging, meaningful, and inclusive. Through academic excellence, discipline, and individual guidance, we encourage every student to grow into a confident, responsible, and compassionate individual.”
                </p>
              </div>

            </div>

            <div className="relative min-h-[500px] order-1 lg:order-2">
             <Image
             src="/images/faculty/vice-principal.png"
             alt="Vice Principal of Sunshine Model School"
             fill
             sizes="(max-width: 1024px) 100vw, 50vw"
             className="object-contain p-6"
             />
            </div>

          </div>
        </section>

        {/* Complete Faculty */}

        <section className="mb-24">

          <div className="text-center mb-12">

            <span className="uppercase tracking-[0.3em] text-sm text-[#800020] font-semibold">
              Together We Inspire
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#800020] mt-4">
              Meet Our Faculty
            </h2>

            <p className="max-w-3xl mx-auto mt-5 text-gray-600 leading-8">
              Our dedicated team of educators works together to provide
              academic excellence, personal guidance, and holistic development
              for every student.
            </p>

          </div>

          <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-xl border">
            <Image
            src="/images/faculty/faculty-group-2026.png"
            alt="Faculty members of Sunshine Model School"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
            />
          </div>

        </section>

      </main>
    </>
  );
}