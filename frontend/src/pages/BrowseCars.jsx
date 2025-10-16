import { Footer } from "../components/Footer";
import HeroSection from "../CarReservation/HeroSection";
import CarTile from "../components/BrowseCars/CarTile";
import { useState, useEffect } from "react";
import { BookingForm } from "../components/BrowseCars/CarFilter";
import NewHeader from "../components/NewHeader";

export default function BrowseCars() {
  // Tabs and images mapping
  const tabs = ["Economy", "Family", "Business", "Luxury", "Lifestyle"];
  const imagesByTab = {
    Economy: ["/cars/1.png", "/cars/2.png", "/cars/3.png", "/cars/4.png"],
    Family: ["/cars/5.png", "/cars/6.png", "/cars/7.png", "/cars/8.png"],
    Business: ["/cars/9.png", "/cars/10.png", "/cars/11.png", "/cars/12.png"],
    Luxury: ["/cars/13.png", "/cars/14.png", "/cars/15.png", "/cars/16.png"],
    Lifestyle: ["/cars/17.png", "/cars/18.png", "/cars/19.png", "/cars/20.png"],
  };

  const [activeTab, setActiveTab] = useState("Economy");
  const [visibleImages, setVisibleImages] = useState(imagesByTab["Economy"]);

  // Filter state (controlled by the filter bar)
  const [pickupAddress, setPickupAddress] = useState("");
  const [dropoffAddress, setDropoffAddress] = useState("");
  const [pickupAt, setPickupAt] = useState("");
  const [dropoffAt, setDropoffAt] = useState("");

  // Shuffle images whenever the active tab changes
  useEffect(() => {
    const imgs = [...imagesByTab[activeTab]];
    for (let i = imgs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [imgs[i], imgs[j]] = [imgs[j], imgs[i]];
    }
    setVisibleImages(imgs);
  }, [activeTab]);

  
  const handleApplyFilters = (filters) => {
    console.log("Apply filters:", filters);
  };

  return (
    <>
      <NewHeader />
      <HeroSection />

      <section className="max-w-[90%] mx-auto w-full flex flex-col py-12 gap-10">
        <BookingForm
          pickupAddress={pickupAddress}
          setPickupAddress={setPickupAddress}
          dropoffAddress={dropoffAddress}
          setDropoffAddress={setDropoffAddress}
          pickupAt={pickupAt}
          setPickupAt={setPickupAt}
          dropoffAt={dropoffAt}
          setDropoffAt={setDropoffAt}
          onApply={handleApplyFilters}
        />

        <div className="flex items-center font-bold justify-between gap-2 overflow-x-auto px-3 md:px-0">
          {tabs.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-5 px-6 md:px-8 rounded-lg whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-white bg-[#C9A36A]"
                    : "text-[#3A3A3A] bg-transparent hover:bg-neutral-100"
                }`}
              >
                {tab.toUpperCase()}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8 items-stretch">
          {visibleImages.map((src, idx) => (
            <CarTile
              key={src}
              title={`${activeTab} Car ${idx + 1}`}
              price="$250/d"
              imageSrc={src}
              fit="contain"
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
