"use client";

import { useEffect, useState } from "react";

import PageHeader from "@/components/PageHeader";
import FacultyCard from "@/components/FacultyCard";

import { supabase } from "@/lib/supabase";

export default function FacultyPage() {

  const [faculty, setFaculty] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFaculty();
  }, []);

  async function fetchFaculty() {

    const { data, error } = await supabase
      .from("faculty")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (!error) {
      setFaculty(data || []);
    }

    setLoading(false);
  }

  const principal = faculty.find(
    (f) => f.designation === "Principal"
  );

  const leadership = faculty.filter(
    (f) =>
      f.category === "Leadership" &&
      f.designation !== "Principal"
  );

  const teachers = faculty.filter(
    (f) => f.category === "Teaching"
  );

  const support = faculty.filter(
    (f) => f.category === "Support"
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading Faculty...
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title="Our Faculty"
        description="Meet the passionate educators and staff of Sunshine Model School."
      />

      <main className="max-w-7xl mx-auto px-6 py-20">
        {/* Faculty Statistics */}

<section className="mb-20">

  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

    <div className="bg-[#800020] text-white rounded-3xl p-8 text-center shadow-lg">

      <div className="text-5xl mb-4">
        👨‍🏫
      </div>

      <h3 className="text-4xl font-bold">
        {faculty.length}+
      </h3>

      <p className="mt-2 text-white/90">
        Faculty Members
      </p>

    </div>

    <div className="bg-white rounded-3xl p-8 text-center shadow-lg border">

      <div className="text-5xl mb-4">
        🎓
      </div>

      <h3 className="text-4xl font-bold text-[#800020]">
        100%
      </h3>

      <p className="mt-2 text-gray-600">
        Qualified Staff
      </p>

    </div>

    <div className="bg-white rounded-3xl p-8 text-center shadow-lg border">

      <div className="text-5xl mb-4">
        ⭐
      </div>

      <h3 className="text-4xl font-bold text-[#800020]">
        20+
      </h3>

      <p className="mt-2 text-gray-600">
        Years of Excellence
      </p>

    </div>

    <div className="bg-white rounded-3xl p-8 text-center shadow-lg border">

      <div className="text-5xl mb-4">
        ❤️
      </div>

      <h3 className="text-4xl font-bold text-[#800020]">
        1:25
      </h3>

      <p className="mt-2 text-gray-600">
        Teacher–Student Ratio
      </p>

    </div>

  </div>

</section>
{/* Why Our Faculty */}

<section className="mb-24">

  <div className="text-center mb-14">

    <span className="uppercase tracking-[0.3em] text-[#800020] text-sm font-semibold">
      Excellence in Education
    </span>

    <h2 className="text-4xl font-bold text-[#800020] mt-4">
      Why Our Faculty Stands Out
    </h2>

    <p className="text-gray-600 mt-5 max-w-3xl mx-auto leading-8">
      Our educators are committed to nurturing academic excellence,
      creativity, discipline, and character through modern teaching
      practices and personalized student support.
    </p>

  </div>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

    <div className="bg-white rounded-3xl shadow-lg border p-8 hover:-translate-y-2 transition">

      <div className="text-5xl mb-5">🎓</div>

      <h3 className="text-2xl font-bold text-[#800020] mb-3">
        Highly Qualified
      </h3>

      <p className="text-gray-600 leading-7">
        Every faculty member is professionally qualified and committed
        to continuous learning.
      </p>

    </div>

    <div className="bg-white rounded-3xl shadow-lg border p-8 hover:-translate-y-2 transition">

      <div className="text-5xl mb-5">💡</div>

      <h3 className="text-2xl font-bold text-[#800020] mb-3">
        Innovative Teaching
      </h3>

      <p className="text-gray-600 leading-7">
        Interactive classrooms, digital resources, and activity-based
        learning make education engaging.
      </p>

    </div>

    <div className="bg-white rounded-3xl shadow-lg border p-8 hover:-translate-y-2 transition">

      <div className="text-5xl mb-5">❤️</div>

      <h3 className="text-2xl font-bold text-[#800020] mb-3">
        Student First
      </h3>

      <p className="text-gray-600 leading-7">
        We focus on every child's academic progress, confidence,
        well-being, and overall development.
      </p>

    </div>

    <div className="bg-white rounded-3xl shadow-lg border p-8 hover:-translate-y-2 transition">

      <div className="text-5xl mb-5">🌍</div>

      <h3 className="text-2xl font-bold text-[#800020] mb-3">
        Holistic Development
      </h3>

      <p className="text-gray-600 leading-7">
        Beyond academics, our faculty encourages leadership, creativity,
        sports, and life skills.
      </p>

    </div>

    <div className="bg-white rounded-3xl shadow-lg border p-8 hover:-translate-y-2 transition">

      <div className="text-5xl mb-5">📚</div>

      <h3 className="text-2xl font-bold text-[#800020] mb-3">
        Lifelong Learning
      </h3>

      <p className="text-gray-600 leading-7">
        Teachers regularly participate in professional development to
        bring the latest teaching practices into the classroom.
      </p>

    </div>

    <div className="bg-white rounded-3xl shadow-lg border p-8 hover:-translate-y-2 transition">

      <div className="text-5xl mb-5">🤝</div>

      <h3 className="text-2xl font-bold text-[#800020] mb-3">
        Strong Partnerships
      </h3>

      <p className="text-gray-600 leading-7">
        We work closely with parents to create a supportive learning
        environment for every student.
      </p>

    </div>

  </div>

</section>
                {/* Principal */}

        {principal && (

          <section className="mb-24">

            <div className="grid lg:grid-cols-2 gap-12 items-center bg-white rounded-3xl shadow-xl overflow-hidden">

              {/* Principal Photo */}

              <div className="h-full min-h-[500px] bg-gradient-to-br from-[#800020] to-[#5c0017] flex items-center justify-center">

                {principal.photo ? (

                  <img
                    src={principal.photo}
                    alt={principal.name}
                    className="w-full h-full object-cover"
                  />

                ) : (

                  <div className="text-white text-9xl">
                    👩‍🏫
                  </div>

                )}

              </div>

              {/* Principal Details */}

              <div className="p-10">

                <span className="uppercase tracking-[0.3em] text-sm text-[#800020] font-semibold">
                  Leadership
                </span>

                <h2 className="text-5xl font-bold mt-4 text-[#800020]">
                  {principal.name}
                </h2>

                <p className="text-2xl text-gray-500 mt-3">
                  {principal.designation}
                </p>

                <div className="mt-8 space-y-5">

                  <div>
                    <span className="font-semibold text-gray-700">
                      Qualification
                    </span>

                    <p>{principal.qualification}</p>
                  </div>

                  <div>
                    <span className="font-semibold text-gray-700">
                      Experience
                    </span>

                    <p>{principal.experience}</p>
                  </div>

                  <div>
                    <span className="font-semibold text-gray-700">
                      Email
                    </span>

                    <p>{principal.email}</p>
                  </div>

                </div>

                <div className="mt-10">

                  <h3 className="text-xl font-bold text-[#800020] mb-4">
                    Message from the Principal
                  </h3>

                  <p className="leading-8 text-gray-600">
                    {principal.bio}
                  </p>

                </div>

              </div>

            </div>

          </section>

        )}
        {/* Leadership Team */}

        {leadership.length > 0 && (
          <section className="mb-24">

            <div className="text-center mb-12">

              <span className="uppercase tracking-[0.3em] text-[#800020] text-sm font-semibold">
                Administration
              </span>

              <h2 className="text-4xl font-bold text-[#800020] mt-4">
                Leadership Team
              </h2>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {leadership.map((member) => (
                <FacultyCard
                  key={member.id}
                  faculty={member}
                />
              ))}

            </div>

          </section>
        )}

        {/* Teaching Staff */}

        {teachers.length > 0 && (
          <section className="mb-24">

            <div className="text-center mb-12">

              <span className="uppercase tracking-[0.3em] text-[#800020] text-sm font-semibold">
                Academic Excellence
              </span>

              <h2 className="text-4xl font-bold text-[#800020] mt-4">
                Teaching Staff
              </h2>

              <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
                Our experienced educators inspire students through innovative
                teaching, individual attention, and a passion for lifelong learning.
              </p>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {teachers.map((teacher) => (
                <FacultyCard
                  key={teacher.id}
                  faculty={teacher}
                />
              ))}

            </div>

          </section>
        )}

        {/* Support Staff */}

        {support.length > 0 && (
          <section className="mb-24">

            <div className="text-center mb-12">

              <span className="uppercase tracking-[0.3em] text-[#800020] text-sm font-semibold">
                Student Support
              </span>

              <h2 className="text-4xl font-bold text-[#800020] mt-4">
                Support Staff
              </h2>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {support.map((member) => (
                <FacultyCard
                  key={member.id}
                  faculty={member}
                />
              ))}

            </div>

          </section>
        )}

      </main>
    </>
  );
}