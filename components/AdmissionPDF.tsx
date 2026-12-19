"use client";

interface AdmissionPDFProps {
  admission: Record<string, any>;
  containerId?: string;
}

function parseAdmissionDetails(rawAddress: string | null | undefined) {
  if (!rawAddress) {
    return { presentAddress: "", extras: {} as Record<string, string> };
  }
  const parts = rawAddress.split(" | ");
  const presentAddress = parts[0] || "";
  const extras: Record<string, string> = {};

  for (let i = 1; i < parts.length; i++) {
    const part = parts[i];
    const colonIdx = part.indexOf(":");
    if (colonIdx > 0) {
      const key = part.slice(0, colonIdx).trim();
      const val = part.slice(colonIdx + 1).trim();
      extras[key] = val;
    } else if (part.startsWith("Declaration Accepted")) {
      extras["Declaration"] = part;
    }
  }
  return { presentAddress, extras };
}

const CLASSES = ["Nur", "LKG", "UKG", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const DOCUMENTS = [
  "Attested copy of Student's Birth Certificate",
  "Self-attested copy of Student's Aadhaar Card",
  "Self-attested copies of Parents' Aadhaar Cards",
  "Previous School Report Card / Marksheet (if applicable)",
  "Original Transfer Certificate (TC) from previous school",
  "Three (3) recent passport-sized coloured photographs",
];

function CheckBox({ checked, label }: { checked: boolean; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 mr-3 text-[11px]">
      <span className="inline-flex items-center justify-center w-3.5 h-3.5 border border-gray-700 text-[9px] font-bold leading-none">
        {checked ? "✓" : ""}
      </span>
      <span>{label}</span>
    </span>
  );
}

export default function AdmissionPDF({
  admission,
  containerId = "admission-pdf",
}: AdmissionPDFProps) {
  const { presentAddress, extras } = parseAdmissionDetails(admission?.address);
  const docsEnclosed = extras["Documents Enclosed"] || "";
  const createdDate = admission?.created_at
    ? new Date(admission.created_at).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "";

  return (
    <div id={containerId} className="bg-white w-[794px] mx-auto text-[#1C252A] font-sans text-[11px] leading-snug">
      {/* ==================== PAGE 1 ==================== */}
      <div className="p-7 border border-[#741C32] mb-6 print:mb-0 print:break-after-page">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-3 border-b-2 border-[#741C32]">
          <div className="flex items-center gap-3.5">
            <img
              src="/logo.png"
              alt="Sunshine Model School Logo"
              className="w-16 h-16 object-contain rounded-full flex-shrink-0"
            />
            <div>
              <h1 className="font-serif text-2xl font-bold text-[#741C32] tracking-tight leading-none">
                SUNSHINE MODEL SCHOOL
              </h1>
              <p className="text-[11px] font-semibold text-[#234A78] mt-1">
                Learning for Enlightenment • Established 2000
              </p>
              <p className="text-[10px] text-gray-600 mt-0.5">
                Hatipotha Bazaar, Alipurduar, West Bengal – 736201
              </p>
              <p className="text-[10px] text-gray-600">
                Phone: +91 96356 50048 | Email: bssms2000@gmail.com
              </p>
            </div>
          </div>

          <div className="w-24 h-28 border border-dashed border-gray-500 flex items-center justify-center text-center text-[9px] text-gray-500 p-1 flex-shrink-0">
            AFFIX RECENT PASSPORT SIZE COLOUR PHOTO (Self-Attested)
          </div>
        </div>

        {/* Title Bar */}
        <div className="bg-[#741C32] text-white text-center font-serif font-bold text-sm py-1.5 mt-3 tracking-wider uppercase">
          ADMISSION APPLICATION FORM
        </div>
        <div className="flex justify-between text-[11px] py-2 px-1 border-b border-gray-300 font-medium">
          <span>Academic Session: <strong>2026 – 2027</strong></span>
          <span>Form No.: <strong>SSMS-{admission?.id || "____"}</strong></span>
          <span>Date: <strong>{createdDate || "____/____/2026"}</strong></span>
        </div>

        {/* 1. STUDENT INFORMATION */}
        <div className="mt-3">
          <div className="bg-[#741C32] text-white font-serif font-bold text-xs px-3 py-1 uppercase tracking-wide">
            1. STUDENT INFORMATION
          </div>
          <div className="border border-gray-300 divide-y divide-gray-200">
            <div className="p-2">
              <span className="font-semibold text-[#741C32]">1.1 Full Name of Student (in CAPITAL Letters): </span>
              <span className="font-bold uppercase">{admission?.student_name || "—"}</span>
            </div>

            <div className="grid grid-cols-3 divide-x divide-gray-200">
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block">1.2 Date of Birth:</span>
                <span>{admission?.date_of_birth || "—"}</span>
              </div>
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block">1.3 Age as on 31-03-2026:</span>
                <span>{extras["Age (31-03-2026)"] || "____ Years ____ Months"}</span>
              </div>
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block mb-1">1.4 Gender:</span>
                <CheckBox checked={admission?.gender === "Male"} label="Male" />
                <CheckBox checked={admission?.gender === "Female"} label="Female" />
                <CheckBox checked={admission?.gender === "Other"} label="Other" />
              </div>
            </div>

            <div className="grid grid-cols-4 divide-x divide-gray-200">
              <div className="col-span-3 p-2">
                <span className="font-semibold text-[#741C32] block mb-1">1.5 Class Applying For:</span>
                <div className="flex flex-wrap gap-y-1">
                  {CLASSES.map((c) => (
                    <CheckBox key={c} checked={admission?.applying_class === c} label={c} />
                  ))}
                </div>
              </div>
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block">1.6 Blood Group:</span>
                <span>{extras["Blood Group"] || "—"}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-gray-200">
              <div className="p-2">
                <span className="font-semibold text-[#741C32]">1.7 Student Aadhaar Card Number: </span>
                <span>{admission?.aadhar_number || "—"}</span>
              </div>
              <div className="p-2">
                <span className="font-semibold text-[#741C32]">1.8 Mother Tongue: </span>
                <span>{admission?.mother_tongue || "—"}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-gray-200">
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block mb-1">1.9 Nationality:</span>
                <CheckBox checked={admission?.nationality === "Indian"} label="Indian" />
                <CheckBox checked={Boolean(admission?.nationality && admission?.nationality !== "Indian")} label="Other" />
              </div>
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block">1.10 Religion:</span>
                <span>{admission?.religion || "—"}</span>
              </div>
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block mb-1">1.11 Category / Caste:</span>
                {["Gen", "SC", "ST", "OBC"].map((cat) => (
                  <CheckBox key={cat} checked={admission?.caste === cat} label={cat} />
                ))}
              </div>
            </div>

            <div className="p-2">
              <span className="font-semibold text-[#741C32]">1.12 Visible Identification Mark of Student: </span>
              <span>{admission?.identification_mark || "—"}</span>
            </div>

            <div className="grid grid-cols-2 divide-x divide-gray-200">
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block">1.13 Previous School Name & Address:</span>
                <span>{admission?.previous_school || "—"}</span>
              </div>
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block">1.14 Previous Class & Result:</span>
                <span>{extras["Previous Class & Result"] || "—"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. RESIDENTIAL & CONTACT INFORMATION */}
        <div className="mt-4">
          <div className="bg-[#741C32] text-white font-serif font-bold text-xs px-3 py-1 uppercase tracking-wide">
            2. RESIDENTIAL & CONTACT INFORMATION
          </div>
          <div className="border border-gray-300 divide-y divide-gray-200">
            <div className="p-2">
              <span className="font-semibold text-[#741C32] block">2.1 Present Residential Address:</span>
              <span>{presentAddress || "—"}</span>
            </div>
            <div className="p-2">
              <span className="font-semibold text-[#741C32] block">2.2 Permanent Address:</span>
              <span>{extras["Permanent Address"] || presentAddress || "—"}</span>
            </div>
            <div className="grid grid-cols-3 divide-x divide-gray-200">
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block">2.3 Primary Contact No.:</span>
                <span>{extras["Primary Contact"] || admission?.father_mobile || "—"}</span>
              </div>
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block">2.4 WhatsApp Number:</span>
                <span>{extras["WhatsApp"] || admission?.father_whatsapp || "—"}</span>
              </div>
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block">2.5 Email Address:</span>
                <span className="break-all">{extras["Email"] || "—"}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 divide-x divide-gray-200">
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block">2.6 Emergency Contact Person Name:</span>
                <span>{extras["Emergency Contact"] || "—"}</span>
              </div>
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block">2.7 Emergency Phone & Relationship:</span>
                <span>{extras["Emergency Phone & Relation"] || "—"}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 divide-x divide-gray-200">
              <div className="p-2">
                <span className="font-semibold text-[#741C32]">2.8 Distance from School: </span>
                <span>{extras["Distance from School"] || "—"}</span>
              </div>
              <div className="p-2">
                <span className="font-semibold text-[#741C32] block mb-1">2.9 Mode of Transport:</span>
                {["School Bus", "Private Vehicle", "Walking"].map((m) => (
                  <CheckBox key={m} checked={extras["Mode of Transport"] === m} label={m} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-gray-300 flex justify-between text-[10px] text-gray-500">
          <span>Sunshine Model School • Admission Application Form (Session 2026–2027)</span>
          <span>Page 1 of 2</span>
        </div>
      </div>

      {/* ==================== PAGE 2 ==================== */}
      <div className="p-7 border border-[#741C32]">
        <div className="bg-[#741C32] text-white text-center font-serif font-bold text-xs py-1.5 uppercase tracking-wider mb-3">
          SUNSHINE MODEL SCHOOL — ADMISSION APPLICATION FORM (SESSION 2026–2027)
        </div>

        {/* 3. PARENT & GUARDIAN INFORMATION */}
        <div>
          <div className="bg-[#741C32] text-white font-serif font-bold text-xs px-3 py-1 uppercase tracking-wide">
            3. PARENT & GUARDIAN INFORMATION
          </div>
          <div className="grid grid-cols-2 border border-gray-300 divide-x divide-gray-300">
            <div className="p-3 space-y-1.5">
              <h3 className="font-bold text-[#741C32] border-b border-gray-200 pb-1">3.1 FATHER&apos;S DETAILS</h3>
              <p><strong>Full Name:</strong> {admission?.father_name || "—"}</p>
              <p><strong>Occupation / Designation:</strong> {admission?.father_occupation || "—"}</p>
              <p><strong>Educational Qualification:</strong> {extras["Father Qualification"] || "—"}</p>
              <p><strong>Mobile Number:</strong> {admission?.father_mobile || "—"}</p>
              <p><strong>WhatsApp / Alt. Number:</strong> {admission?.father_whatsapp || "—"}</p>
              <p><strong>Aadhaar Card Number:</strong> {extras["Father Aadhaar"] || "—"}</p>
            </div>
            <div className="p-3 space-y-1.5">
              <h3 className="font-bold text-[#741C32] border-b border-gray-200 pb-1">3.2 MOTHER&apos;S DETAILS</h3>
              <p><strong>Full Name:</strong> {admission?.mother_name || "—"}</p>
              <p><strong>Occupation / Designation:</strong> {admission?.mother_occupation || "—"}</p>
              <p><strong>Educational Qualification:</strong> {extras["Mother Qualification"] || "—"}</p>
              <p><strong>Mobile Number:</strong> {admission?.mother_mobile || "—"}</p>
              <p><strong>WhatsApp / Alt. Number:</strong> {admission?.mother_whatsapp || "—"}</p>
              <p><strong>Aadhaar Card Number:</strong> {extras["Mother Aadhaar"] || "—"}</p>
            </div>
          </div>
          <div className="border-x border-b border-gray-300 p-2.5">
            <span className="font-bold text-[#741C32]">3.3 LEGAL GUARDIAN&apos;S DETAILS: </span>
            <span>{extras["Legal Guardian"] || "N/A (Staying with Parents)"}</span>
          </div>
        </div>

        {/* 4. DOCUMENTS REQUIRED */}
        <div className="mt-4">
          <div className="bg-[#741C32] text-white font-serif font-bold text-xs px-3 py-1 uppercase tracking-wide">
            4. DOCUMENTS REQUIRED TO BE ATTACHED (TICK ENCLOSED COPIES)
          </div>
          <div className="border border-gray-300 p-3 grid grid-cols-2 gap-2">
            {DOCUMENTS.map((doc) => (
              <CheckBox key={doc} checked={docsEnclosed.includes(doc)} label={doc} />
            ))}
          </div>
        </div>

        {/* 5. DECLARATION BY PARENT / GUARDIAN */}
        <div className="mt-4">
          <div className="bg-[#741C32] text-white font-serif font-bold text-xs px-3 py-1 uppercase tracking-wide">
            5. DECLARATION BY PARENT / GUARDIAN
          </div>
          <div className="border border-gray-300 p-3 space-y-1.5 text-[10.5px]">
            <ol className="list-decimal pl-4 space-y-1">
              <li>I hereby solemnly declare that all particulars furnished by me in this application form are true, complete and correct to the best of my knowledge and belief.</li>
              <li>I understand that if any information or document submitted is found to be false, incorrect or misleading at any stage, the admission of my ward will be cancelled immediately without any claim or refund.</li>
              <li>I agree to abide by the rules, regulations, code of conduct, and disciplinary policies of Sunshine Model School as in force from time to time.</li>
              <li>I undertake to ensure that my ward attends school regularly in proper uniform and adheres to the school&apos;s standards of discipline and moral values.</li>
            </ol>
            <div className="grid grid-cols-4 gap-3 pt-6 text-[10px] font-semibold">
              <div>Date: {createdDate || "____/____/2026"}</div>
              <div>Place: Hatipotha Bazaar</div>
              <div className="border-t border-gray-500 pt-1 text-center">Signature of Mother</div>
              <div className="border-t border-gray-500 pt-1 text-center">Signature of Father / Guardian</div>
            </div>
          </div>
        </div>

        {/* 6. FOR OFFICE USE ONLY */}
        <div className="mt-4">
          <div className="bg-[#234A78] text-white font-serif font-bold text-xs px-3 py-1 uppercase tracking-wide">
            6. FOR OFFICE USE ONLY (TO BE FILLED BY SCHOOL ADMINISTRATION)
          </div>
          <div className="border border-gray-300 p-3 flex justify-between gap-4">
            <div className="flex-grow space-y-2 text-[10.5px]">
              <div className="flex flex-wrap gap-4">
                <span>Application Received Date: <strong>{createdDate}</strong></span>
                <span>
                  Admission Status:{" "}
                  <CheckBox checked={admission?.status === "Approved"} label="Granted" />
                  <CheckBox checked={admission?.status === "Rejected"} label="Rejected" />
                  <CheckBox checked={!admission?.status || admission?.status === "Pending"} label="Pending" />
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <span>Class Admitted To: _______</span>
                <span>Section: _______</span>
                <span>Roll No.: _______</span>
                <span>Scholar / Reg. No.: _______</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span>Fee Receipt No.: _______</span>
                <span>Date of Admission: _______</span>
                <span>Verified By: _______</span>
              </div>
              <div className="grid grid-cols-2 gap-8 pt-6 text-center font-semibold">
                <div className="border-t border-gray-500 pt-1">Signature of Admission In-Charge</div>
                <div className="border-t border-gray-500 pt-1">Signature of Principal</div>
              </div>
            </div>
            <div className="w-28 flex-shrink-0 border border-gray-300 p-2 text-center flex flex-col items-center justify-center">
              <span className="text-[8px] font-bold uppercase text-[#741C32] mb-1">Official School Seal</span>
              <img src="/logo.png" alt="School Seal" className="w-12 h-12 object-contain rounded-full" />
              <span className="text-[8px] font-semibold mt-1">Sunshine Model School</span>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-gray-300 flex justify-between text-[10px] text-gray-500">
          <span>Sunshine Model School • Hatipotha Bazaar, Alipurduar, West Bengal – 736201</span>
          <span>Page 2 of 2</span>
        </div>
      </div>
    </div>
  );
}
