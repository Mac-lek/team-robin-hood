import React, { useState, useRef } from "react";
import { FaTimes } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";

export default function EmailModal({ onSubmit, onClose }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const modalRef = useRef(null);

  const handleOutsideClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/auth/forgot-password`,
        { email },
        { headers: { "Content-Type": "application/json" } }
      );

      toast.success(response.data.message || "Password reset link sent!");
      onSubmit(); 
      onClose();  
    } catch (error) {
      console.error("Forgot password error:", error);
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Unable to send reset link. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-50"
      onClick={handleOutsideClick}
    >
      <div
        ref={modalRef}
        className="relative bg-white rounded-2xl shadow-xl w-[90%] max-w-md px-8 py-10 flex flex-col gap-5 border border-[#C9A36A]"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-black"
        >
          <FaTimes className="text-lg" />
        </button>

        <h2 className="text-center text-2xl font-semibold text-[#3A3A3A]">
          Forgot Password
        </h2>
        <p className="text-center text-gray-600 text-sm mb-2">
          Enter your registered email to receive a password reset link
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#C9A36A] outline-none text-gray-700"
          />

          <button
            type="submit"
            disabled={loading}
            className={`bg-[#C9A36A] text-white py-3 rounded-lg font-semibold transition duration-300 hover:bg-[#b99757] ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      </div>
    </div>
  );
}
