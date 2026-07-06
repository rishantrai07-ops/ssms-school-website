"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function AdmissionSuccessPage() {
  const [id, setId] = useState("");

useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  setId(params.get("id") || "");
}, []);

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-8">

      <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-2xl w-full text-center">

        <div className="w-24 h-24 mx-auto rounded-full bg-green-100 flex items-center justify-center text-5xl">
          ✅
        </div>

        <h1 className="text-4xl font-bold text-[#800020] mt-6">
          Admission Submitted Successfully
        </h1>

        <p className="text-gray-600 mt-4 text-lg">
          Thank you for applying to
          <br />
          <span className="font-semibold">
            Sunshine Model School
          </span>
        </p>

        <div className="mt-8 bg-gray-50 rounded-2xl border p-6">
          <p className="text-gray-500">
            Application ID
          </p>

          <h2 className="text-5xl font-bold text-[#800020] mt-2">
            #{id}
          </h2>
        </div>

                <p className="mt-8 text-gray-600">
          Please keep your Application ID safe. It may be required
          during admission verification and future communication with
          the school.
        </p>

        <div className="mt-10 flex flex-col gap-4">

          <Link
            href={`/student-pdf/${id}`}
            target="_blank"
            className="w-full bg-[#800020] text-white py-4 rounded-xl font-semibold hover:bg-[#650019] transition"
          >
            📄 Download Admission Form (PDF)
          </Link>

          <button
            type="button"
            onClick={() => window.open(`/student-pdf/${id}`, "_blank")}
            className="w-full border border-[#800020] text-[#800020] py-4 rounded-xl font-semibold hover:bg-[#800020] hover:text-white transition"
          >
            🖨 Print Application
          </button>

          <Link
            href="/"
            className="w-full bg-gray-100 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-200 transition"
          >
            ← Return to Home
          </Link>

        </div>
                <div className="mt-10 border-t pt-6 text-sm text-gray-500">

          <p>
            Sunshine Model School
          </p>

          <p>
            Hatipotha, Alipurduar, West Bengal
          </p>

          <p className="mt-2">
            For any admission-related queries, please contact the school office.
          </p>

        </div>

      </div>

    </main>
  );
}