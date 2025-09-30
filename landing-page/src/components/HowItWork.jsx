import { FaSearch, FaRegCreditCard, FaRegClock, FaArrowRight } from "react-icons/fa"

const HowItWork = () => {
  return (
    <div id="HowItWork" className='mt-[-20px] lg:mt-50 bg-[#F2F2F2] px-8 py-5 min-h-screen shadow-lg'>

      <div className='py-5 md:px-30 lg:px-80 text-center'>
      <h2 className='text-4xl md:text-5xl pt-10 mb-4 font-bold'>How It Works - and Why Choose Us</h2>
      <p className='text-gray-700 mb-4'>Simple, Fast, Reliable, Book, Pay, And Drive in just 3 steps with features that set us apart.</p>
    </div>

    <div className="relative grid
                   grid-cols-1
                   sm:grid-cols-2
                   md:grid-cols-3
                   gap-8 
                   items-start">

    <div className="flex flex-col items-left md:items-center">
      <FaSearch className="hidden md:block text-6xl mb-7"/>
      <h3 className="hidden md:block text-xl font-semibold">Step 1</h3>
      <p className="text-left md:text-center mb-3 font-medium">Browse Cars</p>
      <p className="text-left bg-[#E6E6E6] hover:bg-[#DADADA] px-6 py-8 rounded-lg mt-2">
        Find the right car in seconds with smart search filters. Save time with tailored results
      </p>
      </div>

      <FaArrowRight className="hidden md:block text-5xl absolute  top-[30%] left-[30%] -translate-y-1/2 text-gray-500" />

    
      <div className="flex flex-col items-left md:items-center">
      <FaRegCreditCard className="hidden md:block text-6xl mb-7"/>
      <h3 className="hidden md:block text-xl font-semibold">Step 2</h3>
      <p className="text-left md:text-center mb-3 font-medium">Book Online</p>
      <p className="text-left bg-[#E6E6E6] hover:bg-[#DADADA] px-6 py-8 rounded-lg mt-2">
        Pay securely, whether as a guest or with an account. Book with confidence
      </p>
      </div>

      <FaArrowRight className="hidden md:block text-5xl absolute self-start top-[30%] left-[65%] -translate-y-1/2 text-gray-500" />

      <div className="flex flex-col items-left md:items-center">
      <FaRegClock className="hidden md:block text-6xl text mb-7"/>
      <h3 className="hidden md:block text-xl font-semibold">Step 3</h3>
      <p className="text-left md:text-center mb-3 font-medium">Drive Away</p>
      <p className="text-left bg-[#E6E6E6] hover:bg-[#DADADA] px-6 py-8  rounded-lg mt-2">
        Enjoy your trip with easy booking, reminders, and instant notifications all on your phone
    </p>
      </div>
    
    </div>
    

    </div>
  )
}

export default HowItWork