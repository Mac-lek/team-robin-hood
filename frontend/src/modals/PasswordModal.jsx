import { useState } from 'react';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const PasswordModal = ({ onPasswordSubmit }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showVerifyPassword, setShowVerifyPassword] = useState(false);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-[70%] max-w-md px-6 py-10 flex flex-col gap-5 border border-[#3a3a3a]">
        
        <div>
          <label htmlFor="password" className="block mb-3 font-semibold">
            Password
          </label>
          <div className="relative w-full">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="******"
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
            >
              {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </div>
        </div>
        
        <div>
          <label htmlFor="verify" className="block mb-3 font-semibold">
            Verify Password
          </label>
          <div className="relative w-full">
            <input
              type={showVerifyPassword ? "text" : "password"}
              id="verify"
              placeholder="******"
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
            />
            <span
              onClick={() => setShowVerifyPassword(!showVerifyPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
            >
              {showVerifyPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
            </span>
          </div>
        </div>
        
        <button
          onClick={onPasswordSubmit}
          type="submit"
          className="bg-[#C9A36A] text-white py-2 rounded-md font-semibold transition-colors duration-300 hover:bg-[#b99757] w-full mx-auto"
        >
          Submit
        </button>

      </div>
    </div>
  );
};

export default PasswordModal;