"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import PageHeader from "../../components/PageHeader";
import { supabase } from "../../lib/supabase";

interface Notice {
  id: number;
  title: string;
  description?: string;
  content?: string;
  notice_date?: string;
  created_at: string;
  category?: string;
  attachment_url?: string;
  file_url?: string;
  pdf_url?: string;
}

function NoticesContent() {
  const searchParams = useSearchParams();
  const targetIdParam = searchParams.get("id");

  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    fetchNotices();
  }, []);

  useEffect(() => {
    if (!loading && targetIdParam) {
      const parsedId = Number(targetIdParam);
      if (!Number.isNaN(parsedId)) {
        setExpandedId(parsedId);
        const el = document.getElementById(`notice-card-${parsedId}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }
  }, [loading, targetIdParam]);

  async function fetchNotices() {
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await supabase
      .from("notices")
      .select("*")
      .order("notice_date", { ascending: false });

    if (fetchError) {
      setError("Unable to load notices right now. Please try again later.");
    } else if (data) {
      setNotices(data);
    }
    setLoading(false);
  }

  const filtered = notices.filter((n) => {
    const bodyText = (n.description || n.content || "").toLowerCase();
    const titleText = (n.title || "").toLowerCase();
    const q = search.toLowerCase();
    return titleText.includes(q) || bodyText.includes(q);
  });

  return (
    <main className="max-w-5xl mx-auto px-6 py-20">
      {/* Search */}
      <div className="mb-10">
        <input
          type="text"
          placeholder="Search notices..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-xl px-5 py-4 text-sm outline-none focus:border-[#741C32] focus:ring-2 focus:ring-[#741C32]/20"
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
      ) : error ? (
        <div className="text-center py-16 bg-red-50 border border-red-200 rounded-xl p-6">
          <h3 className="text-lg font-bold text-red-800 mb-2">{error}</h3>
          <button
            type="button"
            onClick={fetchNotices}
            className="mt-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#741C32] text-white rounded hover:bg-[#581324] transition-colors"
          >
            Retry
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">📢</div>
          <h3 className="text-xl font-bold text-gray-700 mb-2">
            {search ? "No notices match your search." : "No notices published yet."}
          </h3>
          <p className="text-gray-500 text-sm">
            {search ? "Try different keywords." : "Check back soon for school announcements."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((notice) => {
            const isExpanded = expandedId === notice.id;
            const noticeBody = (notice.description || notice.content || "").trim();
            const attachmentUrl = notice.attachment_url || notice.file_url || notice.pdf_url;
            const dateValue = notice.notice_date || notice.created_at;
            const formattedDate = new Date(dateValue).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            });

            return (
              <article
                id={`notice-card-${notice.id}`}
                key={notice.id}
                className={`bg-white rounded-xl border transition-all duration-200 ${
                  isExpanded
                    ? "border-[#741C32]/40 shadow-md"
                    : "border-gray-200 shadow-sm hover:border-[#741C32]/30 hover:shadow-md"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : notice.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`notice-panel-${notice.id}`}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#741C32] rounded-xl"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-10 h-10 bg-[#741C32]/10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 mt-0.5">
                      📌
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        {notice.category && (
                          <span className="inline-block px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider bg-[#234A78]/10 text-[#234A78] rounded">
                            {notice.category}
                          </span>
                        )}
                        <time className="text-xs text-gray-500">{formattedDate}</time>
                      </div>
                      <h2 className="font-bold text-gray-900 text-base sm:text-lg leading-snug">
                        {notice.title}
                      </h2>
                      {!isExpanded && noticeBody && (
                        <p className="mt-1.5 text-sm text-gray-500 line-clamp-1">
                          {noticeBody}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 ${
                      isExpanded
                        ? "bg-[#741C32] text-white rotate-180"
                        : "bg-gray-100 text-[#741C32]"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {isExpanded && (
                  <div
                    id={`notice-panel-${notice.id}`}
                    className="px-5 sm:px-6 pb-6 pt-3 border-t border-gray-100"
                  >
                    {noticeBody ? (
                      <p className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                        {noticeBody}
                      </p>
                    ) : (
                      <p className="text-gray-500 text-sm italic">
                        {attachmentUrl
                          ? "Please view or download the attached document below for full details."
                          : "No additional description provided for this notice."}
                      </p>
                    )}

                    <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500">
                      <span>Published on {formattedDate}</span>
                      {attachmentUrl && (
                        <a
                          href={attachmentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#234A78] text-white font-semibold rounded hover:bg-[#193659] transition-colors"
                        >
                          <span>Download Attachment</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default function NoticesPage() {
  return (
    <>
      <PageHeader
        title="Notices"
        description="Stay informed with the latest announcements from Sunshine Model School."
      />
      <Suspense
        fallback={
          <main className="max-w-5xl mx-auto px-6 py-20">
            <div className="text-center text-sm text-gray-500">Loading notices...</div>
          </main>
        }
      >
        <NoticesContent />
      </Suspense>
    </>
  );
}
