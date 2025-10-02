import React from 'react'

const HeroSection = () => {
  return (
    <section className='bg-[url(/A-man-in-a-car.jpg)] lg:mx-17 pl-5 bg-no-repeat bg-center bg-cover min-h-screen'>
      
      <div className='flex flex-col gap-2 px-3 py-4 max-w-[320px] md:max-w-[500px]  mt-90 bg-[#ffffff] rounded-lg'>
        <h1 className='text-3xl  font-semibold'>Drive The Car of your dreams</h1>
        <p className='text-gray-500'>Flexible booking, drive away stress-free.</p>
      </div>

    </section>
  )
}

export default HeroSection
