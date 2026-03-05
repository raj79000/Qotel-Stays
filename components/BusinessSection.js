'use client'

import { useState, useEffect, useRef } from 'react'
import EnquiryModal from "@/components/EnquiryModal";
import { Swiper, SwiperSlide } from "swiper/react";
import { ArrowUp, ArrowDown } from "lucide-react";
import { Mousewheel, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function BusinessSection() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        } else {
          setVisible(false); // reflect when scroll back
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="business-section">
      <div className="container">
        <div className="row align-items-center gy-5">

          {/* LEFT CONTENT */}
          <div className={`col-lg-6 slide-left ${visible ? "show" : ""}`}>

            <h2 className="business-title mb-4">
              A GOOD HOTEL <br /> ASSET CAN STILL BE <br /> A BAD BUSINESS
            </h2>

            <p className="business-description mb-4">
              Most hotels don’t struggle because of location, design,
              or demand. They struggle because decisions are made
              without structure, visibility, and accountability.
            </p>

            <button
              className="btn btn-success px-5 fw-semibold"
              onClick={() => setOpen(true)}
            >
              ENQUIRE NOW
            </button>

          </div>

          {/* RIGHT IMAGE */}
            <div className={`col-lg-6 d-flex justify-content-center slide-right ${visible ? "show" : ""}`}>
              <div className="image-card position-relative">

                 <Swiper
                      direction="vertical"
                      slidesPerView={1}
                      loop={true}
                      mousewheel={{ forceToAxis: true }}
                      speed={800}
                      pagination={{
                        clickable: true,
                      }}
                      modules={[Mousewheel, Pagination]}
                      className="business-vertical-swiper"
                    >

                      <SwiperSlide>
                        <div className="business-slide">
                          <img src="/images/business/Card1.png" className="img-fluid w-100" />
                          <div className="slide-overlay"></div>
                          <div className="slide-text">
                            PRIME LOCATION,<br /> WEAK OCCUPANCY
                          </div>
                        </div>
                      </SwiperSlide>

                      <SwiperSlide>
                        <div className="business-slide">
                          <img src="/images/business/Card2.png" className="img-fluid w-100" />
                          <div className="slide-overlay"></div>
                          <div className="slide-text">
                            STRONG BRAND,<br /> LOW PROFIT
                          </div>
                        </div>
                      </SwiperSlide>

                      <SwiperSlide>
                        <div className="business-slide">
                          <img src="/images/business/Card3.png" className="img-fluid w-100" />
                          <div className="slide-overlay"></div>
                          <div className="slide-text">
                            GREAT ASSET,<br /> POOR STRATEGY
                          </div>
                        </div>
                      </SwiperSlide>

                    </Swiper>

                  {/* Vertical Arrows */}
                  {/* <div className="vertical-arrows">
                    <button onClick={() => swiperRef.current?.slidePrev()}>
                      <ArrowUp size={20} />
                    </button>

                    <button onClick={() => swiperRef.current?.slideNext()}>
                      <ArrowDown size={20} />
                    </button>
                  </div> */}

                </div>
              </div>
            </div>
          </div>

      <EnquiryModal show={open} onClose={() => setOpen(false)} />
    </section>
  );
}