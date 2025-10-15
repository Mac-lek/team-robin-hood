import React from 'react'

const HeroSection = () => {
  return (
     <div className='relative w-[100%]'>
     
      <div className="w-full h-[80vh] sm:h-[70vh] lg:h-[100vh]">
      <img src="/PrivacyCar.png" loading="lazy" className="w-full h-full object-cover" />
    </div>
    <h1 className='absolute left-1/2 transform -translate-x-1/2 bottom-[30%] text-[30px] md:text-[40px] text-center text-[#3a3a3a] bg-[#ffffff] ubuntu font-extrabold whitespace-nowrap px-10 md:px-20 py-2 rounded-[10px]'>Privacy Policy</h1>
      
    </div>
  )
}

export default HeroSection
