import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { CarCollection } from "../components/CarCollection";
import { HelpSection } from "../components/HelpSection";
import { HeroSection } from "../components/HeroSection";
import { HowItWork } from "../components/HowItWork";
import { Overlay, BookingForm } from "../components/Overlay";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // 🧠 Handle booking modal open/close
  useEffect(() => {
    const handler = () => setIsBookingOpen(true);
    window.addEventListener("open-booking-modal", handler);
    return () => window.removeEventListener("open-booking-modal", handler);
  }, []);

  // 🌟 Smart scroll-to-hash logic
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (!hash) return;

      const targetId = hash.substring(1);
      const element = document.getElementById(targetId);

      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 200);
      }
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  return (
    <>
      <HeroSection />
      {!isBookingOpen && <Overlay />}
      <HowItWork id="how-it-works" />
      <CarCollection id="cars" />
      <HelpSection id="services" />

      {isBookingOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsBookingOpen(false)}
          />

          <div className="relative z-[1001] w-full max-w-5xl mx-auto px-4">
            <div className="relative">
              <button
                onClick={() => setIsBookingOpen(false)}
                className="absolute -top-10 right-0 text-white bg-black/40 hover:bg-black/60 rounded-full p-2"
                aria-label="Close booking"
              >
                <FaTimes className="text-xl" />
              </button>
              <BookingForm />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
