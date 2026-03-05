"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import { QuoteIcon } from "lucide-react";

const TESTIMONIALS_DATA = [
    {
        id: 1,
        name: "John Doe",
        description: "Amazing experience! Highly recommended for everyone.",
        image: "/images/testi.jpg",
        rating: 5,
    },
    {
        id: 2,
        name: "Sarah Smith",
        description: "Great service and wonderful staff. Will definitely visit again.",
        image: "/images/testi.jpg",
        rating: 5,
    },
    {
        id: 3,
        name: "Mike Johnson",
        description: "Good value for money. Beautiful location and clean rooms.",
       image: "/images/testi.jpg",
        rating: 4,
    },
    {
        id: 4,
        name: "Samuel Green",
        description: "A memorable stay with excellent amenities and friendly staff.",
        image: "/images/testi.jpg",
        rating: 4,
    },
];

export default function Testimonials() {
    return (
        <section className="testimonials-sec sec-padding mt-4" data-aos="fade-up">
            <div className="container">
                <div className="global-heading-sec text-center">
                    <div className="row justify-content-center mb-0">
                        <div className="col-md-9 md-offset-1">
                            <h2 className="align-title pink">Testimonials</h2>
                        </div>
                    </div>
                </div>
                <div className="winter-sec">
                    <div className="row justify-content-center">
                        <div className="col-md-12">
                            <Swiper
                                modules={[Navigation, Pagination]}
                                spaceBetween={20}
                                slidesPerView={1}
                                loop={true}
                                navigation={false}
                                 pagination={{ clickable: true }}
                                breakpoints={{
                                    500: { slidesPerView: 1 },
                                    767: { slidesPerView: 2 },
                                    991: { slidesPerView: 3 },
                                    1200: { slidesPerView: 3 },
                                }}
                                className="testimonial-section-slider-over"
                            >
                                {TESTIMONIALS_DATA.map((testi) => (
                                    <SwiperSlide key={testi.id}>
                                        <div className="testimonial-box text-center">
                                            <Image
                                            height={100}
                                            width={100}

                                            src={testi.image} alt={testi.name} className="testimonial-img" />
                                           
                                            <p className="text-center">{testi.description}</p>
                                             <h3 className="winter-box-heading text-center">
                                                <QuoteIcon className="quote-icon mb-2 me-2" />
                                                {testi.name}</h3>
                                            {/* <div className="rating">{'⭐'.repeat(testi.rating)}</div> */}
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
