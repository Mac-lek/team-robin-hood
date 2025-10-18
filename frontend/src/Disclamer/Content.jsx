import React, { useState } from "react";
import ConfirmModal from "../modals/ConfirmModal";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const Content = () => {
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(window.location.search);
  const carId = searchParams.get("id");
  const isGuest = searchParams.get("guest") === "true";

  // Optional user form data (if needed)
  const [formData, setFormData] = useState({
    firstName: "Guest",
    lastName: "User",
    email: "guest@example.com",
    phoneNumber: "1234567890",
    driverLicenseNumber: "DL987654",
  });

  const handleSave = async () => {
    if (!carId) {
      navigate("/cars");
      return;
    }

    setIsLoading(true);

    try {
      const baseUrl = import.meta.env.VITE_BACKEND_URL;
      const apiUrl = `${baseUrl}/api/reservations/createreservation`;

      const storedReservation = JSON.parse(localStorage.getItem("reservation"));
      if (!storedReservation) {
        toast.error("Missing reservation details. Please go back and start again.");
		navigate("/cars");
        return;
      }

      const { pickupAddress, dropoffAddress, pickupAt, dropoffAt } = storedReservation;

      // Construct request body
      const requestData = {
        carId: parseInt(carId),
        startDate: pickupAt,
        endDate: dropoffAt,
        pickupLocation: pickupAddress,
        dropoffLocation: dropoffAddress,
        ...formData,
      };

      // Headers depending on guest or logged-in user
      const headers = { "Content-Type": "application/json" };
      const response = await axios.post(apiUrl, requestData, { headers });

      // Save the reservation response
      localStorage.setItem("reservation", JSON.stringify(response.data.reservation));

      toast.success(response.data.message || "Reservation Successful!");
      setShowModal(true);
    } catch (error) {
      console.error("Reservation error:", error);
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Reservation failed. Please try again.";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-20 w-[93%] md:w-[90%] mx-auto">
      <h2 className="text-[#3a3a3a] text-center md:text-left font-bold text-[30px] md:text-[40px]">
        Guest Booking Disclaimer !!!
      </h2>

      <p className="text-xl mt-20 mb-40 text-[#3a3a3a] max-w-xl text-justify md:text-left">
        You can book as a guest without creating an account. Please note that while your booking is
        fully valid and confirmed, some features such as trip history, saved payment methods, and
        faster re-booking will only be available for registered users. Also note your booking can be
        overridden by an account holder after 12 hours of soft reservation without signup and payment
        confirmation.
      </p>

      <div className="flex gap-5 md:gap-10 mt-6 justify-center md:justify-start">
        <button
          type="button"
          onClick={handleSave}
          disabled={isLoading}
          className={`w-[146px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] text-white font-semibold rounded-[10px] 
            bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757] flex items-center justify-center 
            ${isLoading ? "opacity-70 cursor-not-allowed" : ""}`}
        >
          {isLoading ? "Processing..." : "I agree"}
        </button>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-[146px] h-[43px] md:w-[208px] md:h-[54px] p-[10px] border rounded-[10px] bg-gray-100 text-[#3a3a3a] font-semibold hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>

      <ConfirmModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
};

export default Content;
