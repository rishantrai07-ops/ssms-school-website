"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { supabase } from "@/lib/supabase";
import LogoutButton from "@/components/LogoutButton";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    async function checkUser() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        window.location.replace("/login");
        return;
      }

      setLoading(false);
    }

    checkUser();
  }, []);

  // Close the mobile sidebar after changing pages

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const navigation = [
    { name: "Dashboard", href: "/admin", icon: "🏠" },
    { name: "Admissions", href: "/admin/admissions", icon: "📄" },
    { name: "Messages", href: "/admin/messages", icon: "✉️" },
    { name: "Notices", href: "/admin/notices", icon: "📢" },
    { name: "Gallery", href: "/admin/gallery", icon: "🖼️" },
    { name: "Silver Jubilee", href: "/admin/silver-jubilee", icon: "🥈" },
    { name: "Faculty", href: "/admin/faculty", icon: "👩‍🏫" },
  ];

  function isActive(href: string) {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return pathname.startsWith(href);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">

        <div className="text-center">

          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#1a5c2a]/20 border-t-[#1a5c2a]" />

          <p className="mt-5 text-lg font-semibold text-[#1a5c2a]">
            Loading Admin Panel...
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Mobile Header */}

      <header className="sticky top-0 z-30 flex h-18 items-center justify-between border-b bg-white px-5 py-4 shadow-sm lg:hidden">

        <div className="flex items-center gap-3">

          <div className="relative h-11 w-11 overflow-hidden rounded-full border bg-white">

            <Image
              src="/logo.png"
              alt="Sunshine Model School logo"
              width={44}
              height={44}
              className="h-11 w-11 rounded-full object-contain"
            />
          </div>

          <div>

            <h1 className="font-bold text-[#1a5c2a]">
              SSMS Admin
            </h1>

            <p className="text-xs text-gray-500">
              Administration Portal
            </p>

          </div>

        </div>

        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open admin navigation"
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1a5c2a] text-2xl text-white"
        >
          ☰
        </button>

      </header>

      {/* Mobile Overlay */}

      {sidebarOpen && (

        <button
          type="button"
          aria-label="Close admin navigation"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />

      )}

      {/* Sidebar */}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-gradient-to-b from-[#1a5c2a] to-[#0a2f14] text-white shadow-2xl transition-transform duration-300

        ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }

        lg:translate-x-0`}
      >

        {/* Sidebar Header */}

        <div className="border-b border-white/15 p-6">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <div className="relative h-14 w-14 overflow-hidden rounded-full bg-white shadow">

                <Image
                src="/logo.png"
                alt="Sunshine Model School logo"
                width={56}
                height={56}
                className="h-14 w-14 rounded-full bg-white object-contain p-1"
                />

              </div>

              <div>

                <h2 className="text-xl font-bold">
                  SSMS Admin
                </h2>

                <p className="mt-1 text-xs text-white/60">
                  School Management
                </p>

              </div>

            </div>

            {/* Mobile Close Button */}

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close admin navigation"
              className="text-2xl text-white/80 lg:hidden"
            >
              ✕
            </button>

          </div>

        </div>

        {/* Navigation */}

        <nav className="flex-1 space-y-2 overflow-y-auto p-5">

          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
            Main Menu
          </p>

          {navigation.map((item) => {

            const active = isActive(item.href);

            return (

              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-4 rounded-xl px-4 py-4 font-medium transition

                ${
                  active
                    ? "bg-white text-[#1a5c2a] shadow-lg"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >

                <span className="text-xl">
                  {item.icon}
                </span>

                <span>
                  {item.name}
                </span>

                {active && (

                  <span className="ml-auto">
                    →
                  </span>

                )}

              </Link>

            );

          })}

        </nav>

        {/* Sidebar Footer */}

        <div className="border-t border-white/15 p-5">

          <Link
            href="/"
            target="_blank"
            className="mb-4 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            🌐 View School Website
          </Link>

          <LogoutButton />

          <p className="mt-5 text-center text-xs text-white/40">
            Sunshine Model School
          </p>

        </div>

      </aside>

      {/* Main Content */}

      <main className="min-h-screen p-5 sm:p-8 lg:ml-72 lg:p-10">

        {children}

      </main>

    </div>
  );
}
