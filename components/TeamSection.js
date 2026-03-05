"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

export default function TeamSection() {
        const swiperRef = useRef(null);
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
  

  const team = [
    { name: "Romesh Koul", role: "Founder", image: "/images/team/img1.png" },
    { name: "Karan Jain", role: "Director", image: "/images/team/img2.png" },
    { name: "Rattan Keswani", role: "Advisor", image: "/images/team/img3.png" },
    { name: "Nakul Sharma", role: "Director", image: "/images/team/img4.png" },
    { name: "Romesh Koul", role: "Founder", image: "/images/team/img1.png" },
    { name: "Karan Jain", role: "Director", image: "/images/team/img2.png" },
    { name: "Rattan Keswani", role: "Advisor", image: "/images/team/img3.png" },
    { name: "Nakul Sharma", role: "Director", image: "/images/team/img4.png" },
    { name: "Romesh Koul", role: "Founder", image: "/images/team/img1.png" },
    { name: "Karan Jain", role: "Director", image: "/images/team/img2.png" },
    { name: "Rattan Keswani", role: "Advisor", image: "/images/team/img3.png" },
    { name: "Nakul Sharma", role: "Director", image: "/images/team/img4.png" },
    { name: "Romesh Koul", role: "Founder", image: "/images/team/img1.png" },
    { name: "Karan Jain", role: "Director", image: "/images/team/img2.png" },
    { name: "Rattan Keswani", role: "Advisor", image: "/images/team/img3.png" },
    { name: "Nakul Sharma", role: "Director", image: "/images/team/img4.png" },
    { name: "Romesh Koul", role: "Founder", image: "/images/team/img1.png" },
    { name: "Karan Jain", role: "Director", image: "/images/team/img2.png" },
    { name: "Rattan Keswani", role: "Advisor", image: "/images/team/img3.png" },
    { name: "Nakul Sharma", role: "Director", image: "/images/team/img4.png" },
    { name: "Romesh Koul", role: "Founder", image: "/images/team/img1.png" },
    { name: "Karan Jain", role: "Director", image: "/images/team/img2.png" },
    { name: "Rattan Keswani", role: "Advisor", image: "/images/team/img3.png" },
    { name: "Nakul Sharma", role: "Director", image: "/images/team/img4.png" },
    { name: "Romesh Koul", role: "Founder", image: "/images/team/img1.png" },
    { name: "Karan Jain", role: "Director", image: "/images/team/img2.png" },
    { name: "Rattan Keswani", role: "Advisor", image: "/images/team/img3.png" },
    { name: "Nakul Sharma", role: "Director", image: "/images/team/img4.png" },
    { name: "Romesh Koul", role: "Founder", image: "/images/team/img1.png" },
    { name: "Karan Jain", role: "Director", image: "/images/team/img2.png" },
    { name: "Rattan Keswani", role: "Advisor", image: "/images/team/img3.png" },
    { name: "Nakul Sharma", role: "Director", image: "/images/team/img4.png" },
    
   
  ];

  return (
    <section ref={sectionRef} className="team-section py-5">
      <div className="container">
      
         <div className={`our-team slide-right ${visible ? "show" : ""}`}>
            <h2 className="section-title mb-3">OUR TEAM</h2>
            <p className="section-subtitle mb-5">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.
            </p>
          </div>
        <Swiper
          slidesPerView="auto"
          spaceBetween={30}
          className="team-swiper"
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          modules={[Navigation]}
          breakpoints={{
            0: {
              slidesPerView: 1,   // Mobile
            },
            768: {
              slidesPerView: 2,   // Tablet
            },
            1024: {
              slidesPerView: "auto",  // Desktop
            },
          }}
        >
         

          {team.map((member, index) => (
            <SwiperSlide key={index}>
              <div className="team-card">
                <img
                  src={member.image}
                  alt={member.name}
                  className="img-fluid w-100"
                />

                <div className="team-overlay team-overlay-custom">
                  <div className="team-over-title">
                    <h4>{member.name}</h4>
                    <p>{member.role}</p>
                  </div>
                  <span className="view-profile">View Profile</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

         {/* Custom Arrows */}
        <div className="team-arrows">
          <button onClick={() => swiperRef.current.slidePrev()}>
            <ArrowLeft size={22} />
          </button>
          <button onClick={() => swiperRef.current.slideNext()}>
            <ArrowRight size={22} />
          </button>
        </div>

      </div>
    </section>
  );
}