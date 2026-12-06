export default function AdmissionProcess() {
  const steps = [
    {
      number: "01",
      title: "Complete Application",
      description:
        "Submit the application online via the form below, or download and complete the official printable PDF form.",
    },
    {
      number: "02",
      title: "Document Collation",
      description:
        "Attach clear photocopies of the birth certificate, Aadhar card, previous report card, and 4 passport-size photographs.",
    },
    {
      number: "03",
      title: "Campus Office Submission",
      description:
        "Submit the printed and signed application dossier at the school office in Hatipotha Bazaar for administrative verification.",
    },
    {
      number: "04",
      title: "Enrolment & Induction",
      description:
        "Upon verification, complete enrolment formalities and receive the academic calendar, booklist, and uniform guidelines.",
    },
  ];

  return (
    <section className="mb-20">
      <div className="max-w-2xl mb-12">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-6 h-px bg-[#193659]" />
          <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
            Enrolment Roadmap
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#741C32]">
          Four-Step Admission Process
        </h2>
        <p className="text-xs sm:text-sm text-[#54626A] mt-2">
          A transparent, straightforward admission journey designed for prospective families.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => (
          <div
            key={step.number}
            className="bg-white border border-[#E2DDD5] p-6 relative hover:border-[#741C32]/40 transition-colors"
          >
            <span className="font-serif text-3xl font-bold text-[#234A78] block mb-3">
              {step.number}
            </span>
            <h3 className="font-serif text-lg font-bold text-[#741C32] mb-2">
              {step.title}
            </h3>
            <p className="text-xs text-[#54626A] leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
