import React from 'react'

const Fleet = () => {
  return (
    <section>
		<div className="hidden lg:flex items-center justify-between gap-10">
			<div className="w-full rounded-full bg-[#FF0000]/20 px-9 py-2">
				<h4 className="font-bold text-[#064F3B]">Total Available Cars</h4>
				<p className="font-bold">100 cars</p>
			</div>
			<div className="w-full rounded-full bg-[#FF9500]/20 px-9 py-2">
				<h4 className="font-bold text-[#064F3B]">Total Reservations</h4>
				<p className="font-bold">100 cars</p>
			</div>
			<div className="w-full rounded-full bg-[#09E9AC]/20 px-9 py-2">
				<h4 className="font-bold text-[#064F3B]">Cars In Maintenance</h4>
				<p className="font-bold">100 cars</p>
			</div>
		</div>


          <div className='mt-8 md:mt-15 space-y-20 md:space-y-5'>

        <div className='flex flex-col md:flex-row justify-between gap-2 md:gap-6 md:bg-[#ffffff] md:shadow-lg md:rounded-[37px] md:px-2 md:py-5'>
          <div className='flex justify-center'>
        <img src="/Car3.png"
         alt="A car"
         className='w-[352.37px] h-[239px] md:w-[431px] md:h-[292px]'
        />
        </div>

          <div className='flex flex-row justify-evenly md:justify-evenly w-full md:w-2/3 items-end md:items-center '>
         <div>
        <h3 className='text-[20px] border-b-[1px] border-[#01251b] inline-block mb-4 font-medium'>RANGE ROVER</h3>
        <div className='text-[16px] text-[#01251b] grid gap-x-2 grid-cols-[auto_2fr] gap-y-2 mb-4'>
          
            <p className='text-[16px] font-semibold'>Model:</p>
            <p className='font-semibold'>Rage Rover Sport</p>

            <p className='font-semibold'>Color:</p>
            <p className='font-semibold'>White</p>

            <p className='font-semibold'>Category:</p>
            <p className='font-semibold'>Luxury</p>

        </div>
        <button className='flex items-center justify-center text-white text-[15px] md:text-[20px] bg-[#70AD47] hover:bg-[#5e933b] w-[140px] md:w-[190px] h-[37px] rounded-[8px] font-medium transition-color duration-300'>AVAILABLE</button>
              </div>

        <div className='flex flex-col gap-4 items-end'>
            <p className='text-[18px] font-medium text-right'>$200/<span className='text-[17px]'>day</span></p>

            <button className='text-[15px] md:text-[20px] bg-[#ed4731] hover:bg-[#c63b29] text-white w-[100px] md:w-[125px] h-[42] rounded-[8px] p-[10px] font-medium transition-color duration-300'>Mark unavailable</button>
        </div>
        </div>
        </div>


       <div className='flex flex-col md:flex-row justify-between gap-2 md:gap-6 md:bg-[#ffffff] md:shadow-lg md:rounded-[37px] md:px-2 md:py-5'>
          <div className='flex justify-center'>
        <img src="/Car2.png"
         alt="A car"
         className='w-[352.37px] h-[239px] md:w-[431px] md:h-[292px]'
        />
        </div>

          <div className='flex flex-row justify-evenly md:justify-evenly w-full md:w-2/3 items-end md:items-center '>
         <div>
        <h3 className='text-[20px] border-b-[1px] border-[#01251b] inline-block mb-4 font-medium'>TOYOTA</h3>
        <div className='text-[16px] text-[#01251b] grid gap-x-2 grid-cols-[auto_2fr] gap-y-2 mb-4'>
          
            <p className='text-[16px] font-semibold'>Model:</p>
            <p className='font-semibold'>Toyota Highlander 2017</p>

            <p className='font-semibold'>Color:</p>
            <p className='font-semibold'>Red</p>

            <p className='font-semibold'>Category:</p>
            <p className='font-semibold'>Luxury</p>

        </div>

        <button className='flex items-center justify-center text-white text-[15px] md:text-[20px] bg-[#ffc000] hover:bg-[#e6ab00] w-[140px] md:w-[190px] h-[37px] rounded-[8px] font-medium transition-color duration-300'>RESERVED</button>
              </div>

        <div className='flex flex-col gap-4 items-end'>
            <p className='text-[18px] font-medium text-right'>$180/<span className='text-[17px]'>day</span></p>
            

            <button className='text-[15px] md:text-[20px] bg-[#ed4731] hover:bg-[#c63b29] text-white w-[100px] md:w-[125px] h-[42] rounded-[8px] p-[10px] font-medium transition-color duration-300'>Mark unavailable</button>
        </div>
        </div>
        </div>


        <div className='flex flex-col md:flex-row justify-between gap-2 md:gap-6 md:bg-[#ffffff] md:shadow-lg md:rounded-[37px] md:px-2 md:py-5'>
        <div className='flex justify-center'>
        <img src="/Car1.png"
         alt="A car"
         className='w-[352.37px] h-[239px] md:w-[431px] md:h-[292px]'
        />
        </div>

          <div className='flex flex-row justify-evenly md:justify-evenly w-full md:w-2/3 items-end md:items-center '>
         <div>
        <h3 className='text-[20px] border-b-[1px] border-[#01251b] inline-block mb-4 font-medium'>TOYOTA</h3>
        <div className='text-[16px] text-[#01251b] grid gap-x-2 grid-cols-[auto_2fr] gap-y-2 mb-4'>
          
            <p className='text-[16px] font-semibold'>Model:</p>
            <p className='font-semibold'>Toyota Sienna 2017</p>

            <p className='font-semibold'>Color:</p>
            <p className='font-semibold'>Gray</p>

            <p className='font-semibold'>Category:</p>
            <p className='font-semibold'>FAMILY</p>

        </div>

        <button className='flex items-center justify-center text-white text-[15px] md:text-[20px] bg-[#ed7d31] hover:bg-[#d66e2b] w-[140px] md:w-[190px] h-[37px] rounded-[8px] font-medium '>IN MAINTENANCE</button>
              </div>

        <div className='flex flex-col gap-4 items-end'>
            <p className='text-[18px] font-medium text-right'>$180/<span className='text-[17px]'>day</span></p>
            

            <button className='text-[15px] md:text-[20px] bg-[#ed4731] hover:bg-[#c63b29] text-white w-[100px] md:w-[125px] h-[42] rounded-[8px] p-[10px] font-medium transition-color duration-300'>Mark unavailable</button>
        </div>
        </div>
        </div>
        </div>
     
    </section>
  )
}

export default Fleet

