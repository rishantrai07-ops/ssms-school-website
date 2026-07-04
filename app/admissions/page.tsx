"use client";

import PageHeader from "../../components/PageHeader";
import { schoolInfo } from "../../lib/SchoolData";

import AdmissionProcess from "../../components/AdmissionProcess";
import AdmissionForm from "../../components/AdmissionForm";

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader
        title="Admissions"
        description="Begin your journey with Sunshine Model School"
      />

      <main className="max-w-7xl mx-auto px-6 py-20">

        {/* Admission Form Preview */}

        <section className="mb-16">

          <div className="bg-gradient-to-r from-[#800020] to-[#5c0017] rounded-3xl p-10 text-white">

            <div className="grid lg:grid-cols-2 gap-10 items-center">

              <div>

                <p className="uppercase tracking-[0.3em] text-sm mb-4">
                  Sunshine Model School
                </p>

                <h2 className="text-5xl font-bold leading-tight mb-6">
                  Admission Application
                </h2>

                <p className="text-white/90 leading-8 text-lg mb-8">
                  Complete the online admission application carefully.
                  After submission, you can download and print the filled
                  application form for submission to the school office.
                </p>

                <div className="flex flex-wrap gap-4">

                  <a
                    href="#admission-form"
                    className="bg-white text-[#800020] px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
                  >
                    Fill Online Form
                  </a>

                  <a
                    href="/admission-form.pdf"
                    download
                    className="border border-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-[#800020] transition"
                  >
                    Download Blank Form
                  </a>

                </div>

              </div>

              <div className="bg-white rounded-3xl p-8 text-gray-700 shadow-xl">

                <h3 className="text-2xl font-bold text-[#800020] mb-6">
                  Required Documents
                </h3>

                <ul className="space-y-4">

                  <li>✅ Birth Certificate</li>

                  <li>✅ Aadhaar Card</li>

                  <li>✅ Passport Size Photograph</li>

                  <li>✅ Previous School Report Card</li>

                  <li>✅ Transfer Certificate (if applicable)</li>

                </ul>

              </div>

            </div>

          </div>

        </section>

        {/* Admission Process */}

        <AdmissionProcess />

        {/* Online Admission Form */}

        <AdmissionForm />

                {/* Need Help */}

        <section className="mt-20">

          <div className="bg-gray-50 rounded-3xl p-12">

            <div className="text-center mb-10">

              <h2 className="text-4xl font-bold text-[#800020] mb-4">
                Need Help?
              </h2>

              <p className="text-gray-600 max-w-2xl mx-auto">
                If you have any questions regarding the admission process,
                feel free to contact our admissions office.
              </p>

            </div>

            <div className="grid md:grid-cols-3 gap-6">

              <div className="bg-white rounded-2xl p-8 shadow-sm text-center hover:shadow-lg transition">

                <div className="text-5xl mb-4">📞</div>

                <h3 className="text-xl font-bold mb-2">
                  Call Us
                </h3>

                <p className="text-gray-600">
                  {schoolInfo.phone}
                </p>

              </div>

              <div className="bg-white rounded-2xl p-8 shadow-sm text-center hover:shadow-lg transition">

                <div className="text-5xl mb-4">📧</div>

                <h3 className="text-xl font-bold mb-2">
                  Email
                </h3>

                <p className="text-gray-600 break-words">
                  {schoolInfo.email}
                </p>

              </div>

              <div className="bg-white rounded-2xl p-8 shadow-sm text-center hover:shadow-lg transition">

                <div className="text-5xl mb-4">📍</div>

                <h3 className="text-xl font-bold mb-2">
                  Visit Us
                </h3>

                <p className="text-gray-600">
                  {schoolInfo.address}
                </p>

              </div>

            </div>

          </div>

        </section>

      </main>

    </>
  );
}