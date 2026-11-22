"use client";

import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader";
import { supabase } from "../../lib/supabase";

interface Notice {
  id: number;
  title: string;
  content: string;
  created_at: string;
  category?: string;
}

export default function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchNotices();
  }, []);

  async function fetchNotices() {
    setLoading(true);
    const { data, error } = await supabase
      .from("notices")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setNotices(data);
    setLoading(false);
  }

  const filtered = notices.filter(
    (n) =>
      n.title?.toLowerCase().includes(search.toLowerCase()) ||
      n.content?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <PageHeader
        title="Notices"
        description="Stay informed with the latest announcements from Sunshine Model School."
      />

      <main className="max-w-5xl mx-auto px-6 py-20">

        {/* Search */}
        <div className="mb-10">
          <input
            type="text"
            placeholder="Search notices..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-5 py-4 text-sm outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/20"
          />
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
                <div className="h-3 bg-gray-200 rounded w-full mb-2" />
                <div className="h-3 bg-gray-200 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📢</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              {search ? "No notices match your search." : "No notices published yet."}
            </h3>
            <p className="text-gray-500 text-sm">
              {search
                ? "Try different keywords."
                : "Check back soon for school announcements."}
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {filtered.map((notice) => (
              <article
                key={notice.id}
                className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1a5c2a]/10 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                      📌
                    </div>
                    <h2 className="font-bold text-gray-900 text-lg leading-tight">{notice.title}</h2>
                  </div>
                  <time className="text-xs text-gray-400 flex-shrink-0">
                    {new Date(notice.created_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </div>
                <p className="mt-4 text-gray-600 text-sm leading-7">{notice.content}</p>
              </article>
            ))}
          </div>
        )}

      </main>
    </>
  );
}
