"use client";

import { useState, useEffect, useRef } from "react";

export default function PortfolioSection() {
   const [visible, setVisible] = useState(false);
      const sectionRef = useRef(null);
      const videoRef = useRef(null);
      const [isPlaying, setIsPlaying] = useState(false);

      const handlePlay = () => {
        if (videoRef.current) {
          videoRef.current.play();
          setIsPlaying(true);
        }
      };
    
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



  return (
    <section ref={sectionRef} className="portfolio-section py-5">
      <div className="container text-center">

        {/* Heading */}
        <h2 className={`section-title mb-3 slide-down ${visible ? "show" : ""}`}>PORTFOLIO</h2>
        <p className={`section-subtitle mb-5 slide-down ${visible ? "show" : ""}`}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
        </p>

        <div className="row align-items-center gy-5">

          {/* LEFT CARD */}
          <div className="col-lg-4">

            <div className={`portfolio-card text-start mx-auto slide-left ${visible ? "show" : ""}`}>

              <div className="portfolio-thumb">
                <img
                  src="/images/hotel-img.png"
                  alt="Hotel"
                  className="img-fluid w-100 my-hotel-section"
                />
              </div>

              <div className={`p-3 text-center`}>

                <h5 className={`fw-bold mb-2 text-success`}>
                  Radisson Blu Hotel, Kaushambi
                </h5>

                <p className="portfolio-desc">
                  We are a luxury, fashion, and lifestyle brand that is not just
                  part of the hotel business but is a statement of individuality
                </p>

                <div className="d-flex gap-2 flex-wrap justify-content-center">
                  <button className="btn btn-outline-dark">
                    Explore More
                  </button>
                  <button className="btn btn-success">
                    Book Now
                  </button>
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT FEATURED IMAGE */}
          <div className="col-lg-8">

            <div className={`featured-image position-relative slide-right ${visible ? "show" : ""}`}>

              {/* Video */}
              <video
                ref={videoRef}
                className="featured-video"
                playsInline
                controls={isPlaying}
                poster="/images/thumb.png"
              >
                <source src="/images/video/banner.mp4" type="video/mp4" />
              </video>

              {/* Overlay (only show before play) */}
              {!isPlaying && <div className="featured-overlay"></div>}

              {/* Play Button (only before play) */}
              {!isPlaying && (
                <div className="play-button" onClick={handlePlay}>
                  <div className="play-circle">
                    <div className="play-triangle"></div>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}