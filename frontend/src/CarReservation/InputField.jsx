import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";

const FIFTEEN_MINUTES = 15 * 60 * 1000;
const TWO_HOURS = 2 * 60 * 60 * 1000;

const isValidDate = (value) => value instanceof Date && !Number.isNaN(value.getTime());

const toStartDateIso = (dateString) => {
  if (!dateString) return null;
  if (dateString.includes("T")) {
    const parsed = new Date(dateString);
    return isValidDate(parsed) ? parsed.toISOString() : null;
  }
  const [year, month, day] = dateString.split("-").map(Number);
  if ([year, month, day].some((part) => Number.isNaN(part))) return null;

  const now = new Date();
  const defaultTime = new Date(year, month - 1, day, 9, 0, 0, 0);
  const dayEnd = new Date(year, month - 1, day, 23, 59, 59, 999);

  let candidate = defaultTime;
  if (candidate <= now) {
    const nowWithBuffer = new Date(now.getTime() + FIFTEEN_MINUTES);
    candidate = nowWithBuffer > dayEnd ? dayEnd : nowWithBuffer;
  }

  if (candidate <= now) {
    candidate = new Date(now.getTime() + 60 * 1000);
  }

  return candidate.toISOString();
};

const toEndDateIso = (dateString, startIso) => {
  if (!dateString) return null;
  if (dateString.includes("T")) {
    const parsed = new Date(dateString);
    return isValidDate(parsed) ? parsed.toISOString() : null;
  }
  const [year, month, day] = dateString.split("-").map(Number);
  if ([year, month, day].some((part) => Number.isNaN(part))) return null;

  const now = new Date();
  const defaultTime = new Date(year, month - 1, day, 17, 0, 0, 0);
  const dayEnd = new Date(year, month - 1, day, 23, 59, 59, 999);
  const startDate = startIso ? new Date(startIso) : null;

  let candidate = defaultTime;

  if (isValidDate(startDate) && candidate <= startDate) {
    const startWithBuffer = new Date(startDate.getTime() + TWO_HOURS);
    candidate = startWithBuffer > dayEnd ? dayEnd : startWithBuffer;
  }

  const isSameDayAsNow =
    year === now.getFullYear() &&
    month === now.getMonth() + 1 &&
    day === now.getDate();

  if (isSameDayAsNow && candidate <= now) {
    const nowWithBuffer = new Date(now.getTime() + FIFTEEN_MINUTES);
    candidate = nowWithBuffer > dayEnd ? dayEnd : nowWithBuffer;
  }

  if (isValidDate(startDate) && candidate <= startDate) {
    const startWithSafety = new Date(startDate.getTime() + FIFTEEN_MINUTES);
    candidate = startWithSafety > dayEnd ? dayEnd : startWithSafety;
  }

  if (candidate <= now) {
    candidate = new Date(now.getTime() + FIFTEEN_MINUTES);
  }

  return candidate.toISOString();
};

export default function InputField() {
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    driverLicenseNumber: "",
  });

  const searchParams = new URLSearchParams(window.location.search);
  const isGuestParam = searchParams.get("guest") === "true";
  const carId = searchParams.get("id");
  const navigate = useNavigate();
  const { user, guestInfo, isAuthenticated, updateGuestInfo, token } = useAuth();
  const isGuestFlow = !isAuthenticated || isGuestParam;

  useEffect(() => {
    if (!isGuestFlow && user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || "",
        driverLicenseNumber: user.driverLicenseNumber || "",
      });
      return;
    }
    if (isGuestFlow && guestInfo) {
      setFormData((prev) => ({
        ...prev,
        ...guestInfo,
      }));
    }
  }, [isGuestFlow, user, guestInfo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.phoneNumber
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (isGuestFlow) {
      updateGuestInfo(formData);
    }
    setShowModal(true);
  };


  const handleConfirm = async () => {
    setShowModal(false);
    setIsLoading(true);

    try {
      const baseUrl = import.meta.env.VITE_BACKEND_URL;
      const apiUrl = `${baseUrl}/api/reservations/createreservation`;

      const storedReservation = JSON.parse(localStorage.getItem("reservation"));
      if (!storedReservation) {
        toast.error("Missing reservation details. Please go back and start again.");
        return;
      }

      const { pickupAddress, dropoffAddress, pickupAt, dropoffAt } =
        storedReservation;

      const startDateIso = toStartDateIso(pickupAt);
      const endDateIso = toEndDateIso(dropoffAt, startDateIso);

      if (!startDateIso || !endDateIso) {
        toast.error("Please select a valid pickup and drop-off date.");
        return;
      }

      const requestData = {
        carId: Number(carId),
        startDate: startDateIso,
        endDate: endDateIso,
        pickupLocation: pickupAddress,
        dropoffLocation: dropoffAddress,
        ...formData,
        promoCode: formData.promoCode || "",
        specialRequests: formData.specialRequests || "",
      };

      const headers = isGuestFlow
        ? { "Content-Type": "application/json" }
        : {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          };

      const response = await axios.post(apiUrl, requestData, { headers });
      const { reservation: reservationData, signupToken } = response.data;

      const persistedReservation = signupToken
        ? { ...reservationData, signupToken }
        : reservationData;

      localStorage.setItem("reservation", JSON.stringify(persistedReservation));
      if (signupToken) {
        localStorage.setItem("guestSignupToken", signupToken);
      }
      toast.success(
        response.data.message
      );

      if (isGuestFlow) {
        setShowModal(false);
        navigate(`/complete-guest-signup?id=${carId}&guest=true&token=${response.data.signupToken}`);
      } else {
        navigate(`/checkout?id=${carId}`);
      }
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
    <section className="pt-10 pb-40 md:pb-30 relative">
      <div className="bg-[#e2e2e2] px-8 py-4 mb-15 rounded-lg text-center max-w-[60%] md:max-w-[40%] mx-auto">
        <h2 className="font-semibold text-2xl sm:text-3xl lg:text-4xl pb-2">
          Great choice !!!
        </h2>
        <p className="text-sm sm:text-base">Kindly fill in your details</p>
      </div>

      <div className="flex justify-center items-center mb-10 md:mb-14 bg-[#e2dede] font-medium rounded-sm w-[160px] h-[38px] md:w-[182px] md:h-[43px] p-[10px] mx-auto md:mx-0 md:ml-[10%]">
        <p className="text-[17px] justify-center items-center">
          When and Where
        </p>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-md p-8 relative text-center border border-[#3a3a3a]">
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-800 text-xl"
            >
              ✕
            </button>

            <h2 className="text-2xl font-semibold text-[#3A3A3A] mb-4">
              Confirm Reservation
            </h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to proceed with a{" "}
              <span className="font-semibold text-[#C9A36A]">
                 Reservation
              </span>
              ?
            </p>


            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="border border-gray-400 text-gray-600 px-6 py-2 rounded-md hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={isLoading}
                className={`px-6 py-2 rounded-md text-white font-semibold transition ${
                  isLoading
                    ? "bg-[#C9A36A]/70 cursor-not-allowed"
                    : "bg-[#C9A36A] hover:bg-[#b99757]"
                }`}
              >
                {isLoading ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-4xl mx-auto mt-5 grid grid-cols-1 gap-6 px-4 sm:px-0 md:grid-cols-2 md:gap-8 md:mt-10"
      >
        {[
          { label: "First Name", name: "firstName", type: "text" },
          { label: "Last Name", name: "lastName", type: "text" },
          { label: "Email Address", name: "email", type: "email" },
          { label: "Phone Number", name: "phoneNumber", type: "tel" },
          {
            label: "Valid Driving License",
            name: "driverLicenseNumber",
            type: "text",
          },
          { label: "Promo Code (optional)", name: "promoCode", type: "text" },
        ].map((field) => (
          <div key={field.name} className="w-full">
            <label className="block text-sm font-semibold text-[#344f1f] mb-2">
              {field.label}
            </label>
            <input
              type={field.type}
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              placeholder={`Enter your ${field.label.toLowerCase()}`}
              className="text-[#555] bg-[#f2f2f2] w-full px-4 py-2 rounded-md outline-none 
              border border-transparent focus:border-[#C9A36A] focus:ring-2 focus:ring-[#C9A36A] 
              transition-all duration-200 placeholder:text-gray-400"
            />
          </div>
        ))}
        <div className="w-full h-[140px] md:col-span-2">
          <textarea
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            placeholder="Enter your special requests (optional)"
            className="text-[#555] bg-[#f2f2f2] w-full h-full px-4 py-2 rounded-md outline-none
				border border-transparent focus:border-[#C9A36A] focus:ring-2 focus:ring-[#C9A36A] 
				transition-all duration-200 placeholder:text-gray-400"
          />
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:justify-start md:col-span-2 md:gap-10 mt-6">
          <button
            type="submit"
            className="w-full md:w-[208px] h-[48px] md:h-[54px] 
            text-white font-semibold rounded-[10px] bg-[#C9A36A] transition-colors duration-300 hover:bg-[#b99757]"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => navigate("/cars")}
            className="w-full md:w-[208px] h-[48px] md:h-[54px] border 
            rounded-[10px] bg-gray-100 text-[#3a3a3a] font-semibold hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
