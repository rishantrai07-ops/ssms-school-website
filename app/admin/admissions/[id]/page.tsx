"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useReactToPrint } from "react-to-print";
import AdmissionPDF from "@/components/AdmissionPDF";

export default function ViewAdmission() {
  const { id } = useParams();

  const pdfRef = useRef<HTMLDivElement>(null);

  const [admission, setAdmission] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdmission();
  }, []);

  async function fetchAdmission() {
    setLoading(true);

    const { data, error } = await supabase
      .from("admission")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error(error);
    } else {
      setAdmission(data);
    }

    setLoading(false);
  }

  async function updateStatus(status: string) {
    const { error } = await supabase
      .from("admission")
      .update({ status })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    fetchAdmission();
  }

  const handlePrint = useReactToPrint({
  contentRef: pdfRef,
  documentTitle: `Admission_${admission?.student_name ?? "Application"}`,
});

  if (loading) {
    return (
      <div className="p-10 flex justify-center items-center text-xl">
        Loading application...
      </div>
    );
  }

  if (!admission) {
    return (
      <div className="p-10 text-center text-red-600 text-xl">
        Admission not found.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold text-[#800020] mb-8">
        Admission Details
      </h1>

            {/* Student Information */}

      <div className="bg-white rounded-2xl shadow border p-8">

        <div className="flex items-center gap-3 mb-8">

          <div className="w-12 h-12 rounded-full bg-[#800020] text-white flex items-center justify-center text-2xl">
            👨‍🎓
          </div>

          <div>

            <h2 className="text-2xl font-bold text-[#800020]">
              Student Information
            </h2>

            <p className="text-gray-500">
              Applicant Details
            </p>

          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <p className="text-sm text-gray-500">Student Name</p>
            <p className="font-semibold text-lg">
              {admission.student_name}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Date of Birth</p>
            <p className="font-semibold">
              {admission.date_of_birth}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Gender</p>
            <p className="font-semibold">
              {admission.gender}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Applying Class</p>
            <p className="font-semibold">
              {admission.applying_class}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Aadhaar Number</p>
            <p className="font-semibold">
              {admission.aadhar_number}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Religion</p>
            <p className="font-semibold">
              {admission.religion}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Category</p>
            <p className="font-semibold">
              {admission.caste}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Nationality</p>
            <p className="font-semibold">
              {admission.nationality}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Mother Tongue</p>
            <p className="font-semibold">
              {admission.mother_tongue}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">
              Identification Mark
            </p>
            <p className="font-semibold">
              {admission.identification_mark}
            </p>
          </div>

          <div className="md:col-span-2">

            <p className="text-sm text-gray-500">
              Residential Address
            </p>

            <p className="font-semibold">
              {admission.address}
            </p>

          </div>

        </div>

      </div>
            {/* Parent / Guardian Information */}

      <div className="bg-white rounded-2xl shadow border p-8 mt-8">

        <div className="flex items-center gap-3 mb-8">

          <div className="w-12 h-12 rounded-full bg-[#800020] text-white flex items-center justify-center text-2xl">
            👨‍👩‍👧
          </div>

          <div>

            <h2 className="text-2xl font-bold text-[#800020]">
              Parent / Guardian Information
            </h2>

            <p className="text-gray-500">
              Family Details
            </p>

          </div>

        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Father's Details */}

          <div className="bg-gray-50 rounded-2xl p-6 border">

            <h3 className="text-xl font-bold text-[#800020] mb-6">
              👨 Father's Details
            </h3>

            <div className="space-y-4">

              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-semibold">
                  {admission.father_name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Occupation</p>
                <p className="font-semibold">
                  {admission.father_occupation}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Mobile Number</p>
                <p className="font-semibold">
                  {admission.father_mobile}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">WhatsApp Number</p>
                <p className="font-semibold">
                  {admission.father_whatsapp}
                </p>
              </div>

            </div>

          </div>

          {/* Mother's Details */}

          <div className="bg-gray-50 rounded-2xl p-6 border">

            <h3 className="text-xl font-bold text-[#800020] mb-6">
              👩 Mother's Details
            </h3>

            <div className="space-y-4">

              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-semibold">
                  {admission.mother_name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Occupation</p>
                <p className="font-semibold">
                  {admission.mother_occupation}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Mobile Number</p>
                <p className="font-semibold">
                  {admission.mother_mobile}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">WhatsApp Number</p>
                <p className="font-semibold">
                  {admission.mother_whatsapp}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
            {/* Application Status */}

      <div className="bg-white rounded-2xl shadow border p-8 mt-8">

        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">

          <div>

            <h2 className="text-2xl font-bold text-[#800020] mb-3">
              📋 Application Status
            </h2>

            <span
              className={`inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold
              ${
                admission.status === "Approved"
                  ? "bg-green-100 text-green-700"
                  : admission.status === "Rejected"
                  ? "bg-red-100 text-red-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {admission.status}
            </span>

          </div>

          <div className="flex flex-wrap gap-4">

            <button
              type="button"
              onClick={() => updateStatus("Approved")}
              className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition"
            >
              ✅ Approve
            </button>

            <button
              type="button"
              onClick={() => updateStatus("Rejected")}
              className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition"
            >
              ❌ Reject
            </button>

          </div>

        </div>

      </div>
            {/* Application Summary */}

      <div className="bg-white rounded-2xl shadow border p-8 mt-8">

        <h2 className="text-2xl font-bold text-[#800020] mb-6">
          📄 Application Summary
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <p className="text-sm text-gray-500">
              Application ID
            </p>

            <p className="font-semibold text-lg">
              #{admission.id}
            </p>

          </div>

          <div>

            <p className="text-sm text-gray-500">
              Submitted On
            </p>

            <p className="font-semibold">
              {admission.created_at
                ? new Date(admission.created_at).toLocaleString()
                : "N/A"}
            </p>

          </div>

        </div>

        <div className="flex flex-wrap gap-4 mt-8">

          <button
          type="button"
          onClick={handlePrint}
          className="bg-[#800020] text-white px-6 py-3 rounded-xl hover:bg-[#650019] transition"
          >
            📄 Generate Admission PDF
            </button>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="border border-gray-400 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            ← Back to Admissions
          </button>

        </div>

      </div>
            {/* Footer */}

            <div className="text-center mt-12 text-gray-500 border-t pt-8">

        <p>
          Sunshine Model School Admission Management System
        </p>

        <p className="mt-2 text-sm">
          Review applications carefully before approving or rejecting.
        </p>

      </div>

      {/* Hidden PDF Component */}

     <div
        style={{
          position: "fixed",
          left: "-99999px",
          top: 0,
        }}
      >
        <div ref={pdfRef}>
          <AdmissionPDF admission={admission} />
        </div>
      </div>

    </div>
  );
}