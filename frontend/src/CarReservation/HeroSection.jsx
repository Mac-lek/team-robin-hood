import React from 'react'

const HeroSection = () => {
  return (
  	<section className="">
				<div className="relative max-w-[90%] mx-auto">
					<div className="w-full h-[60vh] sm:h-[70vh] lg:h-[90vh]">
						<img src="/hero.jpg" loading="lazy" className="w-full h-full object-cover" />
					</div>
					<div className="text-[#3A3A3A] px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 flex flex-col gap-2 bg-white/90 backdrop-blur-sm absolute shadow-lg bottom-4 left-4 sm:bottom-6 sm:left-6 lg:bottom-10 lg:left-10 rounded-xl sm:rounded-2xl max-w-[90%] sm:max-w-[70%] md:max-w-[55%]">
						<h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl">Drive The Car Of Your Dreams</h2>
						<p className="text-sm sm:text-base">Flexible booking, drive away stress - free.</p>
					</div>
				</div>
			</section>
  )
}

export default HeroSection
