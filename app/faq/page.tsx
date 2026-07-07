"use client";

import { useEffect, useMemo, useState } from "react";

import PageHeader from "@/components/PageHeader";
import { supabase } from "@/lib/supabase";

export default function FAQPage() {

  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [activeCategory, setActiveCategory] = useState("All");

  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  useEffect(() => {
    fetchFAQs();
  }, []);

  async function fetchFAQs() {

    const { data } = await supabase
      .from("faq")
      .select("*")
      .eq("is_active", true)
      .order("display_order");

    setFaqs(data || []);

    setLoading(false);
  }

  const categories = useMemo(() => {

    return [
      "All",
      ...new Set(faqs.map((faq) => faq.category)),
    ];

  }, [faqs]);

  const filteredFAQs = faqs.filter((faq) => {

    const categoryMatch =
      activeCategory === "All" ||
      faq.category === activeCategory;

    const searchMatch =
      faq.question
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      faq.answer
        .toLowerCase()
        .includes(search.toLowerCase());

    return categoryMatch && searchMatch;

  });

  if (loading) {

    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading FAQs...
      </div>
    );

  }

  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        description="Find answers to the most common questions about Sunshine Model School."
      />

      <main className="max-w-6xl mx-auto px-6 py-20">
              {/* Search */}

        <section className="mb-12">

          <div className="bg-white rounded-3xl shadow-lg border p-8">

            <div className="text-center mb-8">

              <span className="uppercase tracking-[0.3em] text-[#800020] text-sm font-semibold">
                Help Center
              </span>

              <h2 className="text-4xl font-bold text-[#800020] mt-4">
                How Can We Help You?
              </h2>

              <p className="text-gray-600 mt-5 max-w-3xl mx-auto leading-8">
                Browse frequently asked questions or search for answers
                related to admissions, academics, fees, transportation,
                and school facilities.
              </p>

            </div>

            {/* Search Box */}

            <div className="max-w-2xl mx-auto">

              <input
                type="text"
                placeholder="Search FAQs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-2xl p-5 text-lg focus:outline-none focus:ring-2 focus:ring-[#800020]"
              />

            </div>

          </div>

        </section>

        {/* Categories */}

        <section className="mb-16">

          <div className="flex flex-wrap justify-center gap-4">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition
                ${
                  activeCategory === category
                    ? "bg-[#800020] text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>

            ))}

          </div>

        </section>
                {/* FAQ Accordion */}

        <section className="mb-20">

          <div className="space-y-5">

            {filteredFAQs.length === 0 ? (

              <div className="bg-white rounded-3xl shadow border p-10 text-center">

                <div className="text-6xl mb-5">
                  🔍
                </div>

                <h3 className="text-2xl font-bold text-[#800020]">
                  No FAQs Found
                </h3>

                <p className="text-gray-600 mt-4">
                  Try a different search term or category.
                </p>

              </div>

            ) : (

              filteredFAQs.map((faq) => (

                <div
                  key={faq.id}
                  className="bg-white rounded-3xl shadow border overflow-hidden transition-all"
                >

                  <button
                    onClick={() =>
                      setOpenQuestion(
                        openQuestion === faq.id ? null : faq.id
                      )
                    }
                    className="w-full flex justify-between items-center p-8 text-left hover:bg-gray-50 transition"
                  >

                    <div>

                      <span className="text-sm uppercase tracking-wider text-[#800020] font-semibold">
                        {faq.category}
                      </span>

                      <h3 className="text-xl font-bold mt-2">
                        {faq.question}
                      </h3>

                    </div>

                    <div className="text-3xl text-[#800020]">

                      {openQuestion === faq.id ? "−" : "+"}

                    </div>

                  </button>

                  {openQuestion === faq.id && (

                    <div className="px-8 pb-8 border-t">

                      <p className="pt-6 leading-8 text-gray-700">
                        {faq.answer}
                      </p>

                    </div>

                  )}

                </div>

              ))

            )}

          </div>

        </section>
                {/* Contact Section */}

        <section>

          <div className="bg-gradient-to-r from-[#800020] to-[#5c0017] rounded-3xl p-12 text-center text-white">

            <div className="text-6xl mb-6">
              💬
            </div>

            <h2 className="text-4xl font-bold mb-5">
              Still Need Help?
            </h2>

            <p className="max-w-3xl mx-auto text-white/90 leading-8 text-lg">
              If you couldn't find the answer you were looking for,
              our admissions team will be happy to assist you.
              Feel free to contact us by phone, email, or visit the
              school office during working hours.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-12">

              <div className="bg-white/10 rounded-2xl p-6">

                <div className="text-4xl mb-3">
                  📞
                </div>

                <h3 className="font-bold text-xl mb-2">
                  Call Us
                </h3>

                <p>
                  +91 96356 50048
                </p>

              </div>

              <div className="bg-white/10 rounded-2xl p-6">

                <div className="text-4xl mb-3">
                  📧
                </div>

                <h3 className="font-bold text-xl mb-2">
                  Email
                </h3>

                <p className="break-all">
                  info@sunshinemodelschool.in
                </p>

              </div>

              <div className="bg-white/10 rounded-2xl p-6">

                <div className="text-4xl mb-3">
                  📍
                </div>

                <h3 className="font-bold text-xl mb-2">
                  Visit Us
                </h3>

                <p>
                  Hatipotha, Alipurduar,
                  <br />
                  West Bengal
                </p>

              </div>

            </div>

          </div>

        </section>

      </main>
    </>
  );
}