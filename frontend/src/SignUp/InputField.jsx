import React from 'react'
import { useState } from 'react';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import SignUpOTPModal from '../modals/SignUpOTPModal';
import SuccessfulModal from '../modals/SuccessfulModal';

const InputField = () => {
const [showPassword, setShowPassword] = useState(true);
const [showVerifyPassword, setShowVerifyPassword] =useState(true);
const [showModal, setShowModal] = useState(false);
const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = (e) => {
		e.preventDefault();
    setShowModal(true);
	};

  const handleOTPContinue = () => {
    setShowModal(false);
    setShowSuccessModal(true);
  };

  const handleCloseSuccess = () => {
    setShowSuccessModal(false);
  }

	
  return (
    	<section className="flex flex-col md:flex-row  gap-6 md:gap-10 w-[90%]  mx-auto md:h-auto mt-20 md:mt-30">
  
  <div className="order-1 md:order-2 relative w-full md:w-1/2 h-[60vh] max-w-[90%] mx-auto md:h-auto">
    <img
      src="/image.png"
      alt="A car"
      loading="lazy"
      className="w-full h-full object-cover rounded-md"
    />

    
    <div
      className="
        absolute bottom-3 left-1/2 transform -translate-x-1/2 md:transform-none md:translate-x-0  md:bottom-auto md:top-3 md:left-3
       text-[#3A3A3A] px-4 py-4 flex flex-col gap-2 bg-white/90 backdrop-blur-sm shadow-lg rounded-xl sm:rounded-2xl w-[90%] sm:w-[70%] lg:w-[55%]
      "
    >
      <h2 className="font-bold text-2xl sm:text-3xl lg:text-3xl text-center" >
        Good to have you onboard
      </h2>
      <p className="text-sm sm:text-base text-center">
        Create an account with ease and be sure of comfort
      </p>
    </div>
  </div>

{ showModal && 
    <SignUpOTPModal onContinue={handleOTPContinue}/>
}
{ showSuccessModal &&
   <SuccessfulModal  onClose={handleCloseSuccess} />
}

  
  <div className="order-2 md:order-1 w-full md:w-1/2 flex justify-center gap-2">
    <form onSubmit={handleSubmit} className="w-[90%] md:w-[100%] flex flex-col gap-6 md:gap-10 items-center">
      <div>
        <label htmlFor="email" className="block mb-3 font-semibold">
          Email
        </label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          className="w-[319px] h-[65px] lg:w-[580px] lg:h-[81px] p-[10px] border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none "
        />
      </div>

     <div>
  <label htmlFor="password" className="block mb-3 font-semibold">
    Password
  </label>

  <div className="relative w-full">
    <input
      type={showPassword ? "text" : "password"}
      id="password"
      placeholder="******"
      className="w-[319px] h-[65px] md:w-[580px] md:h-[81px] p-[10px] border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
    />

    <span
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
    >
      {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
    </span>
  </div>
</div>

      <div>
  <label htmlFor="verify" className="block mb-3 font-semibold">
    Verify Password
  </label>

  <div className="relative w-full">
    <input
      type={showVerifyPassword ? "text" : "password"}
      id="verify"
      placeholder="******"
      className="w-[319px] h-[65px] md:w-[580px] md:h-[81px] p-[10px] border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
    />

    <span
      onClick={() => setShowVerifyPassword(!showVerifyPassword)}
      className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
    >
      {showVerifyPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
    </span>
  </div>
</div>

      <button
        type="submit"
        className="bg-[#C9A36A] text-white rounded-md font-semibold transition-colors duration-300 hover:bg-[#b99757] w-[319px] h-[65px] md:w-[580px] md:h-[81px] p-[10px]"
      >
        Submit
      </button>
    </form>
  </div>
</section>
  )
}

export default InputField
