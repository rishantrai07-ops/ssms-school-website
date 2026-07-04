import Image from "next/image";
import Link from "next/link";

export default function ApplicationPreview() {
  return (
    <section className="mb-20">

      <div className="bg-white border rounded-3xl shadow-lg overflow-hidden">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left */}

          <div className="p-10">

            <span className="inline-block bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold mb-5">
              📄 Official Admission Form
            </span>

            <h2 className="text-5xl font-bold text-[#800020] mb-6">
              Apply for Admission
            </h2>

            <p className="text-lg text-gray-600 leading-8 mb-8">
              Parents can complete the admission form online and
              download a filled application form for submission
              to the school office.
            </p>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                ✅ Fill the admission form online
              </div>

              <div className="flex items-center gap-3">
                ✅ Download a completed application form
              </div>

              <div className="flex items-center gap-3">
                ✅ Paste passport-size photo
              </div>

              <div className="flex items-center gap-3">
                ✅ Submit to the school office
              </div>

            </div>

            <div className="flex gap-4 mt-10 flex-wrap">

              <Link
                href="#admission-form"
                className="bg-[#800020] text-white px-8 py-4 rounded-xl hover:bg-[#650019] transition"
              >
                Fill Online Form
              </Link>

              <a
                href="/admission-form.pdf"
                download
                className="border-2 border-[#800020] text-[#800020] px-8 py-4 rounded-xl hover:bg-[#800020] hover:text-white transition"
              >
                Download Blank Form
              </a>

            </div>

          </div>

          {/* Right */}

          <div className="p-8">

            <div className="rounded-2xl overflow-hidden border shadow-lg">

              <Image
                src="/images/application-form.jpg"
                alt="Admission Form"
                width={900}
                height={1200}
                className="w-full h-auto"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}