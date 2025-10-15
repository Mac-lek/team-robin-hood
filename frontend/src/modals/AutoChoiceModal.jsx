import { FaTimes } from "react-icons/fa";

export default function AutoChoiceModal({ onClose, onContinueAsGuest, onRequestAuth }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 ">
      
      <div className="bg-white rounded-lg shadow-lg w-[70%] max-w-md px-6 py-20 relative border border-[#3a3a3a]">
        
       
        <button
          onClick={onClose}
          className="absolute top-3 right-8 text-gray-100  bg-gray-400 px-2 "
        >
          <FaTimes size={24} />
        </button>

        
        <button
          onClick={() => {
            onClose?.();
            onRequestAuth?.();
          }}
          className="w-full py-3 text-white font-semibold rounded-lg mb-4 bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]"
        >
          Sign up / login
        </button>

        
        <p className="text-center font-medium text-gray-700 mb-4">Or</p>

        
        <button
          onClick={() => {
            onClose?.();
            onContinueAsGuest?.();
          }}
          className="w-full py-3 bg-gray-400 text-white font-semibold rounded-lg hover:bg-gray-500"
        >
          Continue as guest
        </button>
      </div>
    </div>
  );
}
