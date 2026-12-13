"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import PageHeader from "../../components/PageHeader";
import { supabase } from "../../lib/supabase";

interface GalleryImage {
  id: number;
  title: string;
  description?: string | null;
  image_url: string;
  category: string;
  event_date?: string | null;
}

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    fetchImages();
  }, []);

  async function fetchImages() {
    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setImages((data as GalleryImage[]) || []);
  }

  const groupedImages = useMemo(() => {
    return images.reduce((acc: Record<string, GalleryImage[]>, image) => {
      const category = image.category || "School Activities";
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(image);
      return acc;
    }, {});
  }, [images]);

  // Flat list in display order for seamless prev/next navigation
  const orderedImages = useMemo(() => {
    return Object.values(groupedImages).flat();
  }, [groupedImages]);

  const openLightbox = useCallback(
    (imageId: number) => {
      const idx = orderedImages.findIndex((img) => img.id === imageId);
      if (idx !== -1) setSelectedIndex(idx);
    },
    [orderedImages]
  );

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + orderedImages.length) % orderedImages.length
    );
  }, [orderedImages.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % orderedImages.length
    );
  }, [orderedImages.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeImage = selectedIndex !== null ? orderedImages[selectedIndex] : null;

  return (
    <>
      <PageHeader
        title="School Gallery"
        description="Explore school events, activities, celebrations, and achievements."
      />

      <main className="max-w-7xl mx-auto px-6 py-20">
        {images.length === 0 ? (
          <div className="bg-white rounded-3xl border p-12 text-center shadow-sm">
            <div className="text-7xl mb-4">📷</div>

            <h2 className="text-3xl font-bold text-[#741C32] mb-3">
              No Images Available
            </h2>

            <p className="text-gray-500">
              Gallery images will appear here once uploaded.
            </p>
          </div>
        ) : (
          <div className="space-y-16">
            {Object.entries(groupedImages).map(([category, categoryImages]) => (
              <section key={category}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-2 h-10 bg-[#741C32] rounded-full" />

                  <h2 className="text-3xl sm:text-4xl font-bold text-[#741C32]">
                    {category}
                  </h2>

                  <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                    {categoryImages.length} Photos
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {categoryImages.map((image) => (
                    <button
                      key={image.id}
                      type="button"
                      onClick={() => openLightbox(image.id)}
                      className="group bg-white rounded-2xl overflow-hidden shadow-sm border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#741C32]"
                      aria-label={`View ${image.title} in full screen`}
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={image.image_url}
                          alt={image.title}
                          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                      </div>

                      <div className="p-3">
                        <h3 className="font-medium text-sm text-center text-gray-800 line-clamp-1">
                          {image.title}
                        </h3>
                        {image.description && (
                          <p className="text-xs text-gray-500 text-center mt-1 line-clamp-1">
                            {image.description}
                          </p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      {/* Full-Screen Lightbox Overlay */}
      {activeImage && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-6"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Image Lightbox"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
            aria-label="Close lightbox"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Previous Button */}
          {orderedImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
              aria-label="Previous image"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Next Button */}
          {orderedImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
              aria-label="Next image"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Image & Metadata */}
          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.image_url}
              alt={activeImage.title}
              className="max-h-[75vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
            />

            <div className="mt-4 text-center max-w-2xl px-4">
              <h3 className="text-base sm:text-lg font-semibold text-white">
                {activeImage.title}
              </h3>
              {activeImage.description && (
                <p className="text-xs sm:text-sm text-white/80 mt-1">
                  {activeImage.description}
                </p>
              )}
              <p className="text-xs text-white/60 mt-1.5">
                {activeImage.category}
                {activeImage.event_date ? ` • ${activeImage.event_date}` : ""}
                {` • ${selectedIndex + 1} / ${orderedImages.length}`}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
