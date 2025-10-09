import { FaTimes } from "react-icons/fa";

export default function SignInSuccessModal({ onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 ">
      
      <div className="bg-white rounded-lg shadow-lg w-[70%] max-w-md px-6 py-10 relative border border-[#3a3a3a]">
        
       
        <button
          onClick={onClose}
          className="absolute top-3 right-8 text-gray-100  bg-gray-400 px-2 "
        >
          <FaTimes size={24} />
        </button>

        
       <p className="flex text-3xl font-semibold justify-center "> Successful</p>
      </div>
    </div>
  );
}
