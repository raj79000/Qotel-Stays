"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import SideMenu from "./SideMenu";
import Link from "next/link";
// import EnquiryModal from "@/components/EnquiryModal";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`main-header ${scrolled ? "fixed-header" : ""}`}>
        <button className="mobile-header-booknow">Book Now</button>
        <div className="container-fluid px-lg-5">
          <div className="row align-items-center">

            {/* LEFT */}
            <div className="col-6 col-lg-5">
              <div className="d-lg-none">
                <Image src="/images/logo-new.png" alt="Logo" width={100} height={50} />
              </div>

              <div className="d-none d-lg-block">
                {/* <button
                  onClick={() => setMenuOpen(true)}
                  className="btn p-0 bg-transparent border-0"
                >
                  <div className="hamburger-bar" style={{ width: "26px" }}>
                    <span className="d-block mb-1 menu-line"></span>
                    <span className="d-block mb-1 menu-line"></span>
                    <span className="d-block menu-line"></span>
                  </div>
                </button> */}
                <ul className="left-side-menu">
                 
                  <li>
                    <Link href="#">Our Hotels</Link>
                  </li>
                  <li>
                    <Link href="#">Our Brands</Link>
                  </li>
                  <li>
                    <Link href="#">Offers</Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* CENTER */}
            <div className="col-lg-2 d-none d-lg-flex justify-content-center">
              {/* <Image src="/images/white-logo.png" alt="Logo" width={100} height={80} className="white-logo" /> */}
              {/* <Image src="/images/logo-new.png" alt="Logo" width={100} height={80} className="pink-logo" /> */}
              <Image src="/images/logo-new.png" alt="Logo" width={100} height={80} className="logo" />
            </div>

            {/* RIGHT */}
            <div className="col-6 col-lg-5 d-flex justify-content-start align-items-center for-mobile-end">
              <div className="d-lg-none">
                <button
                  onClick={() => setMenuOpen(true)}
                  className="btn p-0 bg-transparent border-0"
                >
                  <div className="hamburger-bar" style={{ width: "26px" }}>
                    <span className="d-block mb-1 menu-line"></span>
                    <span className="d-block mb-1 menu-line"></span>
                    <span className="d-block menu-line"></span>
                  </div>
                </button>
              </div>

              <div className="d-none d-lg-block">

                <ul className="right-side-menu">
                  <li>
                    <Link href="#">Brand Association</Link>
                  </li>
                  <li>
                    <Link href="#">Contact Us</Link>
                  </li>
                  <li>
                    <Link href="#"
                  className="btn btn-success px-2 text-white"
                  onClick={() => setOpen(true)}
                >
                  Book Now
                </Link>
                  </li>
                  
                </ul>
                

              </div>
            </div>

          </div>
        </div>
      </header>

      <SideMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {/* <EnquiryModal show={open} onClose={() => setOpen(false)} /> */}
    </>
  );
}