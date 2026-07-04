"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

interface Notice {
  id: number;
  title: string;
  description: string;
  notice_date: string;
}

export default function AboutPreview() {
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

    if (!error && data) {
      setNotices(data);
    }

    setLoading(false);
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-3 gap-10">

          {/* LEFT SIDE */}
          <div className="lg:col-span-2 bg-white rounded-3xl border shadow-sm p-10">

            <p className="uppercase tracking-[0.3em] text-[#800020] text-sm font-semibold mb-3">
              About Sunshine Model School
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-[#800020] mb-6">
              Inspiring Young Minds Since 2000
            </h2>

            <p className="text-lg text-gray-700 leading-8 mb-10">
              Sunshine Model School is committed to providing quality
              education that nurtures academic excellence, discipline,
              leadership, creativity and strong moral values. Our mission
              is to prepare confident, responsible and compassionate
              individuals for tomorrow's world.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
                            {/* Academic Excellence */}
              <div className="bg-gray-50 rounded-2xl p-6 border hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

                <div className="text-5xl mb-4">
                  📚
                </div>

                <h3 className="text-xl font-bold text-[#800020] mb-3">
                  Academic Excellence
                </h3>

                <p className="text-gray-600 leading-7">
                  Our experienced faculty and modern teaching methods help
                  students achieve academic success while developing critical
                  thinking and problem-solving skills.
                </p>

              </div>

              {/* Modern Facilities */}
              <div className="bg-gray-50 rounded-2xl p-6 border hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

                <div className="text-5xl mb-4">
                  🏫
                </div>

                <h3 className="text-xl font-bold text-[#800020] mb-3">
                  Modern Facilities
                </h3>

                <p className="text-gray-600 leading-7">
                  Smart classrooms, science laboratories, library, sports
                  facilities and digital learning resources provide an
                  engaging learning environment.
                </p>

              </div>

              {/* Holistic Development */}
              <div className="bg-gray-50 rounded-2xl p-6 border hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

                <div className="text-5xl mb-4">
                  🌱
                </div>

                <h3 className="text-xl font-bold text-[#800020] mb-3">
                  Holistic Development
                </h3>

                <p className="text-gray-600 leading-7">
                  We encourage leadership, discipline, creativity,
                  teamwork and confidence through academics,
                  sports and co-curricular activities.
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE - LIVE NOTICES */}
          <div className="bg-[#800020] rounded-3xl p-8 text-white shadow-xl">

            <div className="flex items-center gap-3 mb-8">

              <div className="bg-white text-[#800020] w-12 h-12 rounded-full flex items-center justify-center text-2xl">
                📢
              </div>

              <div>

                <p className="text-sm uppercase tracking-widest text-yellow-300">
                  Latest Updates
                </p>

                <h2 className="text-3xl font-bold">
                  Notices
                </h2>

              </div>

            </div>

                        {loading ? (

              <div className="text-center py-12">
                Loading notices...
              </div>

            ) : notices.length === 0 ? (

              <div className="bg-white/10 rounded-2xl p-6 text-center">
                <p className="text-lg font-semibold">
                  No Notices Available
                </p>

                <p className="text-sm text-gray-200 mt-2">
                  New notices published by the school administration
                  will appear here automatically.
                </p>
              </div>

            ) : (

              <div className="space-y-5">

                {notices.map((notice) => (

                  <div
                    key={notice.id}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:bg-white/20 transition-all duration-300"
                  >

                    <p className="text-xs uppercase tracking-widest text-yellow-300 mb-2">
                      📌 Notice
                    </p>

                    <h3 className="font-bold text-lg leading-6 mb-2">
                      {notice.title}
                    </h3>

                    <p className="text-sm text-gray-200 line-clamp-3">
                      {notice.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-white/20">
                      <p className="text-xs text-gray-300">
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

        </div>

      </div>

    </section>
  );
}