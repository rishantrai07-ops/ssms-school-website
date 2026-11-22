"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";

interface Notice {
  id: number;
  title: string;
  description: string;
  notice_date: string;
}

export default function NoticeBulletin() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNotices() {
      const { data, error } = await supabase
        .from("notices")
        .select("*")
        .order("notice_date", { ascending: false })
        .limit(4);

      if (!error && data) {
        setNotices(data);
      }
      setLoading(false);
    }

    fetchNotices();
  }, []);

  function formatDate(dateStr: string) {
    try {
      const d = new Date(dateStr);
      return {
        day: d.toLocaleDateString("en-IN", { day: "2-digit" }),
        month: d.toLocaleDateString("en-IN", { month: "short" }).toUpperCase(),
        year: d.getFullYear(),
      };
    } catch {
      return { day: "--", month: "NOTICES", year: "" };
    }
  }

  return (
    <section className="py-24 bg-[#FAF8F5] border-b border-[#E5DFD5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px bg-[#8C6D23]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#8C6D23]">
                Official Communications
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#164624] leading-tight">
              Notices & Institutional Circulars.
            </h2>
          </div>
          <div>
            <Link
              href="/notices"
              className="text-xs uppercase tracking-[0.16em] font-semibold text-[#164624] hover:text-[#0f3319] underline underline-offset-4"
            >
              All Circulars & Announcements →
            </Link>
          </div>
        </div>

        {/* Notice Register Table/Cards */}
        {loading ? (
          <div className="py-12 text-center text-sm text-[#5E6660] font-serif italic">
            Retrieving official institutional notices...
          </div>
        ) : notices.length === 0 ? (
          <div className="p-10 border border-[#E5DFD5] bg-white text-center">
            <p className="font-serif text-lg font-medium text-[#164624]">
              No Active Notices at This Time
            </p>
            <p className="text-xs text-[#5E6660] mt-2 max-w-md mx-auto">
              Official circulars, examination schedules, and institutional announcements will be posted here as they are issued.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {notices.map((n) => {
              const dt = formatDate(n.notice_date);
              return (
                <div
                  key={n.id}
                  className="bg-white border border-[#E5DFD5] p-6 hover:border-[#164624]/40 transition-colors flex gap-6 items-start"
                >
                  <div className="flex-shrink-0 bg-[#FAF8F5] border border-[#E5DFD5] p-3 text-center min-w-[70px]">
                    <span className="block font-serif text-2xl font-bold text-[#164624] leading-none">
                      {dt.day}
                    </span>
                    <span className="block text-[10px] tracking-widest text-[#8C6D23] font-semibold mt-1">
                      {dt.month}
                    </span>
                    <span className="block text-[10px] text-[#5E6660] mt-0.5">
                      {dt.year}
                    </span>
                  </div>

                  <div className="flex-grow">
                    <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#8C6D23] block mb-1">
                      Official Circular
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#164624] leading-snug mb-2">
                      {n.title}
                    </h3>
                    <p className="text-xs text-[#5E6660] line-clamp-2 leading-relaxed">
                      {n.description}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#E5DFD5]/60">
                      <Link
                        href="/notices"
                        className="text-xs font-semibold text-[#164624] hover:underline"
                      >
                        Read Full Announcement →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
