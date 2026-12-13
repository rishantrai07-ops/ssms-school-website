"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  spanClass: string;
}

const silverJubileePhotos: GalleryPhoto[] = [
  {
    src: "/images/silver_jubilee/silver_jubilee1.jpeg",
    alt: "Sunshine Model School Silver Jubilee Celebration — Photograph 1",
    caption: "Silver Jubilee Celebrations — Sunshine Model School",
    spanClass: "md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto md:min-h-[420px]",
  },
  {
    src: "/images/silver_jubilee/silver_jubilee2.jpeg",
    alt: "Sunshine Model School Silver Jubilee Celebration — Photograph 2",
    caption: "25 Years of Learning for Enlightenment",
    spanClass: "aspect-[4/3] md:min-h-[200px]",
  },
  {
    src: "/images/silver_jubilee/silver_jubilee3.jpeg",
    alt: "Sunshine Model School Silver Jubilee Celebration — Photograph 3",
    caption: "Commemorating Our Educational Journey (2000–2026)",
    spanClass: "aspect-[4/3] md:min-h-[200px]",
  },
  {
    src: "/images/silver_jubilee/silver_jubilee4.jpeg",
    alt: "Sunshine Model School Silver Jubilee Celebration — Photograph 4",
    caption: "Students, Faculty, and Community Gathering",
    spanClass: "aspect-[4/3] md:min-h-[240px]",
  },
  {
    src: "/images/silver_jubilee/silver_jubilee5.jpeg",
    alt: "Sunshine Model School Silver Jubilee Celebration — Photograph 5",
    caption: "Silver Jubilee Moments at Sunshine Model School",
    spanClass: "md:col-span-2 aspect-[16/9] md:aspect-auto md:min-h-[240px]",
  },
  {
    src: "/images/silver_jubilee/silver_jubilee6.jpeg",
    alt: "Sunshine Model School Silver Jubilee Celebration — Photograph 6",
    caption: "Celebrating 25 Years of Excellence and Values",
    spanClass: "md:col-span-3 aspect-[16/9] md:aspect-[21/9]",
  },
];

export default function SilverJubileeGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + silverJubileePhotos.length) % silverJubileePhotos.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % silverJubileePhotos.length
    );
  }, []);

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

  return (
    <>
      {/* Editorial Photo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
        {silverJubileePhotos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className={`group relative overflow-hidden rounded-lg border border-[#E5DFD5] bg-[#FAF8F5] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164624] ${photo.spanClass}`}
            aria-label={`View ${photo.caption} in lightbox`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <p className="text-xs font-medium text-white tracking-wide">
                {photo.caption}
              </p>
              <span className="text-[10px] uppercase tracking-widest text-[#D4B763] mt-0.5 block">
                Click to enlarge
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-6"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Silver Jubilee Photo Lightbox"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close lightbox"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Previous photograph"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Next photograph"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-5xl w-full max-h-[82vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[68vh] sm:h-[74vh]">
              <Image
                src={silverJubileePhotos[selectedIndex].src}
                alt={silverJubileePhotos[selectedIndex].alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <div className="mt-4 text-center">
              <p className="text-sm text-white font-medium">
                {silverJubileePhotos[selectedIndex].caption}
              </p>
              <p className="text-xs text-white/60 mt-1">
                {selectedIndex + 1} / {silverJubileePhotos.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
