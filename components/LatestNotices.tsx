"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

interface Notice {
  id: number;
  title: string;
  description: string;
  notice_date: string;
}

export default function LatestNotices() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  async function fetchNotices() {
    const { data, error } = await supabase
      .from("notices")
      .select("*")
      .order("notice_date", { ascending: false })
      .limit(3);

    if (error) {
      console.error(error);
    } else {
      setNotices(data || []);
    }

    setLoading(false);
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.3em] text-[#800020] text-sm font-semibold">
            Latest Updates
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
            Latest Notices
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Stay updated with the latest announcements, admissions,
            events and important information from Sunshine Model School.
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center py-12 text-lg">
            Loading notices...
          </div>
        ) : notices.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-10 text-center">
            <h3 className="text-2xl font-semibold mb-3">
              No Notices Available
            </h3>

            <p className="text-gray-500">
              New notices published by the school administration
              will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">

            {notices.map((notice) => (
              <div
                key={notice.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-7 border-t-4 border-[#800020]"
              >
                <span className="inline-block bg-[#800020] text-white text-xs font-semibold px-3 py-1 rounded-full mb-5">
                  📢 Notice
                </span>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {notice.title}
                </h3>

                <p className="text-gray-600 leading-7 mb-6">
                  {notice.description}
                </p>

                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500">
                    📅{" "}
                    {new Date(notice.notice_date).toLocaleDateString(
                      "en-IN",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )}
                  </p>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </section>
  );
}