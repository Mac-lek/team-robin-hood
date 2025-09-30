import { FaChevronDown } from "react-icons/fa";

export default function CarCollection() {
  return (
    <section id="CarCollection" className="bg-[#dddddd] flex items-center px-5 md:px-8 py-8 md:py-12 md:min-h-[100svh]">
      <div className="mx-auto flex flex-col md:justify-center max-w-7xl flex-col gap-10 md:gap-16">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center text-4xl font-bold">
            Our Car Collections
            <FaChevronDown className="ml-3 mt-1 text-[17px] text-gray-600 md:hidden" />
          </h2>
          <a
            href="#"
            className="hidden items-center text-[15px] font-medium text-[#317764] md:flex"
          >
            See All Collection <span className="ml-2">&gt;</span>
          </a>
        </div>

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
    </section>
  );
}

