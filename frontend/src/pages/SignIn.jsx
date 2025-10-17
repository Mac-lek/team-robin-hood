import React from 'react'
import { SignupFooter } from '../SignUp/SignupFooter'
import SigninInput from '../SignIn/SigninInput'
import Header from '../components/Header'

const SignIn = () => {
  return (
    <div>
		<Header />
      <SigninInput />
      <SignupFooter />
    </div>
  )
}

export default SignIn
