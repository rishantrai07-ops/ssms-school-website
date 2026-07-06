"use client";

interface AdmissionPDFProps {
  admission: any;
}

export default function AdmissionPDF({
  admission,
}: AdmissionPDFProps) {
  return (
    <div
      id="admission-pdf"
      className="bg-white w-[794px] mx-auto p-10 text-black"
    >
      {/* Header */}

      <div className="border-b-4 border-[#800020] pb-8 mb-8">

        <div className="flex justify-between">

          <div>

            <h1 className="text-5xl font-bold text-[#800020]">
              SUNSHINE MODEL SCHOOL
            </h1>

            <p className="mt-3">
              Hatipotha, Alipurduar, West Bengal
            </p>

            <p>Phone: +91 XXXXX XXXXX</p>

            <p>Email: info@sunshinemodelschool.in</p>

            <p>CBSE Affiliated School</p>

          </div>

          <div className="w-36 h-44 border-2 border-dashed flex items-center justify-center text-center">
            Passport Size Photo
          </div>

        </div>

        <h2 className="text-center text-4xl font-bold mt-10 text-[#800020]">
          ADMISSION APPLICATION FORM
        </h2>

        <p className="text-center mt-2 text-gray-600">
          Academic Session 2026–2027
        </p>

      </div>

            {/* Student Information */}

      <div className="mb-10">

        <h3 className="text-2xl font-bold text-[#800020] border-b pb-2 mb-6">
          Student Information
        </h3>

        <div className="grid grid-cols-2 gap-x-10 gap-y-6">

          <div>
            <p className="text-sm text-gray-500">Student Name</p>
            <p className="font-semibold">{admission.student_name}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Date of Birth</p>
            <p className="font-semibold">{admission.date_of_birth}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Gender</p>
            <p className="font-semibold">{admission.gender}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Applying Class</p>
            <p className="font-semibold">{admission.applying_class}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Aadhaar Number</p>
            <p className="font-semibold">{admission.aadhar_number}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Religion</p>
            <p className="font-semibold">{admission.religion}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Category</p>
            <p className="font-semibold">{admission.caste}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Nationality</p>
            <p className="font-semibold">{admission.nationality}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Mother Tongue</p>
            <p className="font-semibold">{admission.mother_tongue}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Identification Mark</p>
            <p className="font-semibold">
              {admission.identification_mark}
            </p>
          </div>

          <div className="col-span-2">
            <p className="text-sm text-gray-500">Residential Address</p>
            <p className="font-semibold">{admission.address}</p>
          </div>

        </div>

      </div>

            {/* Parent / Guardian Information */}

      <div className="mb-10">

        <h3 className="text-2xl font-bold text-[#800020] border-b pb-2 mb-6">
          Parent / Guardian Information
        </h3>

        <div className="grid grid-cols-2 gap-10">

          {/* Father's Details */}

          <div>

            <h4 className="text-xl font-semibold text-[#800020] mb-4">
              Father's Details
            </h4>

            <div className="space-y-4">

              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-semibold">{admission.father_name}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Occupation</p>
                <p className="font-semibold">{admission.father_occupation}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Mobile Number</p>
                <p className="font-semibold">{admission.father_mobile}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">WhatsApp Number</p>
                <p className="font-semibold">{admission.father_whatsapp}</p>
              </div>

            </div>

          </div>

          {/* Mother's Details */}

          <div>

            <h4 className="text-xl font-semibold text-[#800020] mb-4">
              Mother's Details
            </h4>

            <div className="space-y-4">

              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-semibold">{admission.mother_name}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Occupation</p>
                <p className="font-semibold">{admission.mother_occupation}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Mobile Number</p>
                <p className="font-semibold">{admission.mother_mobile}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">WhatsApp Number</p>
                <p className="font-semibold">{admission.mother_whatsapp}</p>
              </div>

            </div>

          </div>

        </div>

      </div>

            {/* Application Summary */}

      <div className="mb-10">

        <h3 className="text-2xl font-bold text-[#800020] border-b pb-2 mb-6">
          Application Summary
        </h3>

        <div className="grid grid-cols-2 gap-x-10 gap-y-6">

          <div>
            <p className="text-sm text-gray-500">Application ID</p>
            <p className="font-semibold">#{admission.id}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Application Status</p>
            <p className="font-semibold">{admission.status}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Submitted On</p>
            <p className="font-semibold">
              {admission.created_at
                ? new Date(admission.created_at).toLocaleDateString()
                : "N/A"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Academic Session</p>
            <p className="font-semibold">2026–2027</p>
          </div>

        </div>

      </div>

      {/* Declaration */}

      <div className="border rounded-xl p-6 mb-10">

        <h3 className="text-xl font-bold text-[#800020] mb-4">
          Declaration
        </h3>

        <p className="text-sm leading-7 text-justify text-gray-700">
          I hereby declare that all the information provided in this
          admission application is true and correct to the best of my
          knowledge. I understand that if any information is found to be
          false or misleading, the school reserves the right to cancel
          the admission at any stage.
        </p>

      </div>

      {/* Signatures */}

      <div className="grid grid-cols-3 gap-10 mt-16 text-center">

        <div>
          <div className="border-t border-black pt-2">
            Parent / Guardian Signature
          </div>
        </div>

        <div>
          <div className="border-t border-black pt-2">
            Admission In-charge
          </div>
        </div>

        <div>
          <div className="border-t border-black pt-2">
            Principal's Signature
          </div>
        </div>

      </div>

      {/* School Seal */}

      <div className="flex justify-end mt-16">

        <div className="w-40 h-40 border-2 border-dashed rounded-full flex items-center justify-center text-center text-gray-500 text-sm">
          Official School Seal
        </div>

      </div>
            {/* Footer */}

      <div className="mt-12 border-t pt-6 text-center text-gray-600 text-sm">

        <p className="font-semibold">
          Sunshine Model School
        </p>

        <p>
          Hatipotha, Alipurduar, West Bengal
        </p>

        <p>
          Phone: +91 96356 50048 | Email: info@sunshinemodelschool.in
        </p>

        <p className="mt-3">
          This is a computer-generated admission application.
        </p>

      </div>

    </div>
  );
}