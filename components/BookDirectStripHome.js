import Image from 'next/image'
import React from 'react'

const BookDirectStripHome = () => {
  return (
    <>
    <section className="book-direct-strip">
        <div className="book-direct-title d-flex flex-column gap-2 justify-content-center align-items-center">
          <p style={{fontSize: "21px", color: "white", textAlign: "center"}} className='mb-0 pb-0 fw-semibold'>
            WHY <br/>BOOK DIRECT ?</p>
            </div>
        <div className="book-benefits">
          <div className="benefit">
            <Image src="/images/img1.png" alt="Best Rated" width={30} height={30} />
            <p style={{fontSize: "0.82rem", color: "white"}}>Best Rated Guaranteed</p>
          </div>
        
          <div className="benefit">
            <Image src="/images/img3.png" alt="Offers" width={30} height={30} />
            <p style={{color: "white"}}>Exclusive Offers</p>
          </div>
          <div className="benefit">
            <Image src="/images/img4.png" alt="No Hidden Charges" width={30} height={30} />
            <p style={{color: "white"}}>No Hidden Charges</p>
          </div>
          <div className="benefit">
            <Image src="/images/img5.png" alt="Free Wifi" width={30} height={30} />
            <p style={{color: "white"}}>Free Wifi</p>
          </div>
        </div>
      </section>
      </>
  )
}

export default BookDirectStripHome