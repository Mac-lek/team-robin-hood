import React, { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import CheckEmailModal from "../modals/CheckEmailModal";

const InputField = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showCheckEmailModal, setShowCheckEmailModal] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    accountType: "customer",
  });

  const searchParams = new URLSearchParams(window.location.search);
  const carId = searchParams.get("id");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (checked ? "admin" : "customer") : value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/api/auth/signup`,
      formData,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    toast.success("Account created successfully!");
    
    setShowCheckEmailModal(true);

  } catch (error) {
    console.error("Signup error:", error);

    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      "Signup failed. Please try again.";

    toast.error(message);
  }
};


  return (
    <>
      <section className="flex flex-col md:flex-row gap-6 md:gap-10 w-[90%] mx-auto md:h-auto mt-20 md:mt-30">
        <div className="order-1 md:order-2 relative w-full md:w-1/2 h-[60vh] max-w-[90%] mx-auto md:h-auto">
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
              Good to have you onboard
            </h2>
            <p className="text-sm sm:text-base text-center">
              Create an account with ease and be sure of comfort
            </p>
          </div>
        </div>

        <div className="order-2 md:order-1 w-full md:w-1/2 flex justify-center">
          <form
            onSubmit={handleSubmit}
            className="w-full md:w-[90%] flex flex-col gap-6 md:gap-10"
          >
            <div className="relative h-20">
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder=" "
                required
                className="peer w-full h-full px-4 py-2 border border-gray-300 
                rounded-lg focus:ring-2 focus:ring-[#C9A36A] outline-none 
                placeholder-transparent"
              />
              <label
                htmlFor="firstName"
                className="absolute left-4 -top-2 text-gray-500 transition-all 
                duration-200 peer-placeholder-shown:-top-2 
                peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base 
                peer-focus:top-1 peer-focus:text-sm peer-focus:text-[#C9A36A] bg-white px-1"
              >
                First Name
              </label>
            </div>

            <div className="relative h-20">
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder=" "
                required
                className="peer w-full h-full px-4 py-2 border border-gray-300 
                rounded-lg focus:ring-2 focus:ring-[#C9A36A] outline-none 
                placeholder-transparent"
              />
              <label
                htmlFor="lastName"
                className="absolute left-4 -top-2 text-gray-500 transition-all 
                duration-200 peer-placeholder-shown:-top-2 
                peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base 
                peer-focus:top-1 peer-focus:text-sm peer-focus:text-[#C9A36A] bg-white px-1"
              >
                Last Name
              </label>
            </div>

            <div className="relative h-20">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder=" "
                required
                className="peer w-full h-full px-4 py-2 border border-gray-300 
                rounded-lg focus:ring-2 focus:ring-[#C9A36A] outline-none 
                placeholder-transparent"
              />
              <label
                htmlFor="email"
                className="absolute left-4 -top-2 text-gray-500 transition-all 
                duration-200 peer-placeholder-shown:-top-2 
                peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base 
                peer-focus:top-1 peer-focus:text-sm peer-focus:text-[#C9A36A] bg-white px-1"
              >
                Email
              </label>
            </div>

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
                Password
              </label>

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

            <label className="flex items-center gap-2 text-sm text-[#3A3A3A] font-medium">
              <input
                type="checkbox"
                name="accountType"
                value="admin"
                checked={formData.accountType === "admin"}
                onChange={handleChange}
                className="h-4 w-4 rounded border-gray-300 text-[#C9A36A] focus:ring-[#C9A36A]"
              />
              Create admin account (testing only)
            </label>

            <button
              type="submit"
              className="bg-[#C9A36A] text-white rounded-md font-semibold 
              transition-colors duration-300 hover:bg-[#b99757] 
             h-[65px] md:h-[81px] p-[10px]"
            >
              Submit
            </button>

            <Link
              to={carId ? `/signin?id=${carId}` : "/signin"}
              className="text-[#696969] mt-5"
            >
              Already have an account?{" "}
              <span className="text-[#C9A36A] font-semibold hover:underline">
                Sign in
              </span>
            </Link>
          </form>
        </div>
      </section>

      <CheckEmailModal
        isOpen={showCheckEmailModal}
        onClose={() => {
          setShowCheckEmailModal(false);
          if (carId) {
            navigate(`/signin?id=${carId}`);
          } else {
            navigate("/signin");
          }
        }}
        email={formData.email}
      />
    </>
  );
};

export default InputField;
