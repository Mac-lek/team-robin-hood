import React from 'react'
import { FaSearch, FaCalendar } from 'react-icons/fa'

const HeroSection = () => {
  return (
    <div className='relative  px-5 md:px-10 pt-[50px]  md:pt-[100px] lg:pt-[325px] w-auto  ubuntu' >

    <div className='flex flex-col gap-4 lg:gap-1 lg:w-[50%] '>
    <h1 className='text-white text-5xl md:text-7xl lg:text-5xl font-bold'>Quick and affordable car rentals</h1>

      <div className='flex gap-3 lg:gap-4 items-center'>
     <a href="#" className='whitespace-nowrap px-4 lg:px-8 py-4 lg:py-2 text-[20px] text-white font-bold bg-[#C9A36A] rounded-lg transition-colors duration-300 hover:bg-[#b99757]'>
        Rent a car now
      </a>

      <a href="#" className='text-white'>Not ready to sign up? Book as guest</a>
      </div>

      
      <section className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-[490px] w-[90%] bg-[#e8e8e8] shadow-lg rounded-lg p-6">
  <form className="flex items-center gap-4">
    
    <div className="flex flex-col gap-4 w-full">
      <label className="mb-1 text-sm font-semibold text-gray-700">Pick Up Address</label>
      <div className="relative">
        <input
          type="text"
          placeholder="Airport, city or address"
          className="w-full pl-10 pr-4 py-2 border rounded-md"
        />
        <i className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
         <FaSearch />
        </i>
      </div>
    </div>

   
    <div className="flex flex-col gap-4 w-full">
      <label className="mb-1 text-sm font-semibold text-gray-700">Pick Up Date</label>
      <div className="relative">
        <input
          type="text"
          placeholder="Sep 25, 12:00pm"
          className="w-full pl-10 pr-4 py-2 border rounded-md"
        />
        <i className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <FaCalendar />
        </i>
      </div>
    </div>

    
    <div className="flex flex-col gap-4 w-full">
      <label className="mb-1 text-sm font-semibold text-gray-700">Drop Off Address</label>
      <div className="relative">
        <input
          type="text"
          placeholder="Airport, city or address"
          className="w-full pl-10 pr-4 py-2 border rounded-md"
        />
        <i className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        <FaSearch />
        </i>
      </div>
    </div>

    
    <div className="flex flex-col gap-4 w-full">
      <label className="mb-1 text-sm font-semibold text-gray-700">Drop Off Date</label>
      <div className="relative">
        <input
          type="text"
          placeholder="Sep 25, 12:00pm"
          className="w-full pl-10 pr-4 py-2 border rounded-md"
        />
        <i className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        <FaCalendar />
        </i>
      </div>
    </div>

    
    <button className="whitespace-nowrap px-6 py-2 self-end text-[16px] text-white font-bold bg-[#C9A36A] rounded-lg transition-colors duration-300 hover:bg-[#b99757]">
      Show Cars
    </button>
  </form>
</section>

      </div>
    </div>
  ) 
}

export default HeroSection
