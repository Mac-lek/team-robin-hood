import HeroSection from "../CarReservation/HeroSection";
import CarTile from "../components/BrowseCars/CarTile";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import { Footer } from "../components/Footer";

export default function BrowseCars() {
	// Tabs and images mapping (20 images split into 5 categories, 4 each)
	/**
	 * These are all placeholders and will be replaced with the actual images coming from the backend
	 * Same with the prices
	 */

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

	// Shuffle images whenever the active tab changes
	useEffect(() => {
		const imgs = [...imagesByTab[activeTab]];
		for (let i = imgs.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[imgs[i], imgs[j]] = [imgs[j], imgs[i]];
		}
		setVisibleImages(imgs);
	}, [activeTab]);

	return (
		<>
		  <Header />
			<HeroSection />

			<section className="max-w-[90%] mx-auto w-full flex flex-col py-20 gap-10">
				<div className="flex items-center font-bold justify-between gap-2 overflow-x-auto">
					{tabs.map((tab) => {
						const isActive = tab === activeTab;
						return (
							<button
								key={tab}
								onClick={() => setActiveTab(tab)}
								className={`py-5 px-20 rounded-lg whitespace-nowrap transition-colors ${
									isActive ? "text-white bg-[#C9A36A]" : "text-[#3A3A3A] bg-transparent hover:bg-neutral-100"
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
