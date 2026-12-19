"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import { schoolInfo } from "../lib/SchoolData";

const CLASSES = ["Nur", "LKG", "UKG", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

const DOCUMENT_OPTIONS = [
  "Attested copy of Student's Birth Certificate",
  "Self-attested copy of Student's Aadhaar Card",
  "Self-attested copies of Parents' Aadhaar Cards",
  "Previous School Report Card / Marksheet (if applicable)",
  "Original Transfer Certificate (TC) from previous school",
  "Three (3) recent passport-sized coloured photographs",
];

export default function AdmissionForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [diagnosticStatus, setDiagnosticStatus] = useState("");
  const [sameAsPresent, setSameAsPresent] = useState(false);

  const [formData, setFormData] = useState({
    // Section 1: Student Information
    student_name: "",
    date_of_birth: "",
    age_years: "",
    age_months: "",
    gender: "",
    applying_class: "",
    blood_group: "",
    aadhar_number: "",
    mother_tongue: "",
    nationality: "Indian",
    religion: "",
    caste: "",
    identification_mark: "",
    previous_school: "",
    previous_class_result: "",

    // Section 2: Residential & Contact Information
    address: "",
    permanent_address: "",
    primary_contact: "",
    whatsapp_number: "",
    email: "",
    emergency_contact_name: "",
    emergency_phone_relation: "",
    distance_km: "",
    mode_of_transport: "",

    // Section 3.1: Father's Details
    father_name: "",
    father_occupation: "",
    father_qualification: "",
    father_mobile: "",
    father_whatsapp: "",
    father_aadhar: "",

    // Section 3.2: Mother's Details
    mother_name: "",
    mother_occupation: "",
    mother_qualification: "",
    mother_mobile: "",
    mother_whatsapp: "",
    mother_aadhar: "",

    // Section 3.3: Legal Guardian's Details
    guardian_name: "",
    guardian_relation: "",
    guardian_contact: "",
    guardian_address: "",

    // Section 4: Documents Attached
    documents_attached: [] as string[],

    // Section 5: Declaration
    declaration_date: new Date().toISOString().split("T")[0],
    declaration_place: "Hatipotha Bazaar",
    declaration_accepted: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "address" && sameAsPresent) {
        updated.permanent_address = value;
      }
      return updated;
    });
    if (error) setError("");
  };

  const handleDocumentToggle = (doc: string) => {
    setFormData((prev) => {
      const exists = prev.documents_attached.includes(doc);
      return {
        ...prev,
        documents_attached: exists
          ? prev.documents_attached.filter((d) => d !== doc)
          : [...prev.documents_attached, doc],
      };
    });
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;

    setDiagnosticStatus("Submit button clicked");
    setError("");

    setDiagnosticStatus("Form validation started");
    if (!formData.student_name.trim()) {
      setError("Validation failed: 1.1 Full Name of Student is required.");
      return;
    }
    if (!formData.date_of_birth) {
      setError("Validation failed: 1.2 Date of Birth is required.");
      return;
    }
    if (!formData.gender) {
      setError("Validation failed: 1.4 Gender is required.");
      return;
    }
    if (!formData.applying_class) {
      setError("Validation failed: 1.5 Class Applying For is required.");
      return;
    }
    if (!formData.address.trim()) {
      setError("Validation failed: 2.1 Present Residential Address is required.");
      return;
    }
    if (!formData.primary_contact.trim()) {
      setError("Validation failed: 2.3 Primary Contact No. is required.");
      return;
    }
    if (!formData.father_name.trim() || !formData.father_mobile.trim()) {
      setError("Validation failed: 3.1 Father's Full Name and Mobile Number are required.");
      return;
    }
    if (!formData.mother_name.trim() || !formData.mother_mobile.trim()) {
      setError("Validation failed: 3.2 Mother's Full Name and Mobile Number are required.");
      return;
    }
    if (!formData.declaration_accepted) {
      setError("Validation failed: Please accept the Parent / Guardian Declaration before submitting.");
      return;
    }

    setLoading(true);
    setDiagnosticStatus("Sending application to database");

    const extraDetails = [
      formData.age_years || formData.age_months
        ? `Age (31-03-2026): ${formData.age_years || 0} Years ${formData.age_months || 0} Months`
        : "",
      formData.blood_group ? `Blood Group: ${formData.blood_group}` : "",
      formData.previous_class_result ? `Previous Class & Result: ${formData.previous_class_result}` : "",
      formData.permanent_address ? `Permanent Address: ${formData.permanent_address}` : "",
      formData.primary_contact ? `Primary Contact: ${formData.primary_contact}` : "",
      formData.whatsapp_number ? `WhatsApp: ${formData.whatsapp_number}` : "",
      formData.emergency_contact_name ? `Emergency Contact: ${formData.emergency_contact_name}` : "",
      formData.emergency_phone_relation ? `Emergency Phone & Relation: ${formData.emergency_phone_relation}` : "",
      formData.distance_km ? `Distance from School: ${formData.distance_km} km` : "",
      formData.mode_of_transport ? `Mode of Transport: ${formData.mode_of_transport}` : "",
      formData.father_qualification ? `Father Qualification: ${formData.father_qualification}` : "",
      formData.father_aadhar ? `Father Aadhaar: ${formData.father_aadhar}` : "",
      formData.mother_qualification ? `Mother Qualification: ${formData.mother_qualification}` : "",
      formData.mother_aadhar ? `Mother Aadhaar: ${formData.mother_aadhar}` : "",
      formData.guardian_name ? `Legal Guardian: ${formData.guardian_name} (${formData.guardian_relation}), ${formData.guardian_contact}, ${formData.guardian_address}` : "",
      formData.documents_attached.length > 0 ? `Documents Enclosed: ${formData.documents_attached.join("; ")}` : "",
      `Declaration Accepted on ${formData.declaration_date} at ${formData.declaration_place}`,
    ]
      .filter(Boolean)
      .join(" | ");

    const combinedAddress = [
      formData.address.trim(),
      formData.email.trim() ? `Email: ${formData.email.trim()}` : "",
      extraDetails,
    ]
      .filter(Boolean)
      .join(" | ");

    const payload = {
      student_name: formData.student_name.trim().toUpperCase(),
      date_of_birth: formData.date_of_birth,
      gender: formData.gender,
      aadhar_number: formData.aadhar_number.trim(),
      mother_tongue: formData.mother_tongue.trim(),
      religion: formData.religion.trim(),
      caste: formData.caste,
      nationality: formData.nationality,
      identification_mark: formData.identification_mark.trim(),
      previous_school: formData.previous_school.trim(),
      address: combinedAddress,
      applying_class: formData.applying_class,
      father_name: formData.father_name.trim(),
      father_occupation: formData.father_occupation.trim(),
      father_mobile: formData.father_mobile.trim() || formData.primary_contact.trim(),
      father_whatsapp: formData.father_whatsapp.trim() || formData.whatsapp_number.trim(),
      mother_name: formData.mother_name.trim(),
      mother_occupation: formData.mother_occupation.trim(),
      mother_mobile: formData.mother_mobile.trim(),
      mother_whatsapp: formData.mother_whatsapp.trim(),
      status: "Pending",
    };

    try {
      const { data, error: dbError } = await supabase
        .from("admission")
        .insert([payload])
        .select()
        .single();

      setDiagnosticStatus("Database response received");

      if (dbError) {
        console.error("Admission submission error:", {
          code: dbError.code,
          message: dbError.message,
          details: dbError.details,
          hint: dbError.hint,
        });
        setError(
          `Submission failed [${dbError.code || "ERROR"}]: ${dbError.message}${
            dbError.details ? ` (${dbError.details})` : ""
          }`
        );
        return;
      }

      if (!data?.id) {
        setError("Submission did not return a confirmation ID. Please try again.");
        return;
      }

      setDiagnosticStatus("Submission successful");
      router.push(`/admissions/success?id=${data.id}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unexpected network or runtime error.";
      console.error("Admission submission exception:", msg);
      setError(`Submission error: ${msg}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="admission-form" className="mb-20">
      <div className="bg-white rounded-xl shadow-md border border-[#E2DDD5] p-5 sm:p-10">
        {/* Formal School Application Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-6 mb-6 border-b-2 border-[#741C32] text-center sm:text-left">
          <div className="relative w-20 h-20 flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Sunshine Model School Logo"
              width={80}
              height={80}
              className="w-full h-full object-contain rounded-full"
              priority
            />
          </div>
          <div className="flex-grow">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#741C32] tracking-tight">
              {schoolInfo.name}
            </h2>
            <p className="text-xs sm:text-sm text-[#54626A] mt-1">
              Learning for Enlightenment • Established 2000
            </p>
            <p className="text-xs text-[#54626A] mt-0.5">
              Hatipotha Bazaar, Alipurduar, West Bengal – 736201 | Phone: +91 96356 50048
            </p>
          </div>
          <div className="bg-[#741C32] text-white px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider">
            Admission Application Form (2026–2027)
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-8">
          {diagnosticStatus && (
            <div className="p-3 bg-[#234A78]/10 border border-[#234A78]/30 text-[#234A78] text-xs font-semibold rounded">
              Diagnostic Status: {diagnosticStatus}
            </div>
          )}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
              {error}
            </div>
          )}
          {/* SECTION 1: STUDENT INFORMATION */}
          <div className="border border-[#E2DDD5] rounded-lg overflow-hidden">
            <div className="bg-[#741C32] text-white px-5 py-3 font-serif font-bold text-base tracking-wide">
              1. STUDENT INFORMATION
            </div>
            <div className="p-5 sm:p-6 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                  1.1 Full Name of Student (in CAPITAL Letters) *
                </label>
                <input
                  type="text"
                  name="student_name"
                  required
                  value={formData.student_name}
                  onChange={handleChange}
                  placeholder="ENTER STUDENT'S FULL NAME"
                  className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm uppercase focus:outline-none focus:border-[#741C32]"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.2 Date of Birth *
                  </label>
                  <input
                    type="date"
                    name="date_of_birth"
                    required
                    value={formData.date_of_birth}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.3 Age as on 31-03-2026
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      name="age_years"
                      min="0"
                      max="20"
                      placeholder="Years"
                      value={formData.age_years}
                      onChange={handleChange}
                      className="w-1/2 border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                    />
                    <input
                      type="number"
                      name="age_months"
                      min="0"
                      max="11"
                      placeholder="Months"
                      value={formData.age_months}
                      onChange={handleChange}
                      className="w-1/2 border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.4 Gender *
                  </label>
                  <select
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.5 Class Applying For *
                  </label>
                  <select
                    name="applying_class"
                    required
                    value={formData.applying_class}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  >
                    <option value="">Select Class</option>
                    {CLASSES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.6 Blood Group
                  </label>
                  <input
                    type="text"
                    name="blood_group"
                    placeholder="e.g. O+, A+, B+"
                    value={formData.blood_group}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.7 Student Aadhaar Card Number (12 Digits)
                  </label>
                  <input
                    type="text"
                    name="aadhar_number"
                    maxLength={14}
                    placeholder="XXXX-XXXX-XXXX"
                    value={formData.aadhar_number}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.8 Mother Tongue
                  </label>
                  <input
                    type="text"
                    name="mother_tongue"
                    value={formData.mother_tongue}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.9 Nationality
                  </label>
                  <select
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  >
                    <option value="Indian">Indian</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.10 Religion
                  </label>
                  <input
                    type="text"
                    name="religion"
                    value={formData.religion}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.11 Category / Caste
                  </label>
                  <select
                    name="caste"
                    value={formData.caste}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  >
                    <option value="">Select Category</option>
                    <option value="Gen">Gen</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="OBC">OBC</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                  1.12 Visible Identification Mark of Student
                </label>
                <input
                  type="text"
                  name="identification_mark"
                  value={formData.identification_mark}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.13 Previous School Name & Address (if attended)
                  </label>
                  <input
                    type="text"
                    name="previous_school"
                    value={formData.previous_school}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    1.14 Previous Class & Result
                  </label>
                  <input
                    type="text"
                    name="previous_class_result"
                    value={formData.previous_class_result}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: RESIDENTIAL & CONTACT INFORMATION */}
          <div className="border border-[#E2DDD5] rounded-lg overflow-hidden">
            <div className="bg-[#741C32] text-white px-5 py-3 font-serif font-bold text-base tracking-wide">
              2. RESIDENTIAL & CONTACT INFORMATION
            </div>
            <div className="p-5 sm:p-6 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                  2.1 Present Residential Address (House No. / Village, Post Office, Police Station, District, State & PIN Code) *
                </label>
                <textarea
                  name="address"
                  required
                  rows={2}
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider">
                    2.2 Permanent Address
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs text-[#234A78] font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sameAsPresent}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setSameAsPresent(checked);
                        if (checked) {
                          setFormData((prev) => ({ ...prev, permanent_address: prev.address }));
                        }
                      }}
                      className="rounded border-gray-300 text-[#741C32] focus:ring-[#741C32]"
                    />
                    Same as Present Address
                  </label>
                </div>
                <textarea
                  name="permanent_address"
                  rows={2}
                  value={formData.permanent_address}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    2.3 Primary Contact No. *
                  </label>
                  <input
                    type="tel"
                    name="primary_contact"
                    required
                    value={formData.primary_contact}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    2.4 WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    name="whatsapp_number"
                    value={formData.whatsapp_number}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    2.5 Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    2.6 Emergency Contact Person Name
                  </label>
                  <input
                    type="text"
                    name="emergency_contact_name"
                    value={formData.emergency_contact_name}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    2.7 Emergency Phone & Relationship
                  </label>
                  <input
                    type="text"
                    name="emergency_phone_relation"
                    value={formData.emergency_phone_relation}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    2.8 Distance from School (km)
                  </label>
                  <input
                    type="text"
                    name="distance_km"
                    placeholder="Approx. km"
                    value={formData.distance_km}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#263238] uppercase tracking-wider mb-1.5">
                    2.9 Mode of Transport
                  </label>
                  <select
                    name="mode_of_transport"
                    value={formData.mode_of_transport}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#741C32]"
                  >
                    <option value="">Select Mode</option>
                    <option value="School Bus">School Bus</option>
                    <option value="Private Vehicle">Private Vehicle</option>
                    <option value="Walking">Walking</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: PARENT & GUARDIAN INFORMATION */}
          <div className="border border-[#E2DDD5] rounded-lg overflow-hidden">
            <div className="bg-[#741C32] text-white px-5 py-3 font-serif font-bold text-base tracking-wide">
              3. PARENT & GUARDIAN INFORMATION
            </div>
            <div className="p-5 sm:p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* 3.1 Father's Details */}
                <div className="border border-[#E2DDD5] rounded p-4 space-y-3 bg-[#F5F3F0]/40">
                  <h3 className="font-serif font-bold text-sm text-[#741C32] border-b border-[#E2DDD5] pb-2">
                    3.1 FATHER&apos;S DETAILS
                  </h3>
                  <input type="text" name="father_name" required placeholder="Full Name *" value={formData.father_name} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="text" name="father_occupation" placeholder="Occupation / Designation" value={formData.father_occupation} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="text" name="father_qualification" placeholder="Educational Qualification" value={formData.father_qualification} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="tel" name="father_mobile" required placeholder="Mobile Number *" value={formData.father_mobile} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="tel" name="father_whatsapp" placeholder="WhatsApp / Alt. Number" value={formData.father_whatsapp} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="text" name="father_aadhar" placeholder="Aadhaar Card Number" value={formData.father_aadhar} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                </div>

                {/* 3.2 Mother's Details */}
                <div className="border border-[#E2DDD5] rounded p-4 space-y-3 bg-[#F5F3F0]/40">
                  <h3 className="font-serif font-bold text-sm text-[#741C32] border-b border-[#E2DDD5] pb-2">
                    3.2 MOTHER&apos;S DETAILS
                  </h3>
                  <input type="text" name="mother_name" required placeholder="Full Name *" value={formData.mother_name} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="text" name="mother_occupation" placeholder="Occupation / Designation" value={formData.mother_occupation} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="text" name="mother_qualification" placeholder="Educational Qualification" value={formData.mother_qualification} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="tel" name="mother_mobile" required placeholder="Mobile Number *" value={formData.mother_mobile} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="tel" name="mother_whatsapp" placeholder="WhatsApp / Alt. Number" value={formData.mother_whatsapp} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="text" name="mother_aadhar" placeholder="Aadhaar Card Number" value={formData.mother_aadhar} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                </div>
              </div>

              {/* 3.3 Legal Guardian's Details */}
              <div className="border border-[#E2DDD5] rounded p-4 space-y-3 bg-[#F5F3F0]/40">
                <h3 className="font-serif font-bold text-sm text-[#741C32] border-b border-[#E2DDD5] pb-2">
                  3.3 LEGAL GUARDIAN&apos;S DETAILS (To be completed only if student is not staying with parents)
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input type="text" name="guardian_name" placeholder="Guardian Full Name" value={formData.guardian_name} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="text" name="guardian_relation" placeholder="Relationship with Student" value={formData.guardian_relation} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="tel" name="guardian_contact" placeholder="Contact Number" value={formData.guardian_contact} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                  <input type="text" name="guardian_address" placeholder="Residential Address" value={formData.guardian_address} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white" />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: DOCUMENTS REQUIRED TO BE ATTACHED */}
          <div className="border border-[#E2DDD5] rounded-lg overflow-hidden">
            <div className="bg-[#741C32] text-white px-5 py-3 font-serif font-bold text-base tracking-wide">
              4. DOCUMENTS REQUIRED TO BE ATTACHED (TICK ENCLOSED COPIES)
            </div>
            <div className="p-5 sm:p-6 grid sm:grid-cols-2 gap-3">
              {DOCUMENT_OPTIONS.map((doc) => (
                <label key={doc} className="flex items-start gap-2.5 text-sm text-[#263238] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.documents_attached.includes(doc)}
                    onChange={() => handleDocumentToggle(doc)}
                    className="mt-1 rounded border-gray-300 text-[#741C32] focus:ring-[#741C32]"
                  />
                  <span>{doc}</span>
                </label>
              ))}
            </div>
          </div>

          {/* SECTION 5: DECLARATION BY PARENT / GUARDIAN */}
          <div className="border border-[#E2DDD5] rounded-lg overflow-hidden">
            <div className="bg-[#741C32] text-white px-5 py-3 font-serif font-bold text-base tracking-wide">
              5. DECLARATION BY PARENT / GUARDIAN
            </div>
            <div className="p-5 sm:p-6 space-y-4 text-sm text-[#263238]">
              <ol className="list-decimal pl-5 space-y-2 leading-relaxed">
                <li>I hereby solemnly declare that all particulars furnished by me in this application form are true, complete and correct to the best of my knowledge and belief.</li>
                <li>I understand that if any information or document submitted is found to be false, incorrect or misleading at any stage, the admission of my ward will be cancelled immediately without any claim or refund.</li>
                <li>I agree to abide by the rules, regulations, code of conduct, and disciplinary policies of Sunshine Model School as in force from time to time.</li>
                <li>I undertake to ensure that my ward attends school regularly in proper uniform and adheres to the school&apos;s standards of discipline and moral values.</li>
              </ol>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Date</label>
                  <input type="date" name="declaration_date" value={formData.declaration_date} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1">Place</label>
                  <input type="text" name="declaration_place" value={formData.declaration_place} onChange={handleChange} className="w-full border border-gray-300 rounded px-3 py-2 text-sm" />
                </div>
              </div>

              <label className="flex items-start gap-2.5 pt-2 font-medium text-[#741C32] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.declaration_accepted}
                  onChange={(e) => setFormData((prev) => ({ ...prev, declaration_accepted: e.target.checked }))}
                  className="mt-1 rounded border-gray-300 text-[#741C32] focus:ring-[#741C32]"
                />
                <span>I confirm and accept the above declaration on behalf of the student. *</span>
              </label>
            </div>
          </div>

          {/* SECTION 6: FOR OFFICE USE ONLY */}
          <div className="border border-[#E2DDD5] rounded-lg overflow-hidden bg-[#F5F3F0]/60">
            <div className="bg-[#234A78] text-white px-5 py-3 font-serif font-bold text-base tracking-wide">
              6. FOR OFFICE USE ONLY (TO BE FILLED BY SCHOOL ADMINISTRATION)
            </div>
            <div className="p-5 sm:p-6 text-xs text-[#54626A] grid sm:grid-cols-3 gap-4">
              <div>Application Received Date: ________________</div>
              <div>Admission Status: [ ] Granted [ ] Rejected [ ] Pending</div>
              <div>Class Admitted To: ________________</div>
              <div>Section / Roll No.: ________________</div>
              <div>Fee Receipt No.: ________________</div>
              <div>Verified By: ________________</div>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
              {error}
            </div>
          )}

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-10 py-3.5 bg-[#741C32] hover:bg-[#581324] text-white font-semibold text-sm uppercase tracking-wider rounded transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Submitting Application..." : "Submit Admission Application"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
