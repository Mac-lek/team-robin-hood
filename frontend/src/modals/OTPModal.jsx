export default function OTPModal({ onContinue }) {

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md px-6 py-15 flex flex-col gap-5 items-center justify-center">
        
        <p className="text-center">Confirm OTP CODE sent via email</p>

        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="p-3 bg-[#eaeaea] font-bold"> </div>
          ))}
        </div>
        
        <button 
        onClick={onContinue}
        className="w-full py-3 text-white font-semibold rounded-lg mb-4 bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]">
          Continue
        </button>
      </div>
    </div>
  );
}

