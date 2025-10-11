import { useState, useRef } from "react";

export default function SignInOTPModal({ onContinue }) {
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const inputRefs = useRef([]);

  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      
      if (value && index < otp.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").slice(0, 5).split("");
    const newOtp = [...otp];
    paste.forEach((char, i) => {
      if (/^[0-9]$/.test(char)) newOtp[i] = char;
    });
    setOtp(newOtp);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-[70%] max-w-md px-6 py-10 flex flex-col gap-5 items-center justify-center border border-[#3a3a3a]">
        <p className="text-center font-medium">
          Confirm OTP code sent via email
        </p>

        
        <div className="flex gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              className="w-12 h-12 text-center text-lg font-bold bg-[#eaeaea] rounded-md focus:outline-none focus:ring-1 focus:ring-[#3a3a3a]"
            />
          ))}
        </div>

        <button
          onClick={onContinue}
          className="w-full py-2 text-white font-semibold rounded-lg bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]"
        >
          Continue
        </button>
      </div>
    </div>
  );
}