'use client'

import { Eye, GitGraph, Globe, HeartHandshake, Hotel, Smile, Target } from 'lucide-react';
import { useState, useEffect, useRef } from 'react'
// import EnquiryModal from "@/components/EnquiryModal";

export default function PhilosophySection() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
      } else {
        setVisible(false); // 👈 This makes it reflect again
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
    <section ref={sectionRef} className="align-section text-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <h2 className={`mb-4 align-title pink fade-up ${visible ? "show" : ""}`}>
              About Us
            </h2>

            <p className={`align-description fade-up delay-1 ${visible ? "show" : ""}`}>
             Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
            </p>
          </div>
           
          </div>
        </div>

      {/* <EnquiryModal show={open} onClose={() => setOpen(false)} /> */}
    </section>
  );
}