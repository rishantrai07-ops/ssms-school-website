"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface FacultyMember {
  id: number;
  name: string;
  designation: string;
  subject?: string;
  image_url?: string;
  created_at: string;
}

export default function AdminFacultyPage() {
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchFaculty();
  }, []);

  async function fetchFaculty() {
    setLoading(true);
    const { data, err } = await (supabase.from("faculty").select("*").order("created_at", { ascending: true }) as any);
    if (err) setError("Could not load faculty data.");
    else setFaculty(data || []);
    setLoading(false);
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-widest text-[#741C32] font-semibold">Admin</p>
        <h1 className="text-3xl font-bold text-gray-900 mt-1">Faculty Management</h1>
        <p className="text-gray-500 text-sm mt-1">Manage teacher profiles displayed on the Faculty page.</p>
      </div>

      {error && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-6 text-amber-700 text-sm">
          <strong>Note:</strong> {error} A <code>faculty</code> table may need to be created in Supabase.
          Please run the provided SQL migration script.
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-gray-200 border-t-[#741C32] rounded-full animate-spin" />
        </div>
      ) : faculty.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <div className="text-5xl mb-3">👩‍🏫</div>
          <p className="font-semibold text-gray-700 mb-1">No Faculty Records</p>
          <p className="text-sm text-gray-400">Faculty management will be available after database setup.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#741C32] text-white text-sm">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Designation</th>
                <th className="p-4 text-left">Subject</th>
              </tr>
            </thead>
            <tbody>
              {faculty.map((f) => (
                <tr key={f.id} className="border-b border-gray-100 hover:bg-gray-50 text-sm">
                  <td className="p-4 font-semibold">{f.name}</td>
                  <td className="p-4 text-gray-600">{f.designation}</td>
                  <td className="p-4 text-gray-600">{f.subject || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
