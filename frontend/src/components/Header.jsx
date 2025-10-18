import React from 'react'

const LANDING_PAGE_URL = import.meta.env.VITE_LANDING_URL;

const Header = () => {
  return (
    <header className='fixed inset-x-0 top-0 z-30 bg-white h-20 lg:h-28 flex items-center'>
		<nav className='lg:bg-transparent bg-white items-center flex  px-6 lg:px-0 w-full max-w-[90%] mx-auto '>
      
	  	<a href={LANDING_PAGE_URL}>
			<img src="logo1.png" alt="Logo" className='h-8 w-auto md:10' />
		</a>
    </nav>
      
    </header>
  )
}

export default Header
