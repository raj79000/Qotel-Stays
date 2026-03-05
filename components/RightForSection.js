"use client";

import { useState, useEffect, useRef } from "react";
import EnquiryModal from "@/components/EnquiryModal";

export default function RightForSection() {
  const [open, setOpen] = useState(false);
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
  


  return (
    <section ref={sectionRef} className="rightfor-section">
      <div className="container">
        <div className="row align-items-start gy-5">

          {/* LEFT SIDE */}
          <div className={`col-lg-5 slide-right ${visible ? "show" : ""}`}>

            <h2 className="rightfor-title mb-4">
              WHO WE’RE <br /> RIGHT FOR?
            </h2>

            <p className="rightfor-desc mb-4">
              We work best with hotel owners who value structure,
              transparency, and long-term profitability.
            </p>

             <button className="btn btn-success px-5" onClick={() => setOpen(true)}>
              ENQUIRE NOW
            </button>

          </div>

          {/* RIGHT SIDE */}
          <div className={`col-lg-7 slide-left ${visible ? "show" : ""}`}>

            <div className="rightfor-item mb-4">
              <h5 className="rightfor-heading">
                An independent hotel owner seeking better control and performance
              </h5>
              <p>
                You want structured operations, clearer reporting, and
                decisions that improve profitability.
              </p>
            </div>

            <div className="rightfor-item mb-4">
              <h5 className="rightfor-heading">
                A developer preparing for a pre-opening or stabilisation phase
              </h5>
              <p>
                You need the right setup, team, and strategy from day one
                to avoid costly mistakes.
              </p>
            </div>

            <div className="rightfor-item mb-4">
              <h5 className="rightfor-heading">
                An owner of an underperforming asset looking for a turnaround
              </h5>
              <p>
                You know the asset has potential but needs sharper
                management and direction.
              </p>
            </div>

            <div className="rightfor-item">
              <h5 className="rightfor-heading">
                A hands-on owner who wants visibility, not blind reporting
              </h5>
              <p>
                You prefer transparency, regular reviews, and data you
                can actually act on.
              </p>
            </div>

          </div>

        </div>
      </div>
            <EnquiryModal show={open} onClose={() => setOpen(false)} />
    </section>
  );
}