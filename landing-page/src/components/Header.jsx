import React from 'react'
import { useState } from 'react';
import { FaGlobe, FaChevronDown, FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openBooking = (e) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
    setIsOpen(false);
  };

  return (
	<header className='fixed inset-x-0 top-0 z-30 bg-white h-20 lg:h-28 flex items-center justify-between'>
		<nav className='lg:bg-transparent bg-white items-center  flex justify-between px-6 lg:px-0 w-full max-w-[90%] mx-auto '>
		<a href="/">
			<img src="logo1.png" alt="Logo" className='h-8 w-auto md:10' />
		</a>

		<div>
			<ul  className='hidden lg:flex gap-6 text-[18px] text-[#344f1f]'>

				<li className='transform transition duration-200 hover:scale-105'><a href="/#services">How it Works</a></li>

				<li className='transform transition duration-200 hover:scale-105'><a href="/#collections">Cars & Pricing</a></li>

				<li className='transform transition duration-200 hover:scale-105'><a href="/#help">Help</a></li>

				<li className='flex gap-1 items-center transform transition duration-200 hover:scale-105'>
				<FaGlobe /> 
				<a href="#">Eng</a>
				<FaChevronDown className='text-[14px]'/>

				</li>
			</ul>
		</div>

		<a
        href="#"
        onClick={openBooking}
        className='hidden lg:block px-8 py-2 text-[20px] text-white font-bold bg-[#C9A36A] rounded-lg transition-colors duration-300 hover:bg-[#b99757]'
      >
			Reserve Now
		</a>

		<div onClick={() => setIsOpen(!isOpen)}className='lg:hidden flex items-center text-[25px] cursor-pointer text-[#344f1f]'>
			{isOpen ? <FaTimes /> : <FaBars />}
		</div>

		{isOpen && (
			<div
				className='fixed inset-0 z-40 lg:hidden'
				onClick={() => setIsOpen(false)}
				aria-hidden='true'
			/>
		)}

		{isOpen && (
			<ul className='absolute top-14 left-0 w-full bg-white shadow-md flex flex-col
			items-center py-6 gap-6 text-[18px] text-[#344f1f] z-50'>

			<li className='transform transition duration-200 hover:scale-105'><a href="/#services" onClick={() =>setIsOpen(false)} >How it Works</a></li>

			<li className='transform transition duration-200 hover:scale-105'><a href="/#collections" onClick={() =>setIsOpen(false)} >Cars & Pricing</a></li>

			<li className='transform transition duration-200 hover:scale-105'><a href="/#help" onClick={() =>setIsOpen(false)} >Help</a></li>

			<li className='flex gap-1 items-center'>
				<FaGlobe /> 
				<a href="#" onClick={() =>setIsOpen(false)} >Eng</a>
				<FaChevronDown className='text-[14px] transform transition duration-200 hover:scale-105'/>
				</li>

			<li>
				<a href="#" onClick={openBooking} className='px-8 py-2 text-[20px] text-white font-bold bg-[#C9A36A] rounded-lg transition-colors duration-300 hover:bg-[#b99757]'>
			Reserve Now
		</a>
			</li>

			</ul>
		)}
		</nav>
	</header>
    
  )
}

export default Header
