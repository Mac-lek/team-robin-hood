import React from "react";
import { FaEnvelopeOpenText } from "react-icons/fa";

export default function CheckEmailModal({ isOpen, onClose, email }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div className="relative bg-white rounded-lg shadow-lg w-[70%] max-w-md px-6 py-10 flex flex-col gap-6 items-center justify-center border border-[#3a3a3a] z-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="bg-[#C9A36A]/20 p-4 rounded-full">
            <FaEnvelopeOpenText className="text-[#C9A36A] text-4xl" />
          </div>

          <h2 className="text-xl font-semibold text-[#3A3A3A]">
            Check Your Email
          </h2>

          <p className="text-gray-600 text-sm leading-relaxed">
            We’ve sent a confirmation link to{" "}
            <span className="font-medium text-[#C9A36A]">{email}</span>. <br />
            Please check your inbox and click the link to verify your account.
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2 text-white font-semibold rounded-lg bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]"
        >
          Continue to Sign In
        </button>
      </div>
    </div>
  );
}
