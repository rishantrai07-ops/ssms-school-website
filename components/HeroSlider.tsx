"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const images = [
  { src: "/images/campus1.png", alt: "Sunshine Model School Campus and Grounds" },
  { src: "/images/campus2.png", alt: "Classroom Learning and Student Academics" },
  { src: "/images/campus3.png", alt: "Student Activities and Campus Courtyard" },
  { src: "/images/campus4.png", alt: "School Environment and Sports Grounds" },
  { src: "/images/campus5.png", alt: "Academic Assembly and School Gatherings" },
];

export default function HeroSlider() {
  return (
    <Swiper
      modules={[EffectFade, Autoplay, Pagination]}
      effect="fade"
      loop
      speed={2000}
      autoplay={{
        delay: 6000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      className="absolute inset-0 w-full h-full"
    >
      {images.map((img, index) => (
        <SwiperSlide key={index} className="relative w-full h-full">
          <div className="relative w-full h-full">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover animate-subtlePan"
            />
            {/* Deep Heritage Scrim with Forest-Green Undertone */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#581324]/90 via-[#741C32]/75 to-black/65" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
