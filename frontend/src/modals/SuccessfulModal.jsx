import { FaTimes } from "react-icons/fa";

export default function SuccessfulModal({ onClose }) {
 const feature = () => {
    alert("Feature coming soon")
 }
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 ">
      
      <div className="bg-white rounded-lg shadow-lg w-[70%] max-w-md px-6 py-10 relative border border-[#3a3a3a]">
        
       
        <button
          onClick={onClose}
          className="absolute top-3 right-8 text-gray-100  bg-gray-400 px-2"
        >
          <FaTimes size={24} />
        </button>

        <div className="flex flex-col gap-5">
        <p className="text-2xl text-center font-medium text-gray-700 mb-4">Successful</p>

        
        <button 
        onClick={feature}
        className="w-full py-2 text-white font-semibold rounded-lg bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]">
          Proceed to pay
        </button>
        </div>
      </div>
    </div>
  );
}
