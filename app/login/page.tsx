"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setErrorMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setLoading(false);
      setErrorMessage(
        "Invalid email address or password. Please check your details and try again."
      );
      return;
    }

    window.location.replace("/admin");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0a2f14] via-[#1a5c2a] to-[#071a0a]">

      {/* Decorative Background */}

      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-yellow-400/10 blur-3xl" />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-5 py-12">

        <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">

          <div className="grid lg:grid-cols-2">

            {/* School Information */}

            <section className="hidden lg:flex min-h-[650px] flex-col justify-between bg-[#1a5c2a] p-12 text-white">

              <div>

                <div className="flex items-center gap-4">

                  <div className="relative h-20 w-20 overflow-hidden rounded-full bg-white">

                    <Image
                      src="/logo.png"
                      alt="Sunshine Model School logo"
                      fill
                      sizes="80px"
                      className="object-contain p-1"
                    />

                  </div>

                  <div>

                    <h2 className="text-2xl font-bold">
                      Sunshine Model School
                    </h2>

                    <p className="mt-1 text-white/70">
                      Learning for Enlightenment
                    </p>

                  </div>

                </div>

                <div className="mt-24">

                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-300">
                    Administration Portal
                  </p>

                  <h1 className="mt-5 text-5xl font-bold leading-tight">
                    Manage Your School
                    <br />
                    With Confidence
                  </h1>

                  <p className="mt-7 max-w-md text-lg leading-8 text-white/80">
                    Securely manage admissions, contact messages,
                    notices, gallery content, and important school
                    information from one place.
                  </p>

                </div>

              </div>

              <div className="border-t border-white/20 pt-7">

                <p className="text-sm text-white/70">
                  Authorized school personnel only
                </p>

              </div>

            </section>

            {/* Login Form */}

            <section className="flex min-h-[650px] items-center px-7 py-12 sm:px-12 lg:px-16">

              <div className="w-full">

                {/* Mobile Logo */}

                <div className="mb-10 text-center lg:hidden">

                  <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full border bg-white shadow">

                    <Image
                      src="/logo.png"
                      alt="Sunshine Model School logo"
                      fill
                      priority
                      sizes="80px"
                      className="object-contain p-1"
                    />

                  </div>

                  <h2 className="mt-4 text-xl font-bold text-[#1a5c2a]">
                    Sunshine Model School
                  </h2>

                </div>

                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#1a5c2a]">
                  Welcome Back
                </p>

                <h1 className="mt-3 text-4xl font-bold text-gray-900">
                  Admin Login
                </h1>

                <p className="mt-4 leading-7 text-gray-500">
                  Enter your authorized admin credentials to access
                  the school management dashboard.
                </p>

                {/* Error Message */}

                {errorMessage && (

                  <div
                    role="alert"
                    className="mt-7 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                  >
                    {errorMessage}
                  </div>

                )}

                <form
                  onSubmit={handleLogin}
                  className="mt-9 space-y-6"
                >

                  {/* Email */}

                  <div>

                    <label
                      htmlFor="email"
                      className="mb-2 block font-semibold text-gray-700"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      type="email"
                      placeholder="admin@sunshinemodelschool.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      className="w-full rounded-xl border border-gray-300 px-4 py-4 outline-none transition focus:border-[#1a5c2a] focus:ring-4 focus:ring-[#1a5c2a]/10"
                      required
                    />

                  </div>

                  {/* Password */}

                  <div>

                    <label
                      htmlFor="password"
                      className="mb-2 block font-semibold text-gray-700"
                    >
                      Password
                    </label>

                    <div className="relative">

                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        className="w-full rounded-xl border border-gray-300 px-4 py-4 pr-20 outline-none transition focus:border-[#1a5c2a] focus:ring-4 focus:ring-[#1a5c2a]/10"
                        required
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#1a5c2a] hover:text-[#0f3a19]"
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>

                    </div>

                  </div>

                  {/* Login Button */}

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#1a5c2a] py-4 font-semibold text-white transition hover:bg-[#0f3a19] disabled:cursor-not-allowed disabled:opacity-60"
                  >

                    {loading && (

                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />

                    )}

                    {loading ? "Signing In..." : "Sign In to Dashboard"}

                  </button>

                </form>

                <div className="mt-8 text-center">

                  <Link
                    href="/"
                    className="font-semibold text-[#1a5c2a] hover:underline"
                  >
                    ← Return to School Website
                  </Link>

                </div>

                <p className="mt-10 text-center text-xs leading-6 text-gray-400">
                  This portal is restricted to authorized Sunshine
                  Model School administrators.
                </p>

              </div>

            </section>

          </div>

        </div>

      </div>

    </main>
  );
}