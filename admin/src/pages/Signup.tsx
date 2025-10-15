import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from '../components/AuthHeader';
import { AuthFooter } from '../components/AuthFooter';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { useAdminSession } from '../context/AdminSessionContext';

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showVerifyPassword, setShowVerifyPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { register: registerAdmin, status, user } = useAdminSession();

  useEffect(() => {
    if (status === 'ready' && user) {
      navigate('/dashboard', { replace: true });
    }
  }, [status, user, navigate]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    setShowSuccess(false);

    try {
      await registerAdmin({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phoneNumber: phoneNumber.trim(),
        password,
      });
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 900);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
		<div className='flex flex-col justify-between'>
		<AuthHeader />

		<section className="flex flex-col md:flex-row items-center gap-10 w-[90%] mx-auto mt-28 relative">
			{/* Right Side Image */}
			<div className="order-1 md:order-2 relative w-full md:w-1/2 h-[60vh] max-w-[90%] mx-auto md:h-auto">
			<img
				src="/image.png"
				alt="Signup Illustration"
				loading="lazy"
				className="w-full h-full object-cover rounded-md"
			/>

			{/* Overlay Text */}
			<div
				className="
				absolute bottom-3 left-1/2 transform -translate-x-1/2 md:transform-none 
				md:translate-x-0 md:bottom-auto md:top-3 md:left-3
				text-[#3A3A3A] px-4 py-4 flex flex-col gap-2 bg-white/90 backdrop-blur-sm 
				shadow-lg rounded-xl sm:rounded-2xl w-[90%] sm:w-[70%] lg:w-[55%]
				"
			>
				<h2 className="font-bold text-2xl sm:text-3xl lg:text-3xl text-center">
				Good to have you onboard
				</h2>
				<p className="text-sm sm:text-base text-center">
				Create an account with ease and be sure of comfort
				</p>
			</div>
			</div>

			{/* Left Side Form */}
			<div className="order-2 md:order-1 w-full md:w-1/2">
			<form
				onSubmit={handleSubmit}
				className="w-[95%] md:w-[90%] flex flex-col justify-between gap-8"
			>
				{/* Names */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div className="relative">
						<input
							type="text"
							id="firstName"
							value={firstName}
							onChange={(event) => setFirstName(event.target.value)}
							className="peer w-full border border-gray-300 rounded-lg p-4 pt-6 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
							placeholder="First Name*"
							required
						/>
						<label
							htmlFor="firstName"
							className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
							peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 
							peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
							peer-focus:text-[#C9A36A] bg-white px-1"
						>
							First Name*
						</label>
					</div>

					<div className="relative">
						<input
							type="text"
							id="lastName"
							value={lastName}
							onChange={(event) => setLastName(event.target.value)}
							className="peer w-full border border-gray-300 rounded-lg p-4 pt-6 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
							placeholder="Last Name*"
							required
						/>
						<label
							htmlFor="lastName"
							className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
							peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 
							peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
							peer-focus:text-[#C9A36A] bg-white px-1"
						>
							Last Name*
						</label>
					</div>
				</div>

				{/* Email */}
				<div className="relative">
					<input
						type="email"
						id="email"
						value={email}
						onChange={(event) => setEmail(event.target.value)}
						className="peer w-full border border-gray-300 rounded-lg p-4 pt-6 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
						placeholder="Email*"
						required
					/>
					<label
						htmlFor="email"
						className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
						peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 
						peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
						peer-focus:text-[#C9A36A] bg-white px-1"
					>
						Email*
					</label>
				</div>

				{/* Phone */}
				<div className="relative">
					<input
						type="tel"
						id="phoneNumber"
						value={phoneNumber}
						onChange={(event) => setPhoneNumber(event.target.value)}
						className="peer w-full border border-gray-300 rounded-lg p-4 pt-6 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
						placeholder="Phone Number*"
						required
					/>
					<label
						htmlFor="phoneNumber"
						className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
						peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 
						peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
						peer-focus:text-[#C9A36A] bg-white px-1"
					>
						Phone Number*
					</label>
				</div>

				{/* Password */}
				<div className="relative">
					<input
						type={showPassword ? "text" : "password"}
						id="password"
						value={password}
						onChange={(event) => setPassword(event.target.value)}
						className="peer w-full border border-gray-300 rounded-lg p-4 pt-6 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
						placeholder="Password*"
						required
					/>
					<label
						htmlFor="password"
						className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
						peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 
						peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
						peer-focus:text-[#C9A36A] bg-white px-1"
					>
						Password*
					</label>

					<span
						onClick={() => setShowPassword(!showPassword)}
						className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
					>
						{showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
					</span>
				</div>

				{/* Verify Password */}
				<div className="relative">
					<input
						type={showVerifyPassword ? "text" : "password"}
						id="verify"
						value={confirmPassword}
						onChange={(event) => setConfirmPassword(event.target.value)}
						className="peer w-full border border-gray-300 rounded-lg p-4 pt-6 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
						placeholder="Verify Password*"
						required
					/>
					<label
						htmlFor="verify"
						className="absolute text-gray-500 left-3 -top-1 transition-all duration-200 
						peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 
						peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-sm 
						peer-focus:text-[#C9A36A] bg-white px-1"
					>
						Verify Password*
					</label>

					<span
						onClick={() => setShowVerifyPassword(!showVerifyPassword)}
						className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
					>
						{showVerifyPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
					</span>
				</div>

				{/* Submit Button */}
				<button
					type="submit"
					disabled={isLoading}
					className="w-full bg-[#C9A36A] text-white font-semibold py-4 rounded-lg text-lg transition duration-300 hover:bg-[#b99757] disabled:opacity-70"
				>
					{isLoading ? "Creating Account..." : "Submit"}
				</button>
				{error && (
					<p className="text-red-600 text-sm text-center">{error}</p>
				)}
			</form>
			</div>

			{/* Modal Overlay (Success / Loading) */}
			<AnimatePresence>
			{(isLoading || showSuccess) && (
				<motion.div
				className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				>
				<motion.div
					className="bg-white rounded-2xl p-10 shadow-xl flex flex-col items-center justify-center gap-5"
					initial={{ scale: 0.8, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					exit={{ scale: 0.8, opacity: 0 }}
				>
					{isLoading ? (
					<div className="w-14 h-14 border-4 border-[#C9A36A] border-t-transparent rounded-full animate-spin"></div>
					) : (
					<motion.div
						initial={{ scale: 0 }}
						animate={{ scale: 1 }}
						transition={{ type: "spring", stiffness: 200 }}
					>
						<FaCheckCircle className="text-[#C9A36A] text-6xl" />
					</motion.div>
					)}

					<p className="text-lg font-semibold text-gray-700">
					{isLoading ? "Processing..." : "Successful"}
					</p>
				</motion.div>
				</motion.div>
			)}
			</AnimatePresence>
		</section>

		<AuthFooter />
		</div>
    </>
  );
};

export default Signup;
