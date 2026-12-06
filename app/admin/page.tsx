"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  const [stats, setStats] = useState({
    admissions: 0,
    messages: 0,
    notices: 0,
    gallery: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardStats() {
      setLoading(true);

      const [
        admissionsResult,
        messagesResult,
        noticesResult,
        galleryResult,
      ] = await Promise.all([
        supabase
          .from("admission")
          .select("id", { count: "exact", head: true }),

        supabase
          .from("contact_messages")
          .select("id", { count: "exact", head: true }),

        supabase
          .from("notices")
          .select("id", { count: "exact", head: true }),

        supabase
          .from("gallery")
          .select("id", { count: "exact", head: true }),
      ]);

      setStats({
        admissions: admissionsResult.count ?? 0,
        messages: messagesResult.count ?? 0,
        notices: noticesResult.count ?? 0,
        gallery: galleryResult.count ?? 0,
      });

      setLoading(false);
    }

    fetchDashboardStats();
  }, []);

  const statCards = [
    {
      title: "Admission Applications",
      value: stats.admissions,
      icon: "📄",
      description: "Total applications received",
      href: "/admin/admissions",
    },
    {
      title: "Contact Messages",
      value: stats.messages,
      icon: "✉️",
      description: "Messages submitted online",
      href: "/admin/messages",
    },
    {
      title: "School Notices",
      value: stats.notices,
      icon: "📢",
      description: "Notices published",
      href: "/admin/notices",
    },
    {
      title: "Gallery Items",
      value: stats.gallery,
      icon: "🖼️",
      description: "Photos in the gallery",
      href: "/admin/gallery",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl">

      {/* Dashboard Header */}

      <section className="mb-10">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#741C32]">
              Administration Portal
            </p>

            <h1 className="mt-3 text-4xl font-bold text-gray-900 lg:text-5xl">
              Admin Dashboard
            </h1>

            <p className="mt-4 max-w-2xl text-gray-600">
              Manage school admissions, contact messages, notices,
              gallery content, and website information from one place.
            </p>

          </div>

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center justify-center rounded-xl border border-[#741C32] px-6 py-3 font-semibold text-[#741C32] transition hover:bg-[#741C32] hover:text-white"
          >
            View School Website ↗
          </Link>

        </div>

      </section>

      {/* Welcome Banner */}

      <section className="mb-10">

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#741C32] to-[#0f3a19] p-8 text-white shadow-xl lg:p-10">

          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/10" />

          <div className="relative">

            <p className="font-semibold text-yellow-300">
              Welcome back
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              Sunshine Model School Administration
            </h2>

            <p className="mt-4 max-w-3xl leading-7 text-white/80">
              Review new applications, respond to school enquiries,
              publish important notices, and keep website content
              up to date.
            </p>

          </div>

        </div>

      </section>

      {/* Statistics */}

      <section className="mb-12">

        <div className="mb-6">

          <h2 className="text-2xl font-bold text-gray-900">
            Website Overview
          </h2>

          <p className="mt-1 text-gray-500">
            Live information from the school database
          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

          {statCards.map((card) => (

            <Link
              key={card.title}
              href={card.href}
              className="group rounded-3xl border bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="flex items-start justify-between">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#741C32]/10 text-3xl">
                  {card.icon}
                </div>

                <span className="text-xl text-gray-300 transition group-hover:text-[#741C32]">
                  →
                </span>

              </div>

              <h3 className="mt-7 text-4xl font-bold text-[#741C32]">

                {loading ? (

                  <span className="inline-block h-10 w-16 animate-pulse rounded-lg bg-gray-200" />

                ) : (

                  card.value

                )}

              </h3>

              <p className="mt-3 font-bold text-gray-800">
                {card.title}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {card.description}
              </p>

            </Link>

          ))}

        </div>

      </section>

      {/* Management */}

      <section>

        <div className="mb-6">

          <h2 className="text-2xl font-bold text-gray-900">
            Quick Management
          </h2>

          <p className="mt-1 text-gray-500">
            Access frequently used administration tools
          </p>

        </div>

        <div className="grid gap-6 lg:grid-cols-2">

          {/* Admissions */}

          <div className="rounded-3xl border bg-white p-8 shadow-sm">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-3xl">
              📄
            </div>

            <h3 className="mt-6 text-2xl font-bold text-gray-900">
              Admission Management
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              Review submitted applications, inspect student and
              parent details, and approve or reject applications.
            </p>

            <Link
              href="/admin/admissions"
              className="mt-7 inline-flex rounded-xl bg-[#741C32] px-6 py-3 font-semibold text-white transition hover:bg-[#650019]"
            >
              Manage Admissions
            </Link>

          </div>

          {/* Messages */}

          <div className="rounded-3xl border bg-white p-8 shadow-sm">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
              ✉️
            </div>

            <h3 className="mt-6 text-2xl font-bold text-gray-900">
              Contact Messages
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              View enquiries submitted through the school website
              and follow up with parents and visitors.
            </p>

            <Link
              href="/admin/messages"
              className="mt-7 inline-flex rounded-xl bg-[#741C32] px-6 py-3 font-semibold text-white transition hover:bg-[#650019]"
            >
              View Messages
            </Link>

          </div>

          {/* Notices */}

          <div className="rounded-3xl border bg-white p-8 shadow-sm">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 text-3xl">
              📢
            </div>

            <h3 className="mt-6 text-2xl font-bold text-gray-900">
              Notice Management
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              Publish school announcements and keep students and
              parents informed about important updates.
            </p>

            <Link
              href="/admin/notices"
              className="mt-7 inline-flex rounded-xl bg-[#741C32] px-6 py-3 font-semibold text-white transition hover:bg-[#650019]"
            >
              Manage Notices
            </Link>

          </div>

          {/* Gallery */}

          <div className="rounded-3xl border bg-white p-8 shadow-sm">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-3xl">
              🖼️
            </div>

            <h3 className="mt-6 text-2xl font-bold text-gray-900">
              Gallery Management
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              Manage photographs that showcase school activities,
              celebrations, achievements, and campus life.
            </p>

            <Link
              href="/admin/gallery"
              className="mt-7 inline-flex rounded-xl bg-[#741C32] px-6 py-3 font-semibold text-white transition hover:bg-[#650019]"
            >
              Manage Gallery
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}
