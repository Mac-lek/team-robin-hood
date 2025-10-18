import React from 'react'
import { SignupFooter } from '../SignUp/SignupFooter';
import InputField from '../SignUp/InputField';
import Header from '../components/Header';


const Signup = () => {

	
	return (
		<>
		<Header />
		<div className='flex flex-col justify-between h-[100vh]'>
		<InputField />
		<SignupFooter />
		</div>
		</>
	)
}

export default Signup


