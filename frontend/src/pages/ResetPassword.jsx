import React, { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Header from "../components/Header";
import { SignupFooter } from "../SignUp/SignupFooter";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  // Extract access_token from URL params
  const hash = window.location.hash.substring(1);
  const params = new URLSearchParams(hash);
  const access_token = params.get("access_token");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.password || !formData.confirmPassword) {
      toast.error("Please fill in both fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
	  
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/auth/reset-password`,
        {
          password: formData.password,
          access_token,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      toast.success(response.data.message || "Password reset successful!");
      navigate("/signin");
    } catch (error) {
      console.error("Password reset error:", error);
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to reset password. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
	<>
		<Header />
		    <section className='mt-28'>
			<div className="flex flex-col md:flex-row gap-6 md:gap-10 w-[90%] mx-auto md:h-[75vh]">
				<div className="order-1 md:order-2 relative w-full md:w-1/2 h-[60vh] md:h-auto">
					<img
					src="/image.png"
					alt="A car"
					loading="lazy"
					className="w-full h-full object-cover rounded-md"
					/>
					<div
					className="absolute bottom-3 left-1/2 transform -translate-x-1/2 
					md:transform-none md:translate-x-0 md:bottom-auto md:top-3 md:left-3
					text-[#3A3A3A] px-4 py-4 flex flex-col gap-2 bg-white/90 backdrop-blur-sm 
					shadow-lg rounded-xl sm:rounded-2xl w-[90%] sm:w-[70%] lg:w-[55%]"
					>
					<h2 className="font-bold text-2xl sm:text-3xl text-center">
						Reset Your Password
					</h2>
					<p className="text-sm sm:text-base text-center">
						Create a strong and secure password to continue
					</p>
					</div>
				</div>

				<div className="order-2 md:order-1 w-full md:w-1/2 flex  flex-col justify-center">
					<form onSubmit={handleSubmit} className="flex flex-col gap-6 md:gap-8">
					{/* New Password */}
					<div className="relative h-20">
						<input
						type={showPassword ? "text" : "password"}
						id="password"
						name="password"
						value={formData.password}
						onChange={handleChange}
						placeholder=" "
						required
						className="peer w-full h-full px-4 py-2 border border-gray-300 
						rounded-lg focus:ring-2 focus:ring-[#C9A36A] outline-none 
						placeholder-transparent"
						/>
						<label
						htmlFor="password"
						className="absolute left-4 -top-2 text-gray-500 transition-all 
						duration-200 peer-placeholder-shown:-top-2 
						peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base 
						peer-focus:top-1 peer-focus:text-sm peer-focus:text-[#C9A36A] bg-white px-1"
						>
						New Password
						</label>

						{/* Toggle Password Visibility */}
						<span
						onClick={() => setShowPassword(!showPassword)}
						className="absolute right-3 top-1/2 transform -translate-y-1/2 
						cursor-pointer text-gray-500"
						>
						{showPassword ? (
							<AiOutlineEyeInvisible className="h-5 w-5" />
						) : (
							<AiOutlineEye className="h-5 w-5" />
						)}
						</span>
					</div>

					{/* Confirm Password */}
					<div className="relative h-20">
						<input
						type={showConfirmPassword ? "text" : "password"}
						id="confirmPassword"
						name="confirmPassword"
						value={formData.confirmPassword}
						onChange={handleChange}
						placeholder=" "
						required
						className="peer w-full h-full px-4 py-2 border border-gray-300 
						rounded-lg focus:ring-2 focus:ring-[#C9A36A] outline-none 
						placeholder-transparent"
						/>
						<label
						htmlFor="confirmPassword"
						className="absolute left-4 -top-2 text-gray-500 transition-all 
						duration-200 peer-placeholder-shown:-top-2 
						peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base 
						peer-focus:top-1 peer-focus:text-sm peer-focus:text-[#C9A36A] bg-white px-1"
						>
						Confirm New Password
						</label>

						<span
						onClick={() => setShowConfirmPassword(!showConfirmPassword)}
						className="absolute right-3 top-1/2 transform -translate-y-1/2 
						cursor-pointer text-gray-500"
						>
						{showConfirmPassword ? (
							<AiOutlineEyeInvisible className="h-5 w-5" />
						) : (
							<AiOutlineEye className="h-5 w-5" />
						)}
						</span>
					</div>

					{/* Submit Button */}
					<button
						type="submit"
						disabled={loading}
						className={`bg-[#C9A36A] text-white rounded-md font-semibold 
						transition-colors duration-300 hover:bg-[#b99757] 
						h-[65px] md:h-[81px] p-[10px] ${
						loading ? "opacity-70 cursor-not-allowed" : ""
						}`}
					>
						{loading ? "Resetting..." : "Reset Password"}
					</button>
					</form>
				</div>
			</div>
		</section>
		<SignupFooter />
	</>
  );
};

export default ResetPassword;
