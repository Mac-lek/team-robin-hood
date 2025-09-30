import React from 'react'
import { useState } from 'react';
import { FaGlobe, FaChevronDown, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className='flex justify-between px-8 md:px-10 py-3 md:py-5 '>
      <img src="logo1.png" alt="Logo" className='h-8 w-auto md:10' />

      <div>
          <ul  className='hidden lg:flex gap-6 text-[18px] text-[#344f1f]'>
            <li><a href="#">How it Works</a></li>
            <li><a href="#">Cars & Pricing</a></li>
            <li><a href="#">Help</a></li>
            <li className='flex gap-1 items-center'>
              <FaGlobe /> 
              <a href="#">Eng</a>
              <FaChevronDown className='text-[14px]'/>
              </li>
          </ul>
      </div>

      <a href="#" className='hidden lg:block px-8 py-2 text-[20px] text-white font-bold bg-[#C9A36A] rounded-xl'>
        Reserve Now
      </a>

      <div onClick={() => setIsOpen(!isOpen)}className='lg:hidden flex items-center text-[25px] cursor-pointer text-[#344f1f]'>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {isOpen && (
        <ul className='absolute top-14 left-0 w-full bg-white shadow-md flex flex-col
         items-center py-6 gap-6 text-[18px] text-[#344f1f] z-50'>
          <li><a href="#">How it Works</a></li>
            <li><a href="#">Cars & Pricing</a></li>
            <li><a href="#">Help</a></li>
            <li className='flex gap-1 items-center'>
              <FaGlobe /> 
              <a href="#">Eng</a>
              <FaChevronDown className='text-[14px]'/>
              </li>

          <li>
             <a href="#" className='px-8 py-2 text-[20px] text-white font-bold bg-[#C9A36A] rounded-xl'>
        Reserve Now
      </a>
          </li>

        </ul>
      )}
    </nav>
  )
}

export default Navbar
