import { useState } from 'react';
import { FaGlobe, FaChevronDown, FaBars, FaTimes } from "react-icons/fa";

const AuthHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
	<>
		<header className='fixed inset-x-0 top-0 z-30 bg-white h-20 lg:h-28 flex items-center justify-between'>
			<nav className='lg:bg-transparent bg-white items-center  flex justify-between px-6 lg:px-0 w-full max-w-[90%] mx-auto '>
			<img src="logo1.png" alt="Logo" className='h-8 w-auto md:10' />

			<div>
				<ul  className='hidden lg:flex gap-6 text-[18px] text-[#344f1f]'>

					<li className='transform font-bold transition duration-200 hover:scale-105'><a href="#services">How it Works</a></li>
					<li className='transform font-bold transition duration-200 hover:scale-105'><a href="#collections">Cars & Pricing</a></li>
					<li className='transform font-bold transition duration-200 hover:scale-105'><a href="#help">Help</a></li>

					<li className='flex gap-1 font-bold items-center transform transition duration-200 hover:scale-105'>
					<FaGlobe /> 
					<a href="#">Eng</a>
					<FaChevronDown className='text-[14px]'/>

					</li>
				</ul>
			</div>
			<div onClick={() => setIsOpen(!isOpen)}className='lg:hidden flex items-center text-[25px] cursor-pointer text-[#344f1f]'>
				{isOpen ? <FaTimes /> : <FaBars />}
			</div>

			{/* Click-away backdrop for mobile menu */}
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

				<li className='transform font-bold transition duration-200 hover:scale-105'><a href="#services" onClick={() =>setIsOpen(false)} >How it Works</a></li>

				<li className='transform font-bold transition duration-200 hover:scale-105'><a href="#collections" onClick={() =>setIsOpen(false)} >Cars & Pricing</a></li>

				<li className='transform font-bold transition duration-200 hover:scale-105'><a href="#help" onClick={() =>setIsOpen(false)} >Help</a></li>

				<li className='flex gap-1 font-bold items-center'>
					<FaGlobe /> 
					<a href="#" onClick={() =>setIsOpen(false)} >Eng</a>
					<FaChevronDown className='text-[14px] transform transition duration-200 hover:scale-105'/>
					</li>

				</ul>
			)}
			</nav>
		</header>
	</>
  )
}

export default AuthHeader

