"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
  const [search, setSearch] = useState("");
  const [filterClass, setFilterClass] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    fetchAdmissions();
  }, []);

  async function fetchAdmissions() {
    setLoading(true);
    const { data, error } = await supabase
      .from("admission")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setAdmissions(data);
    setLoading(false);
  }

  const classes = ["all", "Nursery", "LKG", "UKG", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  const statuses = ["all", "Pending", "Under Review", "Approved", "Rejected"];

  const filtered = admissions.filter((a) => {
    const matchSearch =
      !search ||
      a.student_name?.toLowerCase().includes(search.toLowerCase()) ||
      String(a.id).includes(search);

    const matchClass = filterClass === "all" || a.applying_class === filterClass;
    const matchStatus = filterStatus === "all" || a.status === filterStatus;

    return matchSearch && matchClass && matchStatus;
  });

  const statusColor = (status: string) => {
    switch (status) {
      case "Approved": return "bg-green-100 text-green-700";
      case "Rejected": return "bg-red-100 text-red-700";
      case "Under Review": return "bg-blue-100 text-blue-700";
      default: return "bg-yellow-100 text-yellow-700";
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px]">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-[#1a5c2a] rounded-full animate-spin mb-4" />
        <p className="text-gray-500 text-sm">Loading admissions...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-8">
        <p className="text-sm uppercase tracking-widest text-[#1a5c2a] font-semibold">Admin</p>
        <h1 className="text-3xl font-bold text-gray-900 mt-1">Admission Applications</h1>
        <p className="text-gray-500 text-sm mt-1">{admissions.length} total applications</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by student name or application ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/20"
        />
        <select
          value={filterClass}
          onChange={(e) => setFilterClass(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#1a5c2a]"
        >
          {classes.map((c) => (
            <option key={c} value={c}>{c === "all" ? "All Classes" : `Class ${c}`}</option>
          ))}
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#1a5c2a]"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>{s === "all" ? "All Statuses" : s}</option>
          ))}
        </select>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {["Pending", "Under Review", "Approved", "Rejected"].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(filterStatus === status ? "all" : status)}
            className={`bg-white rounded-xl border p-4 text-center transition hover:shadow-sm ${filterStatus === status ? "border-[#1a5c2a]" : "border-gray-100"}`}
          >
            <p className="text-2xl font-bold text-gray-900">
              {admissions.filter((a) => a.status === status).length}
            </p>
            <p className="text-xs text-gray-500 mt-1">{status}</p>
          </button>
        ))}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
          <div className="text-4xl mb-3">📄</div>
          <p className="text-gray-500">No applications found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#1a5c2a] text-white text-sm">
                <tr>
                  <th className="p-4 text-left">App. ID</th>
                  <th className="p-4 text-left">Student Name</th>
                  <th className="p-4 text-left">Class</th>
                  <th className="p-4 text-left hidden md:table-cell">Father&apos;s Name</th>
                  <th className="p-4 text-left hidden md:table-cell">Mobile</th>
                  <th className="p-4 text-left">Status</th>
                  <th className="p-4 text-left hidden lg:table-cell">Applied On</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((admission) => (
                  <tr key={admission.id} className="hover:bg-gray-50 transition">
                    <td className="p-4 text-sm text-gray-500">#{admission.id}</td>
                    <td className="p-4 font-semibold text-gray-900 text-sm">{admission.student_name}</td>
                    <td className="p-4 text-sm text-gray-600">{admission.applying_class}</td>
                    <td className="p-4 text-sm text-gray-600 hidden md:table-cell">{admission.father_name}</td>
                    <td className="p-4 text-sm text-gray-600 hidden md:table-cell">{admission.father_mobile}</td>
                    <td className="p-4">
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold ${statusColor(admission.status)}`}>
                        {admission.status}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-gray-400 hidden lg:table-cell">
                      {new Date(admission.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="p-4 text-center">
                      <Link
                        href={`/admin/admissions/${admission.id}`}
                        className="bg-[#1a5c2a] text-white px-4 py-2 rounded-lg text-xs hover:bg-[#0f3a19] transition font-medium"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
