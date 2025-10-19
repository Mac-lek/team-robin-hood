import { FaTimes } from "react-icons/fa";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const AutoChoiceModal = ({
  isOpen,
  onClose,
  mode = "guest",
  onSignIn,
  onContinueAsGuest,
  onUseAccount,
}) => {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const authenticatedView = mode === "authenticated";

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-sm"
      aria-hidden={!isOpen}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        ref={modalRef}
        className="relative w-[90%] max-w-lg rounded-xl border border-gray-200 bg-white px-8 py-10 shadow-xl"
        role="dialog"
        aria-modal="true"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 10 }}
        transition={{ duration: 0.2 }}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 text-gray-500 transition hover:text-gray-800 focus:outline-none"
        >
          <FaTimes size={20} />
        </button>

        <h2 className="mb-4 text-center text-2xl font-semibold text-gray-800">
          {authenticatedView
            ? "How would you like to continue?"
            : "Choose an Option"}
        </h2>

        <p className="mb-8 text-center text-sm text-gray-600">
          {authenticatedView
            ? "You’re signed in. Use your account details or continue as a guest."
            : "Sign in for the fastest checkout or continue as a guest."}
        </p>

        <div className="space-y-4">
          {authenticatedView ? (
            <>
              <button
                type="button"
                onClick={onUseAccount}
                className="w-full rounded-lg bg-[#064F3B] py-3 text-white font-semibold transition hover:bg-[#053729] focus:outline-none focus:ring-4 focus:ring-[#064F3B]/40"
              >
                Use My Account
              </button>
              <button
                type="button"
                onClick={onContinueAsGuest}
                className="w-full rounded-lg bg-[#C9A36A] py-3 text-white font-semibold transition hover:bg-[#b99757] focus:outline-none focus:ring-4 focus:ring-[#C9A36A]/40"
              >
                Continue as Guest
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onSignIn}
                className="w-full rounded-lg bg-[#C9A36A] py-3 text-white font-semibold transition hover:bg-[#b99757] focus:outline-none focus:ring-4 focus:ring-[#C9A36A]/40"
              >
                Sign in / Create Account
              </button>
              <button
                type="button"
                onClick={onContinueAsGuest}
                className="w-full rounded-lg bg-gray-500 py-3 text-white font-semibold transition hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-400/40"
              >
                Continue as Guest
              </button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AutoChoiceModal;
