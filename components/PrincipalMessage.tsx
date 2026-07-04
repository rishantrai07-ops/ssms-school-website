import Image from "next/image";

export default function PrincipalMessage() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-white rounded-3xl shadow-lg border overflow-hidden">

          <div className="grid lg:grid-cols-3">

            {/* Principal Photo */}
            <div className="bg-[#800020] p-8 flex items-center justify-center">

              <div className="w-72 h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">

                <Image
                  src="/images/principal.png"
                  alt="Principal - Mr. Basant Rai"
                  width={500}
                  height={700}
                  className="w-full h-full object-cover"
                  priority
                />

              </div>

            </div>

            {/* Principal Message */}
            <div className="lg:col-span-2 p-10 lg:p-14">

              <p className="uppercase tracking-[0.3em] text-[#800020] text-sm font-semibold mb-3">
                Principal's Message
              </p>

              <h2 className="text-4xl md:text-5xl font-bold text-[#800020] mb-8">
                A Message From Our Principal
              </h2>

              <div className="text-6xl text-[#800020]/20 leading-none mb-4">
                ❝
              </div>

              <p className="text-lg text-gray-700 leading-9 mb-6">
                Welcome to Sunshine Model School. Education is not only
                about achieving academic success; it is about developing
                character, confidence, discipline and compassion. We strive
                to create an environment where every child feels valued,
                inspired and empowered to reach their highest potential.
              </p>

              <p className="text-lg text-gray-700 leading-9 mb-10">
                Together with our dedicated teachers and supportive parents,
                we continue to nurture responsible citizens and lifelong
                learners who are ready to face the challenges of the future
                with integrity and confidence.
              </p>

              <div className="border-t pt-6">

                <h3 className="text-2xl font-bold text-[#800020]">
                  Mr. Basant Rai
                </h3>

                <p className="text-gray-600 mt-1">
                  Principal
                </p>

                <p className="text-gray-500 text-sm">
                  Sunshine Model School
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}