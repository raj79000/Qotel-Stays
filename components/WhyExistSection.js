"use client";

import { useState, useEffect, useRef } from "react";

export default function WhyExistSection() {
 const [activeTab, setActiveTab] = useState("revenue");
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

const mediaContent = {
  owner: { type: "image", src: "/images/podcast-img.jpg" },
  revenue: { type: "image", src: "/images/podcast-img.jpg" },
  data: { type: "image", src: "/images/podcast-img.jpg" },
  transparent: { type: "image", src: "/images/podcast-img.jpg" },
};

  return (
    <section ref={sectionRef} className="why-section position-relative py-5">

      <div className="container text-center">

         <h2 className={`why-title mb-2 slide-down ${visible ? "show" : ""}`}>
          WHY WE EXIST?
        </h2>
        <p className={`why-subtitle mb-4 slide-down ${visible ? "show" : ""}`}>
          To manage hotels the way owners would.
        </p>

        {/* Tabs */}
        <div className="d-flex justify-content-center flex-wrap gap-3 mb-5">

          <button
            className={`why-tab ${activeTab === "owner" ? "active" : ""}`}
            onClick={() => setActiveTab("owner")}
          >
            Owner-first
          </button>

          <button
            className={`why-tab ${activeTab === "revenue" ? "active" : ""}`}
            onClick={() => setActiveTab("revenue")}
          >
            Revenue-led
          </button>

          <button
            className={`why-tab ${activeTab === "data" ? "active" : ""}`}
            onClick={() => setActiveTab("data")}
          >
            Data-driven
          </button>

          <button
            className={`why-tab ${activeTab === "transparent" ? "active" : ""}`}
            onClick={() => setActiveTab("transparent")}
          >
            Transparent
          </button>

        </div>

        {/* Video Box */}
       <div className="video-wrapper mx-auto position-relative">

  <div key={activeTab} className="media-animate">

    {mediaContent[activeTab].type === "video" ? (
      <video
        src={mediaContent[activeTab].src}
        controls
        className="w-100"
      />
    ) : (
      <div className="media-image position-relative">

        <img
          src={mediaContent[activeTab].src}
          alt="Media content"
          className="img-fluid w-100"
        />

        <div className="media-overlay"></div>

        <div className="play-button">
          <div className="play-circle">
            <div className="play-triangle"></div>
          </div>
        </div>

      </div>
    )}

  </div>

</div>

      </div>

    </section>
  );
}