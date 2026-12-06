"use client";

import { useState } from "react";
import PageHeader from "../../components/PageHeader";
import { schoolInfo } from "../../lib/SchoolData";
import Link from "next/link";

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    // Frontend validation
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!formData.subject.trim()) {
      setError("Please enter a subject.");
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setError("Please enter a message of at least 10 characters.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Contact Us"
        description="We're here to answer your questions and help you connect with Sunshine Model School."
      />

      <main className="max-w-7xl mx-auto px-6 py-20">

        {/* Contact Cards */}
        <section className="mb-16">
          <div className="grid md:grid-cols-3 gap-6">

            <a
              href={schoolInfo.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center hover:shadow-md transition group"
            >
              <div className="w-14 h-14 bg-[#F9F2F4] rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl group-hover:bg-[#741C32] transition-colors">
                📍
              </div>
              <h3 className="text-lg font-bold mb-2 text-[#741C32]">Address</h3>
              <p className="text-gray-600 text-sm leading-6">{schoolInfo.address}</p>
            </a>

            <a
              href={`tel:${schoolInfo.phone.replace(/\s/g, "")}`}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center hover:shadow-md transition group"
            >
              <div className="w-14 h-14 bg-[#F9F2F4] rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl group-hover:bg-[#741C32] transition-colors">
                📞
              </div>
              <h3 className="text-lg font-bold mb-2 text-[#741C32]">Phone</h3>
              <p className="text-gray-600 text-sm">{schoolInfo.phone}</p>
            </a>

            <a
              href={`mailto:${schoolInfo.email}`}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center hover:shadow-md transition group"
            >
              <div className="w-14 h-14 bg-[#F9F2F4] rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl group-hover:bg-[#741C32] transition-colors">
                📧
              </div>
              <h3 className="text-lg font-bold mb-2 text-[#741C32]">Email</h3>
              <p className="text-gray-600 text-sm break-all">{schoolInfo.email}</p>
            </a>

          </div>
        </section>

        {/* Contact Form + Office Hours */}
        <section className="mb-16">
          <div className="grid lg:grid-cols-3 gap-10">

            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10">

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                    ✅
                  </div>
                  <h3 className="text-2xl font-bold text-[#741C32] mb-3">Message Sent!</h3>
                  <p className="text-gray-600 mb-6 leading-7">
                    Thank you for reaching out. We&apos;ll get back to you within 1–2 working days.
                    For urgent enquiries, please call us at{" "}
                    <a href={`tel:${schoolInfo.phone.replace(/\s/g, "")}`} className="text-[#741C32] font-semibold">
                      {schoolInfo.phone}
                    </a>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-[#741C32] font-semibold hover:underline"
                  >
                    Send another message →
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-bold mb-2 text-[#741C32]">Send a Message</h2>
                  <p className="text-gray-500 mb-8 text-sm">Fields marked with <span className="text-red-500">*</span> are required.</p>

                  {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1.5">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full border border-gray-300 p-3.5 rounded-xl text-sm focus:outline-none focus:border-[#741C32] focus:ring-2 focus:ring-[#741C32]/20"
                          required
                          maxLength={100}
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="w-full border border-gray-300 p-3.5 rounded-xl text-sm focus:outline-none focus:border-[#741C32] focus:ring-2 focus:ring-[#741C32]/20"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1.5">
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full border border-gray-300 p-3.5 rounded-xl text-sm focus:outline-none focus:border-[#741C32] focus:ring-2 focus:ring-[#741C32]/20"
                          maxLength={15}
                        />
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-1.5">
                          Subject <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full border border-gray-300 p-3.5 rounded-xl text-sm focus:outline-none focus:border-[#741C32] focus:ring-2 focus:ring-[#741C32]/20 bg-white"
                          required
                        >
                          <option value="">Select a subject</option>
                          <option value="Admission Enquiry">Admission Enquiry</option>
                          <option value="Fee Enquiry">Fee Enquiry</option>
                          <option value="Academic Query">Academic Query</option>
                          <option value="Feedback">Feedback</option>
                          <option value="Complaint">Complaint</option>
                          <option value="General Enquiry">General Enquiry</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please describe your enquiry in detail..."
                        className="w-full border border-gray-300 p-3.5 rounded-xl text-sm focus:outline-none focus:border-[#741C32] focus:ring-2 focus:ring-[#741C32]/20 resize-none"
                        required
                        maxLength={2000}
                      />
                      <p className="text-xs text-gray-400 mt-1 text-right">
                        {formData.message.length}/2000
                      </p>
                    </div>

                    {/* Privacy notice */}
                    <p className="text-xs text-gray-500 leading-5">
                      By submitting this form, you consent to Sunshine Model School using your contact
                      details to respond to your enquiry. Your information will not be shared with
                      third parties.{" "}
                      <Link href="/about" className="text-[#741C32] hover:underline">
                        Learn more
                      </Link>.
                    </p>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto bg-[#741C32] text-white px-10 py-4 rounded-xl font-semibold hover:bg-[#0f3a19] transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-3 justify-center text-sm"
                    >
                      {loading && (
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      )}
                      {loading ? "Sending..." : "Send Message"}
                    </button>

                  </form>
                </>
              )}

            </div>

            {/* Office Hours */}
            <div className="bg-[#741C32] text-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold mb-6">Office Hours</h2>

              <div className="space-y-5">
                <div>
                  <h3 className="font-semibold">Monday – Friday</h3>
                  <p className="text-white/75 mt-1 text-sm">10:00 AM – 3:00 PM</p>
                </div>
                <div>
                  <h3 className="font-semibold">Saturday</h3>
                  <p className="text-white/75 mt-1 text-sm">10:00 AM – 12:00 PM</p>
                </div>
                <div>
                  <h3 className="font-semibold">Sunday</h3>
                  <p className="text-white/75 mt-1 text-sm">Closed</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/20">
                <h3 className="font-semibold mb-4">School Hours</h3>
                <div className="space-y-3 text-sm text-white/75">
                  <div className="flex justify-between">
                    <span>Mon – Fri</span>
                    <span>8:00 AM – 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>8:00 AM – 12:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/20">
                <p className="text-sm text-white/75 mb-3">Follow us on social media:</p>
                <div className="flex gap-3">
                  <a
                    href={schoolInfo.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg transition"
                  >
                    📸 Instagram
                  </a>
                  <a
                    href={schoolInfo.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg transition"
                  >
                    👥 Facebook
                  </a>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Map */}
        <section>
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-3xl font-bold text-center mb-8 text-[#741C32]">Find Us</h2>
            <div className="overflow-hidden rounded-xl shadow">
              <iframe
                src="https://maps.google.com/maps?q=Sunshine%20Model%20School%20Hatipotha%20Bazaar%20Alipurduar%20West%20Bengal%20736201&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sunshine Model School location"
              />
            </div>
            <div className="text-center mt-6">
              <a
                href={schoolInfo.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#741C32] text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-[#0f3a19] transition text-sm"
              >
                📍 Get Directions on Google Maps
              </a>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
