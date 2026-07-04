"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const images = [
  "/images/campus1.png",
  "/images/campus2.png",
  "/images/campus3.png",
  "/images/campus4.png",
  "/images/campus5.png",
];

export default function HeroSlider() {
  return (
    <Swiper
      modules={[EffectFade, Autoplay, Pagination]}
      effect="fade"
      loop
      speed={1800}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      className="absolute inset-0"
    >
      {images.map((image, index) => (
        <SwiperSlide key={index}>
          <div className="relative w-full h-screen">

            <Image
              src={image}
              alt={`Campus ${index + 1}`}
              fill
              priority={index === 0}
              className="object-cover animate-slowZoom"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20" />

          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}