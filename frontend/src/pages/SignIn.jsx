import React from 'react'
import { SignupFooter } from '../SignUp/SignupFooter'
import SigninInput from '../SignIn/SigninInput'
import NewHeader from '../components/NewHeader'

const SignIn = () => {
  return (
    <div>
		<NewHeader />
      <SigninInput />
      <SignupFooter />
    </div>
  )
}

export default SignIn
