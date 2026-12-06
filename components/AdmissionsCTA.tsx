import Link from "next/link";

export default function AdmissionsCTA() {
  return (
    <section className="py-24 bg-[#F5F3F0] border-b border-[#E2DDD5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="border border-[#E2DDD5] bg-white p-10 lg:p-16 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-6 h-px bg-[#193659]" />
                <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                  Enrolment for Session 2026–27
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#741C32] leading-tight mb-6">
                Begin Your Child’s Journey at Sunshine.
              </h2>

              <p className="text-base text-[#54626A] leading-relaxed max-w-2xl mb-8">
                Admissions are currently accepted for Pre-Nursery through Secondary classes. We welcome families who value academic dedication, disciplined conduct, and holistic development.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/admissions"
                  className="inline-flex items-center justify-center px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-white bg-[#741C32] hover:bg-[#581324] transition-colors"
                >
                  Admissions Guidelines
                </Link>

                <a
                  href="/Sunshine_Model_School_Admission_Form.pdf"
                  download="Sunshine_Model_School_Admission_Form.pdf"
                  className="inline-flex items-center justify-center px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#741C32] border border-[#741C32] hover:bg-[#741C32] hover:text-white transition-colors"
                >
                  Download Blank Form (PDF)
                </a>

                <Link
                  href="/contact"
                  className="text-xs uppercase tracking-[0.16em] font-semibold text-[#193659] hover:text-[#741C32] underline underline-offset-4"
                >
                  Schedule a Campus Visit →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#F5F3F0] border border-[#E2DDD5] p-6">
              <h3 className="font-serif text-lg font-bold text-[#741C32] mb-3">
                Key Admission Details
              </h3>
              <ul className="space-y-3 text-xs text-[#54626A]">
                <li className="flex items-start gap-2">
                  <span className="text-[#193659] font-bold">•</span>
                  <span><strong>Eligibility:</strong> Pre-Nursery to Class VIII</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#193659] font-bold">•</span>
                  <span><strong>Required Documents:</strong> Birth Certificate, Aadhar Card, Previous Report Card, 4 Passport Photos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#193659] font-bold">•</span>
                  <span><strong>Campus Office:</strong> Hatipotha Bazaar, Alipurduar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#193659] font-bold">•</span>
                  <span><strong>Office Hours:</strong> 9:00 AM – 3:30 PM (Mon–Sat)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
