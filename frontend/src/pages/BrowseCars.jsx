import CarTile from "../components/BrowseCars/CarTile";
import { useState, useEffect } from "react";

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
			<section className="">
				<div className="relative max-w-[90%] mx-auto">
					<div className="w-full h-[60vh] sm:h-[70vh] lg:h-[90vh]">
						<img src="/hero.png" loading="lazy" className="w-full h-full object-cover" />
					</div>
					<div className="text-[#3A3A3A] px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 flex flex-col gap-2 bg-white/90 backdrop-blur-sm absolute shadow-lg bottom-4 left-4 sm:bottom-6 sm:left-6 lg:bottom-10 lg:left-10 rounded-xl sm:rounded-2xl max-w-[90%] sm:max-w-[70%] md:max-w-[55%]">
						<h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl">Drive The Car Of Your Dreams</h2>
						<p className="text-sm sm:text-base">Flexible booking, drive away stress - free.</p>
					</div>
				</div>
			</section>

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
		</>
	);
}
