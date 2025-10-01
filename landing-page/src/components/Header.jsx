import React from 'react'
import { useState } from 'react';
import { FaGlobe, FaChevronDown, FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className='lg:bg-transparent bg-white absolute z-10 left-0 right-0 flex justify-between px-6 py-3 md:py-10 max-w-7xl mx-auto '>
      <img src="logo1.png" alt="Logo" className='h-8 w-auto md:10' />

      <div>
          <ul  className='hidden lg:flex gap-6 text-[18px] text-[#344f1f]'>

            <li className='transform transition duration-200 hover:scale-105'><a href="#HowItWork">How it Works</a></li>

            <li className='transform transition duration-200 hover:scale-105'><a href="#CarCollection">Cars & Pricing</a></li>

            <li className='transform transition duration-200 hover:scale-105'><a href="#HelpSection">Help</a></li>

            <li className='flex gap-1 items-center transform transition duration-200 hover:scale-105'>
              <FaGlobe /> 
              <a href="#">Eng</a>
              <FaChevronDown className='text-[14px]'/>

              </li>
          </ul>
      </div>

      <a href="#" className='hidden lg:block px-8 py-2 text-[20px] text-white font-bold bg-[#C9A36A] rounded-lg transition-colors duration-300 hover:bg-[#b99757]'>
        Reserve Now
      </a>

      <div onClick={() => setIsOpen(!isOpen)}className='lg:hidden flex items-center text-[25px] cursor-pointer text-[#344f1f]'>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {isOpen && (
        <ul className='absolute top-14 left-0 w-full bg-white shadow-md flex flex-col
         items-center py-6 gap-6 text-[18px] text-[#344f1f] z-50'>

          <li className='transform transition duration-200 hover:scale-105'><a href="#HowItWork" onClick={() =>setIsOpen(false)} >How it Works</a></li>

          <li className='transform transition duration-200 hover:scale-105'><a href="#CarCollection" onClick={() =>setIsOpen(false)} >Cars & Pricing</a></li>

          <li className='transform transition duration-200 hover:scale-105'><a href="#HelpSection" onClick={() =>setIsOpen(false)} >Help</a></li>

          <li className='flex gap-1 items-center'>
              <FaGlobe /> 
              <a href="#" onClick={() =>setIsOpen(false)} >Eng</a>
              <FaChevronDown className='text-[14px] transform transition duration-200 hover:scale-105'/>
              </li>

          <li>
             <a href="#" className='px-8 py-2 text-[20px] text-white font-bold bg-[#C9A36A] rounded-lg transition-colors duration-300 hover:bg-[#b99757]'>
        Reserve Now
      </a>
          </li>

        </ul>
      )}
    </nav>
  )
}

export default Header
