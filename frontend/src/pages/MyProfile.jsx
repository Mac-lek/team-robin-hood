import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaLessThan, FaRegUser, FaCamera, FaChevronRight, FaSignOutAlt } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
import { SignupFooter } from "../SignUp/SignupFooter";
import { useAuth } from "../contexts/AuthContext";
import EditProfileModal from "../modals/EditProfileModal";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;
const ADMIN_URL = import.meta.env.VITE_ADMIN_URL;

const MyProfile = () => {
  const navigate = useNavigate();
  const { user, token, isAuthenticated, logout } = useAuth();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [reservations, setReservations] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [historyError, setHistoryError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/signin", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const fullName = user
    ? `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Guest User"
    : "Guest User";
  const email = user?.email || "Email not provided";

  const fetchReservations = async () => {
    if (!token) {
      setHistoryError("Please sign in to view your booking history.");
      setReservations([]);
      return;
    }

    setIsLoadingHistory(true);
    setHistoryError("");

    try {
      const response = await axios.get(`${API_BASE_URL}/api/reservations/my-reservations`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const payload = response.data;
      const list = Array.isArray(payload?.reservations)
        ? payload.reservations
        : Array.isArray(payload?.data)
        ? payload.data
        : Array.isArray(payload)
        ? payload
        : [];

      setReservations(list);
      if (!list.length) {
        setHistoryError("You have no reservations yet.");
      }
    } catch (error) {
      console.error("Failed to load reservations:", error);
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Unable to load booking history.";
      if (error.response?.status === 401) {
        toast.info("Please sign in again to continue.");
        logout();
        navigate("/signin", { replace: true });
      } else {
        setHistoryError(message);
        setReservations([]);
      }
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const handleBookingHistory = () => {
    const next = !showHistory;
    setShowHistory(next);
    if (next && !reservations.length && !historyError) {
      fetchReservations();
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Signed out successfully.");
  };

  const profileActions = [
    {
      name: "Booking History",
      onClick: handleBookingHistory,
    },
    { name: "Downloads" },
    { name: "Languages" },
    { name: "Clear History" },
    {
      name: "Log Out",
      onClick: handleLogout,
    },
  ];

  return (
    <section className="min-h-screen pb-20">
      <div className="h-20 lg:h-28 flex items-center mx-auto max-w-[90%]">
        <img src="/logo1.png" alt="logo" className="h-8 w-auto md:10" />
      </div>

      <div className="flex md:hidden justify-between items-center mx-auto max-w-[90%] text-[#3a3a3a] text-2xl font-semibold">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center"
        >
          <FaLessThan />
        </button>
        <h2>My Profile</h2>
      </div>

      <div className="hidden md:flex md:justify-start items-center mx-auto max-w-[90%] text-[#3a3a3a] text-2xl font-semibold">
        <button type="button" onClick={() => navigate(-1)} className="flex items-center">
          <FaLessThan />
        </button>
        <h2 className="mx-auto">My Profile</h2>
      </div>

      <div className="flex gap-5 md:gap-10 justify-center md:justify-start w-[70%] md:w-[65%] mx-auto mt-16 mb-20">
        <div className="relative bg-[#EAEAEA] p-[15px] md:p-3 h-fit rounded-xl">
          <FaRegUser className="text-7xl md:text-9xl text-[#064F3B]" />
          <FaCamera className="absolute bottom-1 right-1 text-[#3a3a3a]" />
        </div>
        <div className="flex flex-col gap-1 justify-center text-[#064F3B]">
          <p className="ubuntu text-[18px] md:text-[30px] leading-none font-semibold">{fullName}</p>
          <p className="ubuntu text-[#064F3B] text-[15px]">{email}</p>
          
          <button
            type="button"
            onClick={() => setIsEditOpen(true)}
            className="bg-[#C9A36A] text-white py-1 px-2 rounded-md font-semibold transition-colors duration-300 hover:bg-[#b99757] w-fit"
          >
            Edit Profile
          </button>
          {user?.accountType === "admin" && ADMIN_URL && (
            <a
              href={ADMIN_URL}
              className="mt-2 inline-flex items-center gap-2 rounded-md border border-[#064F3B]/20 px-3 py-1 text-sm font-semibold text-[#064F3B] transition hover:border-[#064F3B] hover:bg-[#064F3B]/5"
            >
              Admin Page
            </a>
          )}
        </div>
      </div>

      {profileActions.map((item, id) => (
        <div
          key={id}
          className="flex flex-col gap-[20px] mt-6 text-[20px] text-[#3a3a3a] w-[80%] mx-auto md:w-[75%] md:mx-auto"
        >
          <button
            type="button"
            onClick={item.onClick}
            className="flex items-center justify-between text-left"
          >
            <span>{item.name}</span>
            <FaChevronRight
              className={`transition-transform ${
                item.name === "Booking History" && showHistory ? "rotate-90" : ""
              }`}
            />
          </button>

          {item.name === "Booking History" && showHistory && (
            <div className="rounded-lg border border-[#064F3B]/20 bg-white p-4 text-sm shadow-sm">
              {isLoadingHistory ? (
                <p className="text-[#064F3B]">Loading your bookings…</p>
              ) : historyError ? (
                <p className="text-red-600">{historyError}</p>
              ) : !reservations.length ? (
                <p className="text-[#064F3B]">You have no reservations yet.</p>
              ) : (
                reservations.map((reservation) => (
                  <div
                    key={reservation.id || reservation.bookingId}
                    className="mb-4 last:mb-0 rounded-md border border-[#064F3B]/15 bg-[#F8FAF8] p-3"
                  >
                    <p className="font-semibold text-[#064F3B]">
                      {reservation.car?.make} {reservation.car?.model} {reservation.car?.year}
                    </p>
                    <p className="text-[#064F3B]/70">
                      Pickup: {reservation.pickupLocation || "N/A"} • {reservation.startDate}
                    </p>
                    <p className="text-[#064F3B]/70">
                      Dropoff: {reservation.dropoffLocation || "N/A"} • {reservation.endDate}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      ))}

      <SignupFooter />

      <EditProfileModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        initialValues={user}
      />
    </section>
  );
};

export default MyProfile;
