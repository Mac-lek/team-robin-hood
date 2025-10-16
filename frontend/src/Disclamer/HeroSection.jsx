import React from 'react'

const HeroSection = () => {
  return (
    <div className='relative w-[98%] md:w-[100%] mx-auto mt-20 md:mt-15 '>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
      <div className="w-full h-[80vh] sm:h-[70vh] lg:h-[100vh]">
      <img src="/disclamer-hero.jpg" loading="lazy" className="w-full h-full object-cover" />
    </div>
    <h1 className='absolute top-4 md:top-12 left-1/2 transform -translate-x-1/2 text-[20px] md:text-[40px] text-center text-[#3a3a3a]  font-extrabold whitespace-nowrap'>Terms And Conditions Applies</h1>

    <div className='absolute bottom-3 left-3 md:left-12 lg:lft-15 xl:left-18  flex flex-col text-white w-[90%] sm:w-[70%] lg:w-[50%] font-semibold'>
    <h2 className='text-[20px] md:text-[30px]'>Get <span className='text-3xl'>10%</span> discount when you signup as first timer and also when you refer us.</h2>
    <p className='text-[16px]'>Amazing offers for you when you sign up with us as a new and return users.</p>
    </div>
    </div>
  )
}

export default HeroSection