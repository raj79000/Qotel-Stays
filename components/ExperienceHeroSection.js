"use client";

import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import "swiper/css";
import "swiper/css/navigation";

const ExperienceHeroSection = () => {
  const [current, setCurrent] = useState(0);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  // ✅ Static Dummy Data
  const experiences = [
    {
      id: 1,
      title: "Bonfire",
      description:
        "Experience cozy bonfire nights under the stars with music, warmth, and unforgettable memories.",
      image: "/images/bone-fire.jpeg",
    },
    {
      id: 2,
      title: "Candle Light Dinner",
      description:
        "Enjoy a romantic candlelight dinner with gourmet cuisine and an intimate ambiance.",
      image: "/images/candle-light-dinner.jpg",
    },
    {
      id: 3,
      title: "Exotic Culinary",
      description:
        "Savor exotic flavors and gourmet creations crafted to excite your senses.",
      image: "/images/culinary.webp",
    },
    {
      id: 4,
      title: "Horse Riding",
      description:
        "Explore scenic landscapes on horseback for a refreshing outdoor adventure.",
      image: "/images/horse-riding.jpeg",
    },
    {
      id: 5,
      title: "Jungle Safari",
      description:
        "Embark on an exciting jungle safari and discover wildlife in its natural habitat.",
      image: "/images/jungle-safari.jpg",
    },
  ];

  return (
    <section className="position-relative w-full overflow-hidden exp_sec mt-5">
      {/* Title */}
      <div className="text-center">
        <h2 className="align-title pink">
          Experiences
        </h2>
      </div>

      {/* Swiper */}
      <div className="position-relative w-100">
        <Swiper
          modules={[Navigation, Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => setCurrent(swiper.realIndex)}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          loop
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          className="w-full h-full"
        >
          {experiences.map((exp, index) => (
            <SwiperSlide key={exp.id}>
              <div className="relative w-full h-[450px]">
                <Image
                  height={400}
                  width={1500}
                  src={exp.image}
                  alt={exp.title}
                  className="w-100 experience-image"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Arrows */}
        <div className="experience-slider-controls">
          <button
            ref={prevRef}
            className="bg-white p-2 rounded hover:bg-gray-200 transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            ref={nextRef}
            className="bg-white p-2 rounded hover:bg-gray-200 transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Caption Section */}
<div className="px-4 py-4">
      <div className="row">
        <div className="col-md-4">
          <div>
            <h3 className="font-serif mb-2 fw-semibold pink h5">
              {experiences[current].title}
            </h3>
            <p className="italic text-lg">stories come alive.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="text-sm text-gray-700">
            {experiences[current].description}
          </div>
        </div>
        <div className="col-md-4">
          <div className="flex text-end">
            <Link
              href="#"
              className="inline-flex items-center text-sm pink underline"
            >
              explore <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>
</div>
    </section>
  );
};

export default ExperienceHeroSection;