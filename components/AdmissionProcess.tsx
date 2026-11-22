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
          <span className="w-6 h-px bg-[#8C6D23]" />
          <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#8C6D23]">
            Enrolment Roadmap
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#164624]">
          Four-Step Admission Process
        </h2>
        <p className="text-xs sm:text-sm text-[#5E6660] mt-2">
          A transparent, straightforward admission journey designed for prospective families.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => (
          <div
            key={step.number}
            className="bg-white border border-[#E5DFD5] p-6 relative hover:border-[#164624]/40 transition-colors"
          >
            <span className="font-serif text-3xl font-bold text-[#B8973D] block mb-3">
              {step.number}
            </span>
            <h3 className="font-serif text-lg font-bold text-[#164624] mb-2">
              {step.title}
            </h3>
            <p className="text-xs text-[#5E6660] leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
