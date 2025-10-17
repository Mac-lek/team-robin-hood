import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import EmailModal from '../modals/EmailModal';
import SignInOTPModal from '../modals/SignInOTPModal';
import PasswordModal from '../modals/PasswordModal';
import SignInSuccessModal from '../modals/SignInSuccessModal';
import axios from 'axios';
import { toast } from 'react-toastify';

const SigninInput = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [showPassword, setShowPassword] = useState(true);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [showPassworModal, setShowPassworModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const forgot = () => setShowEmailModal(true);

  const handleOTP = () => {
    setShowEmailModal(false);
    setShowOTP(true);
  };

  const handlePassword = () => {
    setShowOTP(false);
    setShowPassworModal(true);
  };

  const handleSuccess = () => {
    setShowPassworModal(false);
    setShowSuccess(true);
  };

  const handleCloseSuccess = () => setShowSuccess(false);

  const searchParams = new URLSearchParams(window.location.search);
const carId = searchParams.get('id');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log(formData);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/auth/login`,
        formData,
        { headers: { 'Content-Type': 'application/json' } }
      );

      const { accessToken, message, localUser } = response.data;

      // Store the token and user data
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('localUser', JSON.stringify(localUser));

      // Show success message
      toast.success(message || 'Sign in successful!');

      // Get car ID from URL params and navigate

      if (carId) {
        navigate(`/reserve?id=${carId}`);  // Corrected to properly use carId
      } else {
        navigate('/');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Sign in failed. Please try again.';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className='mt-28'>
      <div className="flex flex-col md:flex-row gap-6 md:gap-10 w-[90%] mx-auto md:h-[75vh]">
        <div className="order-1 md:order-2 w-full md:w-1/2 h-[60vh] md:h-auto">
          <img
            src="/image.png"
            alt="A car"
            loading="lazy"
            className="w-full h-full object-cover rounded-md"
          />
        </div>

        {showEmailModal && <EmailModal onSubmit={handleOTP} />}
        {showOTP && <SignInOTPModal onContinue={handlePassword} />}
        {showPassworModal && <PasswordModal onPasswordSubmit={handleSuccess} />}
        {showSuccess && <SignInSuccessModal onClose={handleCloseSuccess} />}

        <div className="order-2 md:order-1 w-full md:w-1/2 flex flex-col justify-center">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 md:gap-8">
            {/* Email Input */}
            <div className="relative h-20">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder=" "
                className="peer w-full h-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
              />
              <label
                htmlFor="email"
                className="absolute left-4 -top-2 text-gray-500 transition-all duration-200 peer-placeholder-shown:-top-2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm peer-focus:text-[#C9A36A] bg-white px-1"
              >
                Email
              </label>
            </div>

            {/* Password Input */}
            <div className="relative h-20">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder=" "
                className="peer w-full h-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
              />
              <label
                htmlFor="password"
                className="absolute left-4 -top-2 text-gray-500 transition-all duration-200 peer-placeholder-shown:-top-2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm peer-focus:text-[#C9A36A] bg-white px-1"
              >
                Password
              </label>

              {/* Toggle Password Visibility */}
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform  -translate-y-1/2 cursor-pointer text-gray-500"
              >
                {showPassword ? <AiOutlineEyeInvisible className="h-5 w-5" /> : <AiOutlineEye className="h-5 w-5" />}
              </span>
            </div>

            {/* Remember me & Forgot Password */}
            <div className="flex justify-between">
              <label className="flex items-center gap-2">
                <input 
                  type="checkbox"
                  className="w-4 h-4 accent-[#C9A36A]"
                />
                <span>Remember me</span>
              </label>

              <button
                onClick={forgot}
                className="bg-[#C9A36A] text-white px-8 py-2 rounded-lg font-medium transition-colors duration-300 hover:bg-[#b99757]"
              >
                Forgot password
              </button>
            </div>

            {/* Submit Button */}
            <button
				type="submit"
				disabled={loading}
				className={`bg-[#C9A36A] text-white py-2 rounded-lg font-semibold transition-colors duration-300 hover:bg-[#b99757] flex items-center justify-center gap-2 ${
					loading ? 'opacity-80 cursor-not-allowed' : ''
				}`}
				>
				{loading ? (
					<>
					<svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
						<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
						<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
					</svg>
					Signing in...
					</>
				) : (
					'Submit'
				)}
				</button>
          </form>

          <Link 
			to={carId ? `/signup?id=${carId}` : '/signup'} 
			className="text-[#696969] mt-5"
		  >
            Don't have an account? <span className="text-[#C9A36A] font-semibold hover:underline">Sign up for free</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SigninInput;
