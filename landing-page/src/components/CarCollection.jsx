import { FaChevronDown, FaChevronRight } from "react-icons/fa";

const BASE_URL = import.meta.env.VITE_APP_URL;

export function CarCollection() {

  return (
    <section id="collections" className="bg-[#dddddd] py-20">
		<div className="max-w-[90%] flex mx-auto lg:container gap-16 flex-col justify-start items-start">
			<div className="flex items-center w-full justify-between">
				<div className="flex items-center justify-between w-full">	
					<h2 className="text-3xl lg:text-4xl font-bold">
						Our Car Collections	
					</h2>
					<FaChevronDown className="ml-3 mt-1 text-[17px] text-gray-600 md:hidden" />

					<a
						href={`${BASE_URL}/cars`}
						className="hidden items-center text-[15px] font-medium text-[#317764] md:flex"
					>
						See All Collection <span className="ml-2"><FaChevronRight /></span>
					</a>
				</div>
				
			</div>
			<div className="">
				<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8 items-start">
				<div>
					<div className="overflow-hidden shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 rounded-[12px]">
					<div className="aspect-[1/1] w-full">
						<img
						src="col1.png"
						alt="Toyota Hilux 2022"
						className="h-full w-full rounded-[12px] object-cover"
						/>
					</div>
					</div>
					<p className="mt-3 text-lg text-gray-700">
					Toyota Hilux 2022 200mk/h <span className="text-[20px] font-medium">$850/d</span>
					</p>
				</div>

				<div>
					<div className="overflow-hidden shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 rounded-[12px]">
					<div className="aspect-[1/1] w-full">
						<img
						src="col2.png"
						alt="Toyota Camry 2022"
						className="h-full w-full rounded-[12px] object-cover"
						/>
					</div>
					</div>
					<p className="mt-3 text-lg text-gray-700">
					Toyota Camry 2022 200mk/h <span className="text-[20px] font-medium">$850/d</span>
					</p>
				</div>

				<div>
					<div className="overflow-hidden shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 rounded-[12px]">
					<div className="aspect-[1/1] w-full">
						<img
						src="col3.png"
						alt="Mercedes Benz GLE 64"
						className="h-full w-full rounded-[12px] object-cover"
						/>
					</div>
					</div>
					<p className="mt-3 text-lg text-gray-700">
					Mercedes Benz GLE 64 240mk/h <span className="text-[20px] font-medium">$850/d</span>
					</p>
				</div>
				</div>
			</div>
		</div>
    </section>
  );
}

