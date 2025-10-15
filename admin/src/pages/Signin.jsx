import React, { useEffect, useState } from "react";
import AuthHeader from "../components/AuthHeader";
import { AuthFooter } from "../components/AuthFooter";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAdminSession } from "../context/AdminSessionContext";

const Signin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login, status, user } = useAdminSession();

  useEffect(() => {
    if (status === "ready" && user) {
      navigate("/dashboard", { replace: true });
    }
  }, [status, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    setShowSuccess(false);

    try {
      await login({ email, password });
      setShowSuccess(true);
      setTimeout(() => {
        navigate("/dashboard");
      }, 900);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to sign in");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
		<div className="flex flex-col justify-between">
			<AuthHeader />

			<section className="flex flex-col md:flex-row items-center gap-10 w-[90%] mx-auto mt-20 md:mt-28 relative">
				{/* Right Side Image */}
				<div className="order-1 md:order-2 relative w-full md:w-1/2 h-[60vh] max-w-[90%] mx-auto md:h-auto">
				<img
					src="/image.png"
					alt="Login Illustration"
					loading="lazy"
					className="w-full h-full object-cover rounded-md"
				/>
				<div
					className="
					absolute bottom-3 left-1/2 transform -translate-x-1/2 md:transform-none 
					md:translate-x-0 md:bottom-auto md:top-3 md:left-3
					text-[#3A3A3A] px-4 py-4 flex flex-col gap-2 bg-white/90 backdrop-blur-sm 
					shadow-lg rounded-xl sm:rounded-2xl w-[90%] sm:w-[70%] lg:w-[55%]
					"
				>
					<h2 className="font-bold text-2xl sm:text-3xl lg:text-3xl text-center">
					Welcome back 👋
					</h2>
					<p className="text-sm sm:text-base text-center">
					Sign in to access your account
					</p>
				</div>
				</div>

				{/* Left Side Form */}
				<div className="order-2 md:order-1 w-full md:w-1/2 flex justify-center gap-2">
				<form
					onSubmit={handleSubmit}
					className="w-[90%] md:w-[100%] flex flex-col gap-8 md:gap-12 items-center"
				>
					{/* Email Field */}
					<div className="relative w-[319px] md:w-[580px]">
					<input
						type="email"
						id="email"
						value={email}
						onChange={(event) => setEmail(event.target.value)}
						className="peer w-full border border-gray-300 rounded-lg p-3 pt-6 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
						placeholder="Email"
						required
					/>
					<label
						htmlFor="email"
						className="absolute left-3 top-3 text-gray-500 text-sm transition-all duration-200 
						peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
						peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm 
						peer-focus:text-[#C9A36A] bg-white px-1"
					>
						Email
					</label>
					</div>

					{/* Password Field */}
					<div className="relative w-[319px] md:w-[580px]">
					<input
						type={showPassword ? "text" : "password"}
						id="password"
						value={password}
						onChange={(event) => setPassword(event.target.value)}
						className="peer w-full border border-gray-300 rounded-lg p-3 pt-6 focus:ring-2 focus:ring-[#C9A36A] outline-none placeholder-transparent"
						placeholder="Password"
						required
					/>
					<label
						htmlFor="password"
						className="absolute left-3 top-3 text-gray-500 text-sm transition-all duration-200 
						peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 
						peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm 
						peer-focus:text-[#C9A36A] bg-white px-1"
					>
						Password
					</label>

					<span
						onClick={() => setShowPassword(!showPassword)}
						className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
					>
						{showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
					</span>

					<div className="text-right text-sm text-[#C9A36A] mt-2 cursor-pointer hover:underline">
						Forgot password?
					</div>
					</div>

					{/* Submit Button */}
					<button
					type="submit"
					disabled={isLoading}
					className="bg-[#C9A36A] text-white rounded-md font-semibold transition-colors duration-300 hover:bg-[#b99757] disabled:opacity-70 w-[319px] h-[65px] md:w-[580px] md:h-[81px] p-[10px]"
					>
					{isLoading ? "Signing In..." : "Sign In"}
					</button>
          {error && (
            <p className="text-red-600 text-sm text-center max-w-[319px] md:max-w-[580px]">
              {error}
            </p>
          )}
				</form>
				</div>

				{/* Modal Overlay (Loading or Success) */}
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
						{isLoading ? "Signing you in..." : "Welcome back!"}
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

export default Signin;
