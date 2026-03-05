"use client";
import { useEffect } from "react";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, LocateIcon, MailCheck, MapPin, MessageCircle, Phone, Twitter } from "lucide-react";
import Image from "next/image";
export default function FooterPage() {
  return (
    <footer className="footer bg-beige">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-12 text-center">
            <Link href="/">
              <Image src="/images/logo-new.png" className="footer-logo" height={150} width={200} alt="logo" />
            </Link>
            <p className="text-capitalize">
              <MapPin className="m-1 d-inline-block" size={14} />
              3 Floor, 2, Kehar Singh Estate, Saiyad Ul Ajaib Extension, Saket, Westend Marg, Delhi-110030
              </p>
            <div className="contact-info">
              <div className="inline-itemx-box justify-content-center">
                <p className="me-4">
                  <Link href="tel:+919711158134" className="d-inline-flex align-items-center text-decoration-none">
                    <Phone className="me-2 ms-0 ps-0 text-capitalize" size={14} />
                    +91-9711158134 </Link>
                  <Link href="mailto:info@qotelstays.com" className="d-inline-flex align-items-center text-decoration-none">
                    <MailCheck size={14} className="ms-3 me-2 ps-0 text-capitalize" />
                    info@qotelstays.com </Link>
                </p>
              </div>
            </div>
            <div className="row">
              <div className="col-md-12">
                <div className="text-center">
                  <h6 className="mt-4">Get In Touch</h6>
                  <div className="social-icons">
                    <Link href="#" className="mr-3">
                      <Facebook />
                    </Link>
                    <Link href="#" className="mr-3">
                      <Linkedin />
                    </Link>
                    <Link href="#" className="mr-3">
                      <Instagram />
                    </Link>
                    <Link href="#">
                      <Twitter />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr />
        <div className="row text-center">
          <div className="footer-links">
            <Link href="/">Home</Link>
            <Link href="/">Our Hotels</Link>
            <Link href="/">Our Brands</Link>
            <Link href="/">Brand Association</Link>
            <Link href="/">Offers</Link>
            <Link href="/">Blogs</Link>
            <Link href="/">Careers</Link>
            <Link href="/">Privacy Policy</Link>
            <Link href="#">Manage Booking</Link>
            <Link href="#">Contact Us</Link>
          </div>
        </div>
        {/* <hr /> */}
        <div className="row mt-4">
          <div className="col-md-12 text-center">
            <p className="text-center text-capitalize">Copyright  &copy; {new Date().getFullYear()} Qotel Stays. All rights reserved. Powered by <Link href="https://www.cinuniverse.com/" target="_blank"> CIN Universe.</Link></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
