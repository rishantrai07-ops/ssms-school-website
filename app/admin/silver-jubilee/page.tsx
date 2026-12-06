"use client";

import { useState } from "react";
import Link from "next/link";

const sections = [
  { id: "timeline", icon: "⏱️", title: "Timeline Entries", desc: "Add and manage historical milestones." },
  { id: "photos", icon: "📸", title: "Historical Photos", desc: "Upload photographs from the school's history." },
  { id: "alumni", icon: "💌", title: "Alumni Messages", desc: "Publish messages from former students and staff." },
  { id: "souvenir", icon: "📖", title: "Digital Souvenir", desc: "Upload the commemorative souvenir publication." },
  { id: "videos", icon: "🎬", title: "Celebration Videos", desc: "Add video links or upload celebration videos." },
  { id: "congratulations", icon: "✉️", title: "Congratulatory Messages", desc: "Manage messages from well-wishers and dignitaries." },
  { id: "gallery", icon: "🖼️", title: "Commemorative Gallery", desc: "Manage the Silver Jubilee photo gallery." },
];

export default function AdminSilverJubileePage() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  return (
    <div className="max-w-5xl mx-auto">

      {/* Header */}
      <div className="mb-8">
        <p className="text-sm uppercase tracking-widest text-[#741C32] font-semibold">Admin</p>
        <h1 className="text-3xl font-bold text-gray-900 mt-1">Silver Jubilee Management</h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage all content for the school&apos;s 25th Anniversary celebration page.
        </p>
      </div>

      {/* Preview link */}
      <div className="mb-6">
        <Link
          href="/silver-jubilee"
          target="_blank"
          className="inline-flex items-center gap-2 text-sm bg-[#741C32] text-white px-5 py-2.5 rounded-xl hover:bg-[#0f3a19] transition font-medium"
        >
          🌐 Preview Silver Jubilee Page ↗
        </Link>
      </div>

      {/* Sections grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
            className={`bg-white rounded-xl border p-6 text-left hover:shadow-md transition ${
              activeSection === section.id ? "border-[#741C32] shadow-sm" : "border-gray-100"
            }`}
          >
            <div className="text-3xl mb-3">{section.icon}</div>
            <h3 className="font-bold text-gray-900 text-sm">{section.title}</h3>
            <p className="text-gray-500 text-xs mt-1 leading-5">{section.desc}</p>
            <div className="mt-4 flex items-center gap-2 text-xs text-[#741C32] font-medium">
              <span>Manage</span>
              <span>→</span>
            </div>
          </button>
        ))}
      </div>

      {/* Placeholder management area */}
      {activeSection && (
        <div className="mt-6 bg-white rounded-xl border border-[#741C32]/30 p-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900 text-lg">
              {sections.find((s) => s.id === activeSection)?.title}
            </h2>
            <button onClick={() => setActiveSection(null)} className="text-gray-400 hover:text-gray-600">✕</button>
          </div>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 text-center">
            <div className="text-4xl mb-3">🚧</div>
            <p className="font-semibold text-gray-700 mb-1">Content Management Interface</p>
            <p className="text-sm text-gray-400 leading-6 max-w-md mx-auto">
              This section will allow you to upload and manage Silver Jubilee content.
              Please ensure your Supabase storage bucket and table are configured.
              Contact your developer to complete the database setup using the provided SQL migration.
            </p>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-6">
        <h3 className="font-bold text-amber-800 mb-2">Setup Required</h3>
        <p className="text-sm text-amber-700 leading-6">
          To activate full content management, run the SQL migration script provided with
          this project. This will create the required <code className="bg-amber-100 px-1 rounded">silver_jubilee_timeline</code> and{" "}
          <code className="bg-amber-100 px-1 rounded">silver_jubilee_messages</code> tables in your Supabase database.
          After setup, all uploaded content will appear on the{" "}
          <Link href="/silver-jubilee" className="underline font-semibold">Silver Jubilee public page</Link>.
        </p>
      </div>

    </div>
  );
}
