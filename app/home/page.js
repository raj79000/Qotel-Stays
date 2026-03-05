"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PhilosophySection from "@/components/PhilosophySection";
import OurHotelsHome from "@/components/OurHotelsHome";
import Footer from "@/components/Footer";
import BookDirectStripHome from "@/components/BookDirectStripHome";
import NewOfferSlider from "@/components/NewOfferSlider";
import EventSlider from "@/components/Eventsliders";
import NearbyAttractions from "@/components/NearbyAttractions";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Header />

      <Hero />

      <PhilosophySection />

      <OurHotelsHome />

      <BookDirectStripHome></BookDirectStripHome>

      <NewOfferSlider></NewOfferSlider>

      <NearbyAttractions></NearbyAttractions>

      <EventSlider></EventSlider>

      <Testimonials></Testimonials>


      <Footer />
    </>
  );
}