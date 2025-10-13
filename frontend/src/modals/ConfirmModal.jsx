export default function ConfirmModal({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <div
            className="bg-white rounded-2xl shadow-lg p-30 text-center"
          >
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Confirm!</h2>
            <p className="text-gray-600 font-medium mb-1">
              Your booking is Successful
            </p>
            <p className="text-gray-500">
              We’ve sent your booking details via email
            </p>

            <button
              onClick={onClose}
              className="mt-6 bg-[#C9A36A] hover:bg-[#b08959] text-white font-medium py-2 px-6 rounded-lg transition"
            >
              OK
            </button>
          </div>
        </div>
      )}
	</>
  );
}
