import React from 'react'

const HeroSection = () => {
  return (
    <div className='relative bg-[url(/disclaimer.png)] bg-cover bg-center bg-no-repeat mt-28 h-[80vh] md:h-[100vh] py-20'>
		<div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
		<div className="w-full flex flex-col justify-between h-full">
			
			<h1 className='text-[20px] md:text-[40px] text-center text-[#3a3a3a] font-extrabold whitespace-nowrap'>Terms And Conditions Applies</h1>

			<div className='z-10 text-white max-w-xl font-bold flex flex-col gap-5 px-10'>
				<h2 className='text-xl md:text-2xl lg:text-4xl'>Get 5% discount when you signup as first timer and also when you refer us.</h2>
				<p>Amazing offers for you when you sign up with us as a new and return users.</p>
			</div>
		</div>
    </div>
  )
}

export default HeroSection