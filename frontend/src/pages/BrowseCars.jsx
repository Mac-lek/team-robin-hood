import Header from "../components/Header"
import { Footer } from "../components/Footer";
import HeroSection from "../CarReservation/HeroSection";
import CarTile from "../components/BrowseCars/CarTile";
import { useState, useEffect } from "react";
import { FaCalendar, FaSearch, FaFilter } from "react-icons/fa";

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

	// Inline search/filter state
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

	const onSubmitFilters = (e) => {
		e.preventDefault();
		// TODO: Wire this up to your search/filter API or state
	};

	return (
		<>
		  <Header />
			<HeroSection />

			<section className="max-w-[90%] mx-auto w-full flex flex-col py-20 gap-10">
				<form
					onSubmit={onSubmitFilters}
					className="w-full rounded-2xl bg-white/60 backdrop-blur-sm ring-1 ring-black/5 px-3 py-3 md:px-4 md:py-4 shadow-sm"
				>
					<div className="w-full min-w-0 flex items-end gap-3 overflow-x-auto pb-2 justify-between">
						<div className="min-w-[240px] flex-1 md:flex-none flex flex-col gap-2">
							<label className="text-sm font-semibold text-gray-700">Pick Up Address</label>
							<div className="relative">
								<input
									type="text"
									value={pickupAddress}
									onChange={(e) => setPickupAddress(e.target.value)}
									placeholder="Airport, city or address"
									className="w-full rounded-md border px-10 py-2 outline-none focus:ring-2 focus:ring-[#C9A36A]"
								/>
								<span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
									<FaSearch />
								</span>
							</div>
						</div>

						<div className="min-w-[220px] flex-1 md:flex-none flex flex-col gap-2">
							<label className="text-sm font-semibold text-gray-700">Pick Up Date</label>
							<div className="relative">
								<input
									type="date"
									value={pickupAt}
									onChange={(e) => {
										const v = e.target.value;
										setPickupAt(v);
										if (dropoffAt && v && new Date(dropoffAt) < new Date(v)) setDropoffAt(v);
									}}
									className="w-full rounded-md border px-10 py-2 outline-none focus:ring-2 focus:ring-[#C9A36A]"
								/>
								<span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
									<FaCalendar />
								</span>
							</div>
						</div>

						<div className="min-w-[240px] flex-1 md:flex-none flex flex-col gap-2">
							<label className="text-sm font-semibold text-gray-700">Drop Off Address</label>
							<div className="relative">
								<input
									type="text"
									value={dropoffAddress}
									onChange={(e) => setDropoffAddress(e.target.value)}
									placeholder="Airport, city or address"
									className="w-full rounded-md border px-10 py-2 outline-none focus:ring-2 focus:ring-[#C9A36A]"
								/>
								<span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
									<FaSearch />
								</span>
							</div>
						</div>

						<div className="min-w-[220px] flex-1 md:flex-none flex flex-col gap-2">
							<label className="text-sm font-semibold text-gray-700">Drop Off Date</label>
							<div className="relative">
								<input
									type="date"
									value={dropoffAt}
									onChange={(e) => setDropoffAt(e.target.value)}
									min={pickupAt || undefined}
									className="w-full rounded-md border px-10 py-2 outline-none focus:ring-2 focus:ring-[#C9A36A]"
								/>
								<span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
									<FaCalendar />
								</span>
							</div>
						</div>

						<div className="min-w-[160px] flex items-end">
							<button
								type="submit"
								className="w-full rounded-lg whitespace-nowrap bg-[#C9A36A] text-white hover:bg-[#b99757] px-4 py-2"
							>
								Update Search
							</button>
						</div>
					</div>
				</form>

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
