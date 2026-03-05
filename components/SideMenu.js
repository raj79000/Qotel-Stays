"use client";
import { useState } from "react";
import Image from 'next/image'
// import EnquiryModal from "@/components/EnquiryModal";


export default function SideMenu({ menuOpen, setMenuOpen }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* Overlay */}
      <div
        className={`menu-overlay ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* Sidebar */}
      <div className={`side-menu ${menuOpen ? "open" : ""}`}>
        <div className="p-4">

          <div className="d-flex justify-content-center align-items-center mb-4">
                <Image src="/images/logo-new.png" alt="Logo" width={100} height={70} />
                <button
                    className="btn p-0 border-0 bg-transparent position-absolute top-0 end-0 m-3"
                    onClick={() => setMenuOpen(false)}
                    >
                    ✕
                    </button>
          </div>

          <ul className="list-unstyled">
            <li className="mb-3"><a href="#">Home</a></li>
            <li className="mb-3"><a href="#">Our Hotels</a></li>
            <li className="mb-3"><a href="#">Our Brands</a></li>
            <li className="mb-3"><a href="#">Offers</a></li>
            <li className="mb-3"><a href="#">Brand Association</a></li>
            <li className="mb-3"><a href="#">Contact Us</a></li>
          </ul>

          {/* Mobile CTA */}
          <div className="d-lg-none mt-4">
            <a href="#" className="btn btn-success w-100 fw-semibold"  onClick={() => setOpen(true)}>
              Book Now
            </a>
          </div>

        </div>
      </div>
            {/* <EnquiryModal show={open} onClose={() => setOpen(false)} /> */}
    </>
  );
}