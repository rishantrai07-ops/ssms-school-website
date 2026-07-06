"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useReactToPrint } from "react-to-print";
import { useRef } from "react";
import { supabase } from "@/lib/supabase";
import StudentAdmissionPDF from "@/components/StudentAdmissionPDF";

export default function StudentPDFPage() {
  const { id } = useParams();

  const pdfRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: pdfRef,
    documentTitle: `Admission_${id}`,
  });

  const [loading, setLoading] = useState(true);
  const [admission, setAdmission] = useState<any>(null);

  useEffect(() => {
    fetchAdmission();
  }, []);

  async function fetchAdmission() {
    const { data, error } = await supabase
      .from("admission")
      .select("*")
      .eq("id", id)
      .single();

    if (!error) {
      setAdmission(data);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading Admission Form...
      </div>
    );
  }

  if (!admission) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-xl">
        Application not found.
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-6xl mx-auto">

        <div className="bg-white rounded-3xl shadow-xl p-10 text-center">

          <h1 className="text-4xl font-bold text-[#800020]">
            Admission Application
          </h1>

          <p className="text-gray-600 mt-3">
            Application ID #{admission.id}
          </p>

          <div className="flex justify-center gap-4 mt-8">

            <button
              onClick={handlePrint}
              className="bg-[#800020] text-white px-8 py-4 rounded-xl hover:bg-[#650019]"
            >
              📄 Download / Print PDF
            </button>
                      </div>

        </div>

        {/* Hidden Printable Admission Form */}

        <div
          style={{
            position: "fixed",
            left: "-99999px",
            top: 0,
          }}
        >
          <div ref={pdfRef}>
            <StudentAdmissionPDF admission={admission} />
          </div>
        </div>

      </div>

    </main>
  );
}