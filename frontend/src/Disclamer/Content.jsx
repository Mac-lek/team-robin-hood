import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Content = () => {
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(window.location.search);
	const carId = searchParams.get('id');

  const handleSave = () => {
	if(carId){
		navigate(`/reserve?id=${carId}&guest=true`)
	}
	else{
		navigate('/cars');
	}
  }

  return (
    <div className='mt-20 w-[93%] md:w-[90%] mx-auto'>
      <h2 className='text-[#3a3a3a] text-center md:text-left font-bold text-[30px] md:text-[40px]'>Guest Booking Disclaimer !!!</h2>

      <p className='text-xl mt-20 mb-40 text-[#3a3a3a] max-w-xl text-justify md:text-left'>You can book as a guest without creating an account. Please note that while your booking is fully valid and confirmed, some features such as trip history, saved payment methods, and faster re-booking will only be available for registered users. Also note your booking, can be overridden by an account holder after 12 hours of soft reservation without Signup and  Payment being confirmed.
      </p>
	  
      <div className="flex  gap-5 md:gap-10 mt-6 justify-center md:justify-start">
          <button
            type="button"
            onClick={handleSave}
            className="w-[146px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] text-white font-semibold rounded-[10px] bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]"
          >
            I agree
          </button>
          <button
            type="button"
			onClick={() => {navigate(-1)}}
            className="w-[146px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] border rounded-[10px] bg-gray-100 text-[#3a3a3a] font-semibold  hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
    </div>
  )
}

export default Content;

