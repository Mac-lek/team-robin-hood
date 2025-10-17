import React from 'react'
import { SignupFooter } from '../SignUp/SignupFooter';
import InputField from '../SignUp/InputField';
import NewHeader from '../components/NewHeader';


const Signup = () => {

	
	return (
		<>
		<NewHeader />
		<div className='flex flex-col justify-between h-[100vh]'>
		<InputField />
		<SignupFooter />
		</div>
		</>
	)
}

export default Signup


