export default function AdmissionProcess() {
  const steps = [
    {
      number: "01",
      title: "Fill Online Form",
      icon: "📝",
      description:
        "Complete the online admission form with the student's and parent's details.",
    },
    {
      number: "02",
      title: "Download Form",
      icon: "📄",
      description:
        "Download the completed admission form in PDF format.",
    },
    {
      number: "03",
      title: "Paste Photo",
      icon: "📷",
      description:
        "Paste a recent passport-size photograph and sign the application.",
    },
    {
      number: "04",
      title: "Submit to School",
      icon: "🏫",
      description:
        "Submit the printed admission form along with the required documents at the school office.",
    },
  ];

  return (
    <section className="mb-20">

      <div className="text-center mb-14">

        <span className="uppercase tracking-[0.3em] text-[#800020] text-sm font-semibold">
          Admission Process
        </span>

        <h2 className="text-5xl font-bold mt-3 text-[#800020]">
          Four Simple Steps
        </h2>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Complete the admission process easily by following these four simple
          steps.
        </p>

      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

        {steps.map((step) => (

          <div
            key={step.number}
            className="relative bg-white rounded-3xl shadow-lg border p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
          >

            <div className="absolute top-6 right-6 text-5xl font-black text-[#800020]/10">
              {step.number}
            </div>

            <div className="text-5xl mb-6">
              {step.icon}
            </div>

            <h3 className="text-2xl font-bold text-[#800020] mb-4">
              {step.title}
            </h3>

            <p className="text-gray-600 leading-7">
              {step.description}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}