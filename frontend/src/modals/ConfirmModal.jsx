import { motion, AnimatePresence } from "framer-motion";
import { FaCheck } from "react-icons/fa";

export default function ConfirmModal({
  isOpen,
  onClose,
  title = "Booking Confirmed!",
  subtitle = "Your soft booking was successful 🎉",
  description = "We’ve sent your booking details via email.",
  ctaLabel = "Continue",
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 40 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-white w-[90%] max-w-md mx-auto rounded-2xl shadow-2xl p-8 text-center relative"
          >
            <div className="flex justify-center mb-5">
              <div className="w-16 h-16 bg-[#C9A36A]/10 rounded-full flex items-center justify-center">
                <FaCheck size={40} className="text-[#C9A36A]" />
              </div>
            </div>

            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              {title}
            </h2>

            {subtitle ? (
              <p className="text-gray-600 font-medium mb-1">{subtitle}</p>
            ) : null}
            {description ? (
              <p className="text-gray-500 text-sm">{description}</p>
            ) : null}

            <div className="mt-6">
              <button
                onClick={onClose}
                className="bg-[#C9A36A] hover:bg-[#b99757] text-white font-medium py-2 px-8 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md"
              >
                {ctaLabel}
              </button>
            </div>

            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-400 hover:text-[#C9A36A] transition-colors"
              aria-label="Close"
            >
              ✕
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
