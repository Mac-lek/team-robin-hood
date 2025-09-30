import { FaSearch, FaRegCreditCard, FaRegClock, FaArrowRight } from "react-icons/fa";

export default function HowItWork() {
  return (
    <section
      id="HowItWork"
      className="bg-[#F2F2F2] flex items-center px-5 md:px-8 py-8 md:py-12 md:min-h-[100svh]"
    >
      <div
        className="
          mx-auto max-w-7xl
          flex flex-col gap-10 md:gap-16
          md:justify-center
        "
      >
        
        <header className="text-center">
          <h2 className="mb-3 md:mb-4 text-3xl md:text-5xl font-bold">
            How It Works – and Why Choose Us
          </h2>
          <p className="text-gray-700">
            Simple, Fast, Reliable. Book, Pay, and Drive in just 3 steps with features that set us apart.
          </p>
        </header>

        <div
          className="
            relative
            grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3
            gap-6 md:gap-8
            items-start md:items-center
          "
        >
          <div className="flex flex-col justify-center md:items-center">
            <FaSearch className="hidden md:block mb-6 text-6xl" />
            <h3 className="hidden md:block text-xl font-semibold">Step 1</h3>
            <p className="mb-2 md:mb-3 font-medium text-left md:text-center">Browse Cars</p>
            <p className="rounded-lg bg-[#E6E6E6] px-5 py-6 md:px-6 md:py-8 text-left hover:bg-[#DADADA]">
              Find the right car in seconds with smart search filters. Save time with tailored results.
            </p>
          </div>

          <FaArrowRight
            aria-hidden
            className="hidden md:block absolute left-[33%] top-1/2 -translate-y-1/2 text-5xl text-gray-500"
          />
          <div className="flex flex-col justify-center md:items-center">
            <FaRegCreditCard className="hidden md:block mb-6 text-6xl" />
            <h3 className="hidden md:block text-xl font-semibold">Step 2</h3>
            <p className="mb-2 md:mb-3 font-medium text-left md:text-center">Book Online</p>
            <p className="rounded-lg bg-[#E6E6E6] px-5 py-6 md:px-6 md:py-8 text-left hover:bg-[#DADADA]">
              Pay securely, whether as a guest or with an account. Book with confidence.
            </p>
          </div>

          <FaArrowRight
            aria-hidden
            className="hidden md:block absolute left-[66%] top-1/2 -translate-y-1/2 text-5xl text-gray-500"
          />
          <div className="flex flex-col justify-center md:items-center">
            <FaRegClock className="hidden md:block mb-6 text-6xl" />
            <h3 className="hidden md:block text-xl font-semibold">Step 3</h3>
            <p className="mb-2 md:mb-3 font-medium text-left md:text-center">Drive Away</p>
            <p className="rounded-lg bg-[#E6E6E6] px-5 py-6 md:px-6 md:py-8 text-left hover:bg-[#DADADA]">
              Enjoy your trip with easy booking, reminders, and instant notifications all on your phone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
