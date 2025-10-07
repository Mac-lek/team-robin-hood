import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import EmailModal from '../modals/EmailModal';
import SignInOTPModal from '../modals/SignInOTPModal';
import PasswordModal from '../modals/PasswordModal';
import SignInSuccessModal from '../modals/SignInSuccessModal';


const SigninInput = () => {
const [showPassword, setShowPassword] = useState(true);
const [showEmailModal, setShowEmailModal] = useState(false);
const [showOTP, setShowOTP] = useState(false);
const [showPassworModal, setShowPassworModal] = useState(false);
const [showSuccess, setShowSuccess] = useState(false);


  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Feature coming soon")
  };

  const Google = () => {
    setShowEmailModal(true);
  }

  const handleOTP = () => {
    setShowEmailModal(false)
    setShowOTP(true);
  }

  const handlePassword = () => {
    setShowOTP(false);
    setShowPassworModal(true)
  }

  const handleSuccess = () => {
    setShowPassworModal(false);
    setShowSuccess(true);
  }

  const handleCloseSuccess = () => {
     setShowSuccess(false);
  }

  
  return (
  <section>
  {/* desktop-header */}
  <div className='w-[90%] mx-auto'>
  <div className='hidden md:flex gap-2 mt-10 mb-6 items-center'>
  <h1 className='text-4xl font-bold'>WELCOME BACK to</h1>
  <img src="/logo1.png" alt="logo" className='h-8 w-auto md:10'/>
  </div>


  {/* mobile-header */}
  <h1 className='flex text-3xl md:hidden h-20 items-center w-[90%] font-bold mx-auto'>WELCOME BACK</h1>
  

  <p className='flex text-[#696969] items-center w-[90%] mx-auto md:mx-0 mb-4 md:mb-2 '>Enter your username and password to continue</p>

  </div>

  <div className="flex flex-col md:flex-row  gap-6 md:gap-10 w-[90%]  mx-auto md:h-[75vh]">
  <div className="order-1 md:order-2 w-full md:w-1/2 h-[60vh] max-w-[90%] mx-auto md:h-auto  ">
    <img
      src="/image.png"
      alt="A car"
      loading="lazy"
      className="w-full h-full object-cover rounded-md"
    />
  </div>

{ showEmailModal && 
    <EmailModal onSubmit={handleOTP}/>
}
{ showOTP && 
    <SignInOTPModal onContinue={handlePassword}/>
}
{ showPassworModal &&
  <PasswordModal onPasswordSubmit={handleSuccess}/>
}
{ showSuccess &&
  <SignInSuccessModal onClose={handleCloseSuccess}/>
}


  
  <div className="order-2 md:order-1 w-full md:w-1/2 flex flex-col justify-center items-center">
    <form onSubmit={handleSubmit} className="w-[90%] md:w-[100%] flex flex-col gap-6 md:gap-8">
      <div>
        <label htmlFor="email" className="block mb-3 font-semibold">
          Email
        </label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          className="w-full px-4  py-2  border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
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
      className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
    />

    <span
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
    >
      {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
    </span>
  </div>
</div>

<div className='flex justify-between'>
  <label className='flex items-center gap-2'>
  <input 
  type="checkbox"
  className='w-4 h-4 accent-[#c9a36a]'
   />
   <span className=''>Remember me</span>
   </label>

   <Link
   to="/forgot-password"
   className='bg-[#C9A36A] text-white px-2 py-1 rounded-[2px] font-medium transition-colors duration-300 hover:bg-[#b99757]'
   >
   Forgot password
   </Link>
</div>
      <button
        type="submit"
        className="bg-[#C9A36A] text-white py-2 rounded-md font-semibold transition-colors duration-300 hover:bg-[#b99757] w-[70%] md:w-[90%] mx-auto"
      >
        Submit
      </button>
    </form>
    <div className='mt-3 flex flex-col gap-3 items-center w-[90%] md:w-[100%]'>
    <span className=''>Or</span>
    <button 
    onClick={Google}
    className='bg-white text-black py-2 px- border border-[#3a3a3a] hover:bg-gray-100 rounded-md font-semibold transition-colors duration-300 w-[70%] md:w-[90%] mx-auto'>Sign in with Google</button>
    </div>
    <Link to="/signup" className='text-[#696969] mt-2'>Don't have an account? sign up for free</Link>
  </div>
  </div>
</section>
  )
}

export default SigninInput;
