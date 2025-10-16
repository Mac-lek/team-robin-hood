import { FaTimes } from "react-icons/fa";
import { useEffect, useRef } from "react";

export default function AutoChoiceModal({ isOpen, onClose, onSignIn, onContinueAsGuest }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 bg-black/10 bg-opacity-50 backdrop-blur-sm transition-all duration-300 ease-in-out"
      aria-labelledby="modal-title"
      aria-hidden={!isOpen}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        ref={modalRef}
        className="bg-white rounded-lg shadow-xl w-[90%] max-w-lg px-8 py-12 relative border border-gray-300 transition-transform transform"
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-800 focus:outline-none"
          aria-label="Close modal"
        >
          <FaTimes size={24} />
        </button>

        <h2 id="modal-title" className="text-2xl font-semibold text-center text-gray-800 mb-8">
          Choose an Option
        </h2>

        <button
          onClick={onSignIn}
          className="w-full py-3 mb-6 text-white font-semibold rounded-lg bg-[#C9A36A] transition-all duration-300 hover:bg-[#b99757] focus:ring-4 focus:ring-[#C9A36A]/50 focus:outline-none"
        >
          Sign up / Login
        </button>

        <p className="text-center text-gray-600 mb-6">Or</p>

        <button
          onClick={onContinueAsGuest}
          className="w-full py-3 bg-gray-400 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-gray-500 focus:ring-4 focus:ring-gray-400/50 focus:outline-none"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
}