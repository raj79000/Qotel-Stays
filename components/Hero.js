// "use client";
// import Image from "next/image";

// export default function Hero() {
//   return (
//     <section className="hero-section d-flex align-items-center justify-content-center text-center text-white">
//       <div className="hero-overlay"></div>
//         <Image src="/images/main-banner.jpeg"
//         height={800} width={2000} alt="banner image" className="w-100 banner-main-image zoom1" />
//       <button className="hero-book-now">Book Now</button>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export default function Hero() {
  return (
    <section className="hero-section d-flex align-items-center justify-content-center text-center text-white">
      
      <div className="hero-overlay"></div>

      <Swiper
        modules={[Autoplay, Pagination, EffectFade, Navigation]}
        slidesPerView={1}
        loop={true}
        effect="fade"
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        navigation={false}
        pagination={false}
        className="w-100"
      >
        <SwiperSlide>
          <Image
            src="/images/main-banner.jpeg"
            height={800}
            width={2000}
            alt="banner image 1"
            className="w-100 banner-main-image zoom1"
            priority
          />
        </SwiperSlide>

       

        <SwiperSlide>
          <Image
            src="/images/green-mountain.jpg"
            height={800}
            width={2000}
            alt="banner image 1"
            className="w-100 banner-main-image zoom1"
            priority
          />
        </SwiperSlide>

        

        {/* <SwiperSlide>
          <Image
            src="/images/main-banner-1.jpeg"
            height={800}
            width={2000}
            alt="banner image 3"
            className="w-100 banner-main-image zoom1"
          />
        </SwiperSlide> */}
      </Swiper>

      <button className="hero-book-now">Book Now</button>
    </section>
  );
}