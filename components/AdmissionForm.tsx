"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import { schoolInfo } from "../lib/SchoolData";

export default function AdmissionForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    student_name: "",
    date_of_birth: "",
    gender: "",
    aadhar_number: "",
    mother_tongue: "",
    religion: "",
    caste: "",
    nationality: "",
    identification_mark: "",
    previous_school: "",
    address: "",
    applying_class: "",
    email: "",
    additional_info: "",

    father_name: "",
    father_occupation: "",
    father_mobile: "",
    father_whatsapp: "",

    mother_name: "",
    mother_occupation: "",
    mother_mobile: "",
    mother_whatsapp: "",

    status: "Pending",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    const { data, error: dbError } = await supabase
      .from("admission")
      .insert([formData])
      .select()
      .single();

    setLoading(false);

    if (dbError) {
      setError(dbError.message || "Submission failed. Please try again.");
      return;
    }

    router.push(`/admissions/success?id=${data.id}`);
  }

  return (
    <section
      id="admission-form"
      className="mb-20"
    >

      <div className="bg-white rounded-3xl shadow-lg border p-6 sm:p-10">

        {/* Formal School Application Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-8 mb-8 border-b border-gray-200 text-center sm:text-left">
          <div className="relative w-20 h-20 flex-shrink-0">
            <Image
              src="/logo.jpeg"
              alt="Sunshine Model School Logo"
              width={80}
              height={80}
              className="w-full h-full object-contain rounded-full border border-gray-200 bg-white p-1"
              priority
            />
          </div>
          <div className="flex-grow">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#741C32] tracking-tight">
              {schoolInfo.name}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              {schoolInfo.address}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              Phone: {schoolInfo.phone} &nbsp;|&nbsp; Email: {schoolInfo.email}
            </p>
            <div className="mt-3 inline-block bg-[#741C32]/10 text-[#741C32] px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">
              Admission Application Form
            </div>
          </div>
        </div>

        <div className="text-center mb-12">

          <span className="uppercase tracking-[0.3em] text-[#741C32] text-sm font-semibold">
            Online Admission Form
          </span>

          <h2 className="text-5xl font-bold text-[#741C32] mt-3">
            Student Information
          </h2>

          <p className="text-gray-600 mt-4">
            Complete the form below carefully.
          </p>

          <div className="mb-12">

  <div className="flex justify-between text-sm font-semibold text-gray-500 mb-3">
    <span className="text-[#741C32]">Student Information</span>
    <span>Parent Details</span>
    <span>Declaration</span>
  </div>

  <div className="w-full bg-gray-200 rounded-full h-3">
    <div className="bg-[#741C32] h-3 rounded-full w-1/3"></div>
  </div>

</div>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-12"
        >
      {/* Error display */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
          {error}
        </div>
      )}
      {/* Student Information */}

<div>

  <h3 className="text-3xl font-bold text-[#741C32] mb-8 border-b pb-4">
    👨‍🎓 Student Information
  </h3>

  <div className="grid md:grid-cols-2 gap-6">

   <div>
  <label className="block mb-2 font-medium text-gray-700">
    Student Name <span className="text-red-500">*</span>
  </label>

  <input
    type="text"
    name="student_name"
    value={formData.student_name}
    onChange={handleChange}
    className="w-full rounded-xl border border-gray-300 p-4 focus:border-[#741C32] focus:ring-2 focus:ring-[#741C32]/20 outline-none"
    required
  />
</div>

  <div>
  <label className="block mb-2 font-medium text-gray-700">
    Date of Birth <span className="text-red-500">*</span>
  </label>

  <input
    type="date"
    name="date_of_birth"
    value={formData.date_of_birth}
    onChange={handleChange}
    className="w-full rounded-xl border border-gray-300 p-4 focus:border-[#741C32] focus:ring-2 focus:ring-[#741C32]/20 outline-none"
    required
  />
</div>

    <select
      name="gender"
      value={formData.gender}
      onChange={handleChange}
      className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
      required
    >
      <option value="">Select Gender</option>
      <option>Male</option>
      <option>Female</option>
      <option>Other</option>
    </select>

    <div>

<label className="block mb-2 font-medium text-gray-700">
Aadhar Number
</label>

<input
  type="text"
  name="aadhar_number"
  value={formData.aadhar_number}
  onChange={handleChange}
  maxLength={12}
  pattern="[0-9]{12}"
  inputMode="numeric"
  placeholder="12-digit Aadhar Number"
  className="w-full rounded-xl border border-gray-300 p-4 focus:border-[#741C32] focus:ring-2 focus:ring-[#741C32]/20 outline-none"
/>

</div>

    <input
      type="text"
      name="mother_tongue"
      placeholder="Mother Tongue"
      value={formData.mother_tongue}
      onChange={handleChange}
      className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
    />

    <select
  name="religion"
  value={formData.religion}
  onChange={handleChange}
  className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
>
  <option value="">Select Religion</option>
  <option>Hindu</option>
  <option>Muslim</option>
  <option>Christian</option>
  <option>Sikh</option>
  <option>Buddhist</option>
  <option>Jain</option>
  <option>Other</option>
</select>

   <select
  name="caste"
  value={formData.caste}
  onChange={handleChange}
  className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
  required
>
  <option value="">Select Category</option>
  <option value="General">General</option>
  <option value="OBC">OBC</option>
  <option value="SC">SC</option>
  <option value="ST">ST</option>
  <option value="Other">Other</option>
</select>
 <select
  name="nationality"
  value={formData.nationality}
  onChange={handleChange}
  className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
>
  <option value="">Select Nationality</option>
  <option>Indian</option>
  <option>Other</option>
</select>

    <input
      type="text"
      name="identification_mark"
      placeholder="Identification Mark"
      value={formData.identification_mark}
      onChange={handleChange}
      className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
    />

    <input
      type="text"
      name="previous_school"
      placeholder="Previous School"
      value={formData.previous_school}
      onChange={handleChange}
      className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
    />
    <select
    name="applying_class"
    value={formData.applying_class}
    onChange={handleChange}
    className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
    required
    >
        <option value="">Select Class</option>
        <option>Nursery</option>
        <option>LKG</option>
        <option>UKG</option>
        <option>I</option>
        <option>II</option>
        <option>III</option>
        <option>IV</option>
        <option>V</option>
        <option>VI</option>
        <option>VII</option>
        <option>VIII</option>
    </select>

    <textarea
      name="address"
      placeholder="Residential Address"
      value={formData.address}
      onChange={handleChange}
      rows={4}
      className="md:col-span-2 border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
    />

    <div className="md:col-span-2">
      <label className="block mb-2 font-medium text-gray-700 text-sm">
        Email Address (Parent/Guardian)
      </label>
      <input
        type="email"
        name="email"
        placeholder="parent@email.com"
        value={formData.email}
        onChange={handleChange}
        className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
      />
    </div>

    <div className="md:col-span-2">
      <label className="block mb-2 font-medium text-gray-700 text-sm">
        Additional Information (Optional)
      </label>
      <textarea
        name="additional_info"
        placeholder="Any additional information you would like to share..."
        value={formData.additional_info}
        onChange={handleChange}
        rows={3}
        className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
      />
    </div>

  </div>

</div>
{/* Parent / Guardian Information */}

<div>

  <h3 className="text-3xl font-bold text-[#741C32] mb-8 border-b pb-4">
    Parent / Guardian Information
  </h3>

  <div className="grid lg:grid-cols-2 gap-10">

    {/* Father's Details */}

    <div className="bg-gray-50 rounded-2xl p-6 border">

      <h4 className="text-2xl font-semibold text-[#741C32] mb-6">
        👨 Father's Details
      </h4>

      <div className="space-y-5">

        <input
          type="text"
          name="father_name"
          placeholder="Father's Name *"
          value={formData.father_name}
          onChange={handleChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
          required
        />

        <input
          type="text"
          name="father_occupation"
          placeholder="Occupation"
          value={formData.father_occupation}
          onChange={handleChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
        />

        <input
type="tel"
pattern="[0-9]{10}"
maxLength={10}
inputMode="numeric"
          name="father_mobile"
          placeholder="Mobile Number"
          value={formData.father_mobile}
          onChange={handleChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
          required
        />

        <input
          type="tel"
          name="father_whatsapp"
          placeholder="WhatsApp Number"
          value={formData.father_whatsapp}
          onChange={handleChange}
          maxLength={10}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
        />

      </div>

    </div>

    {/* Mother's Details */}

    <div className="bg-gray-50 rounded-2xl p-6 border">

      <h4 className="text-2xl font-semibold text-[#741C32] mb-6">
        👩 Mother's Details
      </h4>

      <div className="space-y-5">

        <input
          type="text"
          name="mother_name"
          placeholder="Mother's Name *"
          value={formData.mother_name}
          onChange={handleChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
          required
        />

        <input
          type="text"
          name="mother_occupation"
          placeholder="Occupation"
          value={formData.mother_occupation}
          onChange={handleChange}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
        />

        <input
          type="tel"
          name="mother_mobile"
          placeholder="Mobile Number"
          value={formData.mother_mobile}
          onChange={handleChange}
          maxLength={10}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
          required
        />

        <input
          type="tel"
          name="mother_whatsapp"
          placeholder="WhatsApp Number"
          value={formData.mother_whatsapp}
          onChange={handleChange}
          maxLength={10}
          className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#741C32]"
        />

      </div>

    </div>

  </div>

</div>
{/* Declaration */}

<div className="bg-yellow-50 border border-yellow-300 rounded-2xl p-8">

  <h3 className="text-3xl font-bold text-[#741C32] mb-6">
    📜 Declaration & Privacy Notice
  </h3>

  <p className="text-sm text-gray-600 leading-7 mb-5">
    By submitting this form, you confirm that the information provided is accurate and consent to
    Sunshine Model School using your details for admission-related communications. Your data will
    be held securely and not shared with third parties without your permission.
  </p>

  <label className="flex items-start gap-4 cursor-pointer">

    <input
      type="checkbox"
      required
      className="mt-1 w-5 h-5 accent-[#741C32]"
    />

    <span className="text-gray-700 leading-7 text-sm">
      I hereby declare that all the information provided in this
      admission form is true and correct to the best of my knowledge.
      I understand that any incorrect information may lead to the
      cancellation of the admission.
    </span>

  </label>

</div>

{/* Buttons */}

<div className="flex flex-wrap justify-center gap-5 pt-6">

  <button
    type="button"
    className="border-2 border-[#741C32] text-[#741C32] px-8 py-4 rounded-xl font-semibold hover:bg-[#741C32] hover:text-white transition"
  >
    📄 Download Filled Form
  </button>

  <button
    type="submit"
    disabled={loading}
    className="bg-[#741C32] text-white px-10 py-4 rounded-xl font-semibold hover:bg-[#0f3a19] transition disabled:opacity-50"
  >
    {loading ? "Submitting..." : "Submit Application"}
  </button>

</div>

</form>

</div>

</section>
  );
}