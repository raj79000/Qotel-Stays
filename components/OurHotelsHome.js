"use client";

import { useState, useEffect, useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import Link from "next/link";
import Image from "next/image";

export default function OurHotelsHome() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        } else {
          setVisible(false); // reflect again
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const slides = [
    {
      title: "Qotel Comfort Chhatarpur",
      image: "/images/hotel-qotel-chattarpur.webp",
    },
    {
      title: "hotel Stay Villa, Mahipalpur",
      image: "/images/hotel-stay-villa.jpg",
    },
    {
      title: "Qotel Comfort IP Residency",
      image: "/images/qotel-comfort-ip-residency.jpg",
    },
    {
      title: "Qotel Comfort Ashok Vihar",
      image: "/images/qotel-comfort-ashok-vihar.jpg",
    },

    
    
   
    
  ];

  return (
    <section ref={sectionRef} className="what-section py-5">
      <div className="container text-center">

        <h2 className={`align-title pink mb-3 slide-down ${visible ? "show" : ""}`}>Our Hotels</h2>
        <p className={`section-subtitle mb-5 slide-down ${visible ? "show" : ""}`}>
Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. 
        </p>

        <Swiper
          slidesPerView={3}
          loop={true}
           pagination={{ clickable: true }}
          autoplay={true}
          spaceBetween={10}
          speed={800}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
          modules={[ Autoplay, Pagination]}
          className="hotel-swiper-slider pt-1 pb-5"
        >

          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div
                className="hotel-slider-card"
              >
                <Image src={slide.image} height={400} width={600} alt="slider image" />
                <div className="hotel-slider-content">
                  <p className="h5 fw-semibold pink">{slide.title}</p>
                  <div className="cta-btns mt-3">
                    <Link href="#" className="btn explore">Explore more</Link>
                    <Link href="#" className="btn book">Book Now</Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}

        </Swiper>

      </div>
    </section>
  );
}