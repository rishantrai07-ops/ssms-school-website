"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Admission {
  id: number;
  student_name: string;
  applying_class: string;
  father_name: string;
  father_mobile: string;
  status: string;
  created_at: string;
}

export default function AdminAdmissions() {
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdmissions();
  }, []);

  async function fetchAdmissions() {
  setLoading(true);

  const { data, error } = await supabase
    .from("admission")
    .select("*")
    .order("created_at", { ascending: false });

  if (!error && data) {
    setAdmissions(data);
  }

  setLoading(false);
}
if (loading) {
  return (
    <div className="p-8 flex flex-col justify-center items-center min-h-[300px]">

      <div className="w-10 h-10 border-4 border-gray-300 border-t-[#800020] rounded-full animate-spin mb-4"></div>

      <p className="text-gray-600 font-medium">
        Loading admissions...
      </p>

    </div>
  );
}

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold text-[#800020] mb-8">
        Admissions
      </h1>

      <div className="overflow-x-auto bg-white rounded-2xl shadow">

        <table className="w-full">

          <thead className="bg-[#800020] text-white">
  <tr>
    <th className="p-4 text-left">Student</th>
    <th className="p-4 text-left">Class</th>
    <th className="p-4 text-left">Father</th>
    <th className="p-4 text-left">Mobile</th>
    <th className="p-4 text-left">Status</th>
    <th className="p-4 text-center">Action</th>
  </tr>
</thead>

          <tbody>

  {admissions.map((admission) => (

    <tr
      key={admission.id}
      className="border-b hover:bg-gray-50"
    >

      <td className="p-4 font-medium">
        {admission.student_name}
      </td>

      <td className="p-4">
        {admission.applying_class}
      </td>

      <td className="p-4">
        {admission.father_name}
      </td>

      <td className="p-4">
        {admission.father_mobile}
      </td>

      <td className="p-4">

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold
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

      </td>

      <td className="p-4 text-center">

        <a
          href={`/admin/admissions/${admission.id}`}
          className="bg-[#800020] text-white px-4 py-2 rounded-lg hover:bg-[#650019] transition"
        >
          View
        </a>

      </td>

    </tr>

  ))}

</tbody>
        </table>

      </div>

    </div>
  );
}