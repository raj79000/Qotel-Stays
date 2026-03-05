"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";
import { useEffect, useState } from "react";

import * as ReactDOM from "react-dom";
import "swiper/css";
import "swiper/css/navigation";
import offstyle from "./offers.module.css";

 const offerData = [
      {
        propertyOfferId: "1",
        offerTitle: "Membership Offer",
        offerDescription:
          "Join Loyalty program to get best available rates.",
        knowMoreLink: "/offers/membership-offer",
        bookNowLink: "/book/membership-offer",
      },
      {
        propertyOfferId: "2",
        offerTitle: "Early Bird Offer",
        offerDescription:
          "Plan ahead and unlock extra savings with our early bird offer.",
        knowMoreLink: "/offers/early-bird-offer",
        bookNowLink: "/book/early-bird-offer",
      },
      {
        propertyOfferId: "3",
        offerTitle: "Winter Sale - 27% off",
        offerDescription:
          "Celebrate the season with a special winter offer.",
        knowMoreLink: "/offers/winter-sale-27",
        bookNowLink: "/book/winter-sale-27",
      },
      {
        propertyOfferId: "4",
        offerTitle: "Early Bird Offer",
        offerDescription:
          "Plan ahead and unlock extra savings with our early bird offer.",
        knowMoreLink: "/offers/early-bird-offer",
        bookNowLink: "/book/early-bird-offer",
      },
    ];


const NewOfferSlider = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({});
    const [openOfferId, setOpenOfferId] = useState(null); 

    const handleKnowMore = (offer) => {
    setModalContent({
      title: offer.offerTitle || offer.offerName,
      description:
        offer.offerDescription ||
        "No detailed description available.",
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  return (
    <>
    <section className="offer-slider-sec py-5 pb-1">
      <div className="container">
        <div className="text-center">
          <h2 className="align-title pink">Offers</h2>
        </div>
        <div className={offstyle.mainhotelbox}>
          <Swiper
            modules={[Navigation, Pagination]}
            navigation={false}
             pagination={{ clickable: true }}
            loop={true}
            spaceBetween={10}
            slidesPerView={1}
            breakpoints={{
              500: { slidesPerView: 1 },
              767: { slidesPerView: 2 },
              991: { slidesPerView: 3 },
              1200: { slidesPerView: 3 },
            }}
            className="py-3 pb-5"
          >
            {offerData.map((offer) => (
              <SwiperSlide key={offer.propertyOfferId}>
                <div className={offstyle.offerbox}>
                  <div className={offstyle.offerboxcontent}>
                    <h3 className={`${offstyle.offerboxcontentheading} pink`}>
                      {offer.offerTitle}
                    </h3>

                    <p className="mt-2 one-line-text">
                     <span> {offer.offerDescription}</span>
                    </p>

                    <div
                      className={`${offstyle.offerboxcontentbtn} mt-3 cta-btns offer-cta-btns`}
                    >
                      <Link
                        href="#"
                        className="btn explore"
                         onClick={() => handleKnowMore(offer)}
                      >
                        Know More
                      </Link>
                      <Link
                        href="#"
                        className="btn book"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>

    {/* Popup Modal */}
      {isModalOpen &&
        ReactDOM.createPortal(
          <div
            className="modal fade show new-type-popup"
            style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
            tabIndex="-1"
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-body">
                  <h6 className="modal-title pink fw-semibold mb-3" id="offerModalLabel">
                    {modalContent.title}
                  </h6>
                  <button
                    type="button"
                    className="btn-close modal-close-btn-in-body"
                    onClick={handleCloseModal}
                    aria-label="Close"
                  >
                    x
                  </button>
                  <p>{modalContent.description.replace(/<[^>]*>/g, "").trim()}</p>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      <style jsx>{`
        .offer-card {
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
          display: flex;
          flex-direction: column;
          background: #fff;
          height: 100%;
          transition: transform 0.3s ease;
        }
        .offer-card:hover {
          transform: translateY(-5px);
        }
        .offer-image-wrapper {
          width: 100%;
          height: 250px;
          overflow: hidden;
        }
        .offer-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .offer-content {
          padding: 0rem;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .offer-title {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }
        .offer-desc {
          font-size: 0.95rem;
          color: #000;
          margin-bottom: 1rem;
        }
        .offer-actions {
          display: flex;
          gap: 10px;
        }
        .learn-more-btn,
        .book-now-btn {
          padding: 8px 14px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 600;
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }
        .learn-more-btn {
          background-color: #000;
          color: #fff;
        }
        .learn-more-btn:hover {
          background-color: #333;
        }
        
        .new-type-popup {
          backdrop-filter: blur(10px);
        }
        .new-type-popup .btn-close {
          background: #be3455 !important;
          border: none;
          color: white;
          font-size: 1rem;
          line-height: 1rem;
          height: 30px;
          width: 30px;
          position: absolute;
          top: 10px !important;
          right: 10px !important;
          cursor: pointer;
          opacity: 1;
        }
      `}</style>

    </>
  );
};

export default NewOfferSlider;