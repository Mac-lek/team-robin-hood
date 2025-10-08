import React from 'react'

const Content = () => {
  return (
    <div className='mt-20 w-[93%] md:w-[90%] mx-auto'>
      <h2 className='text-[#3a3a3a] text-center md:text-left font-semibold text-[30px] md:text-[40px]'>Guest Booking Disclaimer !!!</h2>

      <p className='text-xl mt-3'>You can book as a guest without creating an account. please note that while your booking is fully valid and confirmed, some features such as trip history, saved payment methods, and faster re-booking will only be available for registered users. Also note your booking, can be override by account holders after 30minutes of reservation without payment being confirmed. Make sure to provide accurate contact details (email/phone) so we can send your booking ID, as  a guest.
      </p>

      <div className="flex  gap-5 md:gap-10 mt-6 justify-center md:justify-start">
          <button
            type="button"
            className="w-[146px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] text-white font-semibold rounded-[10px] bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]"
          >
            Save
          </button>
          <button
            type="button"
            className="w-[146px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] border rounded-[10px] bg-gray-100 text-[#3a3a3a] font-semibold  hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
    </div>
  )
}

export default Content
