"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

export default function EnquiryModal({ show, onClose }) {

  // Close on ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!show) return null;

  return (
    <div className="custom-modal-overlay">
      <div className="custom-modal">

        {/* Close Button */}
        <button className="modal-close" onClick={onClose}>
          <X size={22} />
        </button>

        <div className="row g-4 enquiry-form-sets hide-scrollbar">
          <div className="col-md-12 text-center">
            <h2>Enquiry Form</h2>
          </div>

          {/* LEFT COLUMN */}
          <div className="col-lg-6">
            <div className="mb-3">
              <label>Your Name</label>
              <input type="text" className="form-control" placeholder="Name" />
            </div>

            <div className="mb-3">
              <label>Your Email</label>
              <input type="email" className="form-control" placeholder="Email" />
            </div>

            <div className="mb-3">
              <label>Accommodation Enquiry</label>
              <select className="form-select">
                <option>Air Conditioned Cabin</option>
                <option>Deluxe Room</option>
              </select>
            </div>

            <div>
              <label>Date Of Arrival</label>
              <input type="date" className="form-control" />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-lg-6">
            
            <div className="mb-3">
              <label>Your Enquiry Type</label>
              <select className="form-select">
                <option>Accommodation Enquiry</option>
                <option>General Enquiry</option>
              </select>
            </div>

            <div className="mb-3">
              <label>Number Of Persons</label>
              <input type="number" className="form-control" defaultValue="1" />
            </div>

            <div className="mb-3">
              <label>Number Of Days</label>
              <input type="number" className="form-control" defaultValue="1" />
            </div>

            <div className="mb-3">
              <label>Customer Enquiry</label>
              <textarea
                className="form-control"
                rows="5"
                placeholder="Your Queries"
              />
            </div>
          </div>
          <div className="col-md-12">
             <button className="submit-btn w-100">
              SUBMIT
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}