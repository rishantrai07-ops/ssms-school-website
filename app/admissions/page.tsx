"use client";

import PageHeader from "../../components/PageHeader";
import { schoolInfo } from "../../lib/SchoolData";
import AdmissionProcess from "../../components/AdmissionProcess";
import AdmissionForm from "../../components/AdmissionForm";
import Link from "next/link";
import { FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader
        title="Admissions & Enrolment"
        description="Join the Sunshine Model School family for the academic session 2026–27."
        category="Enrolment Portal"
      />

      <main className="max-w-7xl mx-auto px-6 py-24">
        {/* Admission Overview & Action Panel */}
        <section className="mb-20">
          <div className="bg-[#741C32] text-white p-10 lg:p-14 border border-[#581324] shadow-sm">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="w-6 h-px bg-[#2E5E96]" />
                  <span className="text-xs uppercase tracking-[0.24em] font-medium text-[#2E5E96]">
                    Academic Session 2026–27
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
                  Admission Dossier & Online Application.
                </h2>

                <p className="text-sm sm:text-base text-white/85 leading-relaxed font-light mb-8">
                  Applications are invited for Pre-Nursery through Class VIII. Parents may complete the online admission form below or download the official printable PDF form to submit in person at the school office.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#admission-form"
                    className="inline-flex items-center justify-center px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#741C32] bg-[#2E5E96] hover:bg-white transition-colors"
                  >
                    Complete Online Application
                  </a>

                  <a
                    href="/Sunshine_Model_School_Admission_Form.pdf"
                    download="Sunshine_Model_School_Admission_Form.pdf"
                    className="inline-flex items-center justify-center px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium text-white border border-white/50 hover:bg-white hover:text-[#741C32] transition-colors"
                  >
                    Download Blank Form (PDF)
                  </a>
                </div>
              </div>

              {/* Required Documents Register */}
              <div className="lg:col-span-5 bg-[#F5F3F0] text-[#263238] p-8 border border-[#E2DDD5]">
                <h3 className="font-serif text-lg font-bold text-[#741C32] mb-4 pb-2 border-b border-[#E2DDD5]">
                  Mandatory Documents Checklist
                </h3>

                <ul className="space-y-3 text-xs leading-relaxed text-[#54626A]">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#193659] font-bold">1.</span>
                    <span>Self-attested photocopy of Birth Certificate (Municipal / Gram Panchayat).</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#193659] font-bold">2.</span>
                    <span>Photocopy of Student’s Aadhar Card (or parent’s if under process).</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#193659] font-bold">3.</span>
                    <span>Four (4) recent passport-size colour photographs in school uniform or white shirt.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#193659] font-bold">4.</span>
                    <span>Previous School Report Card / Marks Sheet (Classes I to VIII).</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#193659] font-bold">5.</span>
                    <span>Transfer Certificate (TC) from the previous recognized institution, where applicable.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Step Process */}
        <AdmissionProcess />

        {/* Embedded Online Application Form */}
        <div id="admission-form" className="scroll-mt-24">
          <AdmissionForm />
        </div>

        {/* Admissions Query Support Section */}
        <section className="mt-24 bg-[#F5F3F0] border border-[#E2DDD5] p-10 lg:p-14">
          <div className="max-w-2xl mb-10">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#193659] block mb-2">
              Assistance & Campus Enquiries
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#741C32]">
              Contact the Admissions Office
            </h3>
            <p className="text-xs sm:text-sm text-[#54626A] mt-2">
              Our administrative staff is available Monday through Saturday to guide prospective parents.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E2DDD5] p-6">
              <FaPhone className="text-[#193659] text-lg mb-3" />
              <h4 className="font-serif text-base font-bold text-[#741C32] mb-1">Telephone Enquiry</h4>
              <p className="text-xs text-[#54626A] mb-2">Direct assistance from the administrative desk:</p>
              <a href={`tel:${schoolInfo.phone}`} className="text-xs font-semibold text-[#741C32] hover:underline">
                {schoolInfo.phone}
              </a>
            </div>

            <div className="bg-white border border-[#E2DDD5] p-6">
              <FaEnvelope className="text-[#193659] text-lg mb-3" />
              <h4 className="font-serif text-base font-bold text-[#741C32] mb-1">Email Enquiry</h4>
              <p className="text-xs text-[#54626A] mb-2">Send admission questions and documents:</p>
              <a href={`mailto:${schoolInfo.email}`} className="text-xs font-semibold text-[#741C32] hover:underline break-words">
                {schoolInfo.email}
              </a>
            </div>

            <div className="bg-white border border-[#E2DDD5] p-6">
              <FaLocationDot className="text-[#193659] text-lg mb-3" />
              <h4 className="font-serif text-base font-bold text-[#741C32] mb-1">Campus Office</h4>
              <p className="text-xs text-[#54626A] mb-2">Office Hours: 9:00 AM – 3:30 PM (Mon–Sat):</p>
              <span className="text-xs text-[#263238]">
                {schoolInfo.address}
              </span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
