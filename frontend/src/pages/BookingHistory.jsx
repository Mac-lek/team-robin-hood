import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaChevronDown, FaCar, FaCalendarAlt, FaMapMarkerAlt, FaClock, FaEdit } from "react-icons/fa";

import Header from "../components/Header";
import { Footer } from "../components/Footer";
import { useAuth } from "../contexts/AuthContext";
import EditReservationModal from "../modals/EditReservationModal";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;
const CAR_PLACEHOLDER = "/placeholder-car.jpg";

const formatDateTime = (value) => {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString(undefined, {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatCurrency = (amount) => {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return "—";
  }
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 2,
    }).format(Number(amount));
  } catch (error) {
    return `₦${Number(amount).toFixed(2)}`;
  }
};

const statusBadgeClass = (status = "") => {
  const value = status.toLowerCase();
  if (value === "confirmed") return "bg-emerald-100 text-emerald-700";
  if (value === "pending") return "bg-amber-100 text-amber-700";
  if (value === "soft") return "bg-slate-100 text-slate-700";
  if (value === "canceled") return "bg-red-100 text-red-700";
  return "bg-slate-100 text-slate-700";
};

const BookingHistory = () => {
  const navigate = useNavigate();
  const { isAuthenticated, token, logout } = useAuth();

  const [reservations, setReservations] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState("");

  const [expandedId, setExpandedId] = useState(null);
  const [detailsMap, setDetailsMap] = useState({});
  const [detailsLoading, setDetailsLoading] = useState({});
  const [detailsError, setDetailsError] = useState({});

  const [editTargetId, setEditTargetId] = useState(null);
  const [editReservation, setEditReservation] = useState(null);
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [isCancelling, setIsCancelling] = useState({});

  const authHeaders = useMemo(
    () => ({
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  useEffect(() => {
    if (!isAuthenticated || !token) {
      navigate("/signin", { replace: true });
      return;
    }

    const fetchHistory = async () => {
      setLoadingList(true);
      setListError("");
      try {
        const response = await axios.get(`${API_BASE_URL}/api/reservations/my-reservations`, {
          headers: authHeaders,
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
          setListError("You have no reservations yet.");
        }
		console.log(list)
      } catch (error) {
        console.error("Failed to load reservation history:", error);
        if (error.response?.status === 401) {
          toast.info("Please sign in again to continue.");
          logout();
          navigate("/signin", { replace: true });
          return;
        }
        const message =
          error.response?.data?.message ||
          error.response?.data?.error ||
          "Unable to load your booking history. Please try again.";
        setListError(message);
      } finally {
        setLoadingList(false);
      }
    };

    fetchHistory();
  }, [isAuthenticated, token, authHeaders, logout, navigate]);

  const fetchReservationDetails = useCallback(
    async (reservationId) => {
      setDetailsLoading((prev) => ({ ...prev, [reservationId]: true }));
      setDetailsError((prev) => ({ ...prev, [reservationId]: "" }));

      try {
        const { data } = await axios.get(`${API_BASE_URL}/api/reservations/${reservationId}`, {
          headers: authHeaders,
        });

        setDetailsMap((prev) => ({ ...prev, [reservationId]: data }));
        setReservations((prev) =>
          prev.map((item) => (item.id === reservationId ? { ...item, ...data } : item))
        );
		
      } catch (error) {
        console.error("Failed to load reservation details:", error);
        if (error.response?.status === 401) {
          toast.info("Please sign in again to continue.");
          logout();
          navigate("/signin", { replace: true });
          return;
        }
        const message =
          error.response?.data?.message ||
          error.response?.data?.error ||
          "Unable to load reservation details.";
        setDetailsError((prev) => ({ ...prev, [reservationId]: message }));
      } finally {
        setDetailsLoading((prev) => ({ ...prev, [reservationId]: false }));
      }
    },
    [authHeaders, logout, navigate]
  );

  const handleToggleReservation = (reservationId) => {
    if (expandedId === reservationId) {
      setExpandedId(null);
      return;
    }
    setExpandedId(reservationId);
    if (!detailsMap[reservationId]) {
      fetchReservationDetails(reservationId);
    }
  };

  const handleOpenEdit = (reservationId) => {
    const detailRecord = detailsMap[reservationId] || reservations.find((item) => item.id === reservationId);
    if (!detailRecord) {
      toast.error("Unable to load reservation details for editing.");
      return;
    }
    setEditReservation(detailRecord);
    setEditTargetId(reservationId);
  };

  const handleCloseEdit = () => {
    setEditReservation(null);
    setEditTargetId(null);
    setIsSavingEdit(false);
  };

  const handleSubmitEdit = async (changes) => {
    if (!editTargetId) return;
    setIsSavingEdit(true);
    try {
      const { data } = await axios.patch(
        `${API_BASE_URL}/api/reservations/${editTargetId}`,
        changes,
        { headers: authHeaders }
      );

      const updatedReservation = data?.reservation || {
        ...editReservation,
        ...changes,
      };
	
      setReservations((prev) =>
        prev.map((item) => (item.id === editTargetId ? { ...item, ...updatedReservation } : item))
      );
      setDetailsMap((prev) => ({ ...prev, [editTargetId]: updatedReservation }));
      toast.success(data?.message || "Reservation updated successfully.");
      handleCloseEdit();
    } catch (error) {
      console.error("Failed to update reservation:", error);
      if (error.response?.status === 401) {
        toast.info("Please sign in again to continue.");
        logout();
        navigate("/signin", { replace: true });
        return;
      }
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Unable to update reservation. Please try again.";
      toast.error(message);
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleCancelReservation = useCallback(
    async (reservationId) => {
      if (!reservationId) return;

      const confirmed = window.confirm(
        "Are you sure you want to cancel this reservation? This action cannot be undone."
      );
      if (!confirmed) return;

      setIsCancelling((prev) => ({ ...prev, [reservationId]: true }));
      try {
        await axios.post(
          `${API_BASE_URL}/api/reservations/${reservationId}/cancel`,
          {},
          { headers: authHeaders }
        );

        toast.success(`Reservation #${reservationId} cancelled successfully.`);

        setReservations((prev) =>
          prev.map((entry) =>
            entry.id === reservationId
              ? { ...entry, status: "canceled", paymentStatus: entry.paymentStatus || "unpaid" }
              : entry
          )
        );

        setDetailsMap((prev) =>
          prev[reservationId]
            ? {
                ...prev,
                [reservationId]: {
                  ...prev[reservationId],
                  status: "canceled",
                  paymentStatus: prev[reservationId].paymentStatus || "unpaid",
                },
              }
            : prev
        );
      } catch (error) {
        console.error("Failed to cancel reservation:", error);
        if (error.response?.status === 401) {
          toast.info("Please sign in again to continue.");
          logout();
          navigate("/signin", { replace: true });
          return;
        }
        const message =
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Unable to cancel reservation. Please try again.";
        toast.error(message);
      } finally {
        setIsCancelling((prev) => ({ ...prev, [reservationId]: false }));
      }
    },
    [authHeaders, navigate, logout]
  );

  return (
    <>
      <Header />
      <main className="mt-38 pb-24 bg-neutral-50 min-h-screen">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-0">
          <div className="mb-10 flex flex-col gap-4 ">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 w-fit text-sm font-semibold text-[#064F3B] hover:text-[#043126]"
            >
              <span className="text-lg">&larr;</span>
              <span>Back</span>
            </button>
            <div>
              <h1 className="text-3xl font-semibold text-[#064F3B]">Booking History</h1>
              <p className="text-sm text-[#064F3B]/70 mt-2">
                Review, manage, and edit your past and upcoming reservations with Car Connect.
              </p>
            </div>
          </div>

          {loadingList ? (
            <div className="bg-white border border-[#064F3B]/10 rounded-2xl p-10 shadow-sm text-center text-[#064F3B]">
              Loading your reservations…
            </div>
          ) : listError ? (
            <div className="bg-white border border-red-200 rounded-2xl p-10 shadow-sm text-center text-red-600">
              {listError}
            </div>
          ) : !reservations.length ? (
            <div className="bg-white border border-[#064F3B]/10 rounded-2xl p-10 shadow-sm text-center text-[#064F3B]">
              You have no reservations yet. Once you make a booking, it’ll appear here.
            </div>
          ) : (
            <div className="space-y-4">
              {reservations.map((reservation) => {
                const reservationId = reservation.id;
                const isExpanded = expandedId === reservationId;
                const details = detailsMap[reservationId];
                const isLoadingDetails = detailsLoading[reservationId];
                const detailError = detailsError[reservationId];

                const car = reservation.car || details?.car;
                const status = reservation.status || details?.status;
                const paymentStatus = reservation.paymentStatus || details?.paymentStatus;
                const carImage = Array.isArray(car?.photos) && car.photos.length
                  ? car.photos[0]
                  : car?.image || CAR_PLACEHOLDER;
                const carLabel = car
                  ? `${car.make || ""} ${car.model || ""} ${car.year || ""}`.trim() || "Vehicle"
                  : "Vehicle";
                const normalizedStatus = (status || "").toLowerCase();
                const normalizedPayment = (paymentStatus || "").toLowerCase();
                const canCancelReservationFlag =
                  normalizedStatus !== "canceled" && normalizedPayment !== "paid";
                const canEditReservationFlag = normalizedStatus !== "canceled";
                const isCancelLoading = Boolean(isCancelling[reservationId]);

                return (
                  <div
                    key={reservationId}
                    className="bg-white border border-[#064F3B]/10 rounded-2xl shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleReservation(reservationId)}
                      className="w-full flex flex-col gap-3 px-5 py-4 text-left sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full">
                        <div className="w-full sm:w-28 h-40 sm:h-20 rounded-xl overflow-hidden bg-[#F4F6F4] border border-[#064F3B]/10">
                          <img
                            src={carImage}
                            alt={carLabel}
                            className="h-full w-full object-cover"
                            onError={(event) => {
                              event.currentTarget.onerror = null;
                              event.currentTarget.src = CAR_PLACEHOLDER;
                            }}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-sm font-semibold uppercase tracking-wide text-[#064F3B]/70">
                            Reservation #{reservationId}
                          </span>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                            <span className="inline-flex items-center gap-2 text-[#064F3B] font-medium text-lg">
                              <FaCar className="text-[#C9A36A]" />
                            {carLabel}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusBadgeClass(
                              status
                            )}`}
                          >
                            {status ? status.toUpperCase() : "UNKNOWN"}
                          </span>
                          {paymentStatus ? (
                            <span className="inline-flex items-center rounded-full bg-[#C9A36A]/10 text-[#C9A36A]/80 px-3 py-1 text-xs font-semibold">
                              Payment: {paymentStatus.toUpperCase()}
                            </span>
                          ) : null}
                        </div>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-[#064F3B]/70">
                            <span className="inline-flex items-center gap-2">
                              <FaCalendarAlt />
                              {formatDateTime(reservation.startDate)}
                            </span>
                            <span className="inline-flex items-center gap-2">
                              <FaClock />
                              {reservation.totalDays
                                ? `${reservation.totalDays} day${reservation.totalDays === 1 ? "" : "s"}`
                                : "Duration unknown"}
                            </span>
                            <span className="inline-flex items-center gap-2">
                              <FaMapMarkerAlt />
                              {reservation.pickupLocation || "Pickup TBD"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <FaChevronDown
                        className={`self-end text-[#064F3B] transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        } sm:self-center`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="border-t border-[#064F3B]/10 px-5 py-4 text-sm text-[#064F3B]/80">
                        {isLoadingDetails ? (
                          <p>Loading reservation details…</p>
                        ) : detailError ? (
                          <p className="text-red-600">{detailError}</p>
                        ) : details ? (
                          <div className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                              <div className="bg-[#F8FAF8] rounded-xl p-4 border border-[#064F3B]/10">
                                <h3 className="text-sm font-semibold text-[#064F3B]/80 uppercase tracking-wide mb-2">
                                  Trip details
                                </h3>
                                <p>
                                  <strong>Pickup:</strong> {details.pickupLocation || "Not specified"}
                                </p>
                                <p>
                                  <strong>Dropoff:</strong> {details.dropoffLocation || "Not specified"}
                                </p>
                                <p>
                                  <strong>Start:</strong> {formatDateTime(details.startDate)}
                                </p>
                                <p>
                                  <strong>End:</strong> {formatDateTime(details.endDate)}
                                </p>
                                <p>
                                  <strong>Duration:</strong>{" "}
                                  {details.totalDays
                                    ? `${details.totalDays} day${details.totalDays === 1 ? "" : "s"}`
                                    : "—"}
                                </p>
                              </div>

                              <div className="bg-[#F8FAF8] rounded-xl p-4 border border-[#064F3B]/10">
                                <h3 className="text-sm font-semibold text-[#064F3B]/80 uppercase tracking-wide mb-2">
                                  Billing
                                </h3>
                                <p>
                                  <strong>Total Cost:</strong> {formatCurrency(details.totalCost)}
                                </p>
                                <p>
                                  <strong>Payment Status:</strong>{" "}
                                  {details.paymentStatus ? details.paymentStatus.toUpperCase() : "—"}
                                </p>
                                <p>
                                  <strong>Special Requests:</strong>{" "}
                                  {details.specialRequests?.trim() || "None"}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                              {canEditReservationFlag ? (
                                <button
                                  type="button"
                                  onClick={() => handleOpenEdit(reservationId)}
                                  className="inline-flex items-center gap-2 rounded-lg bg-[#C9A36A] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#b99757]"
                                >
                                  <FaEdit />
                                  Edit reservation
                                </button>
                              ) : null}
                              {canCancelReservationFlag ? (
                                <button
                                  type="button"
                                  onClick={() => handleCancelReservation(reservationId)}
                                  disabled={isCancelLoading}
                                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition text-white ${
                                    isCancelLoading
                                      ? "bg-red-400 cursor-not-allowed"
                                      : "bg-red-500 hover:bg-red-600"
                                  }`}
                                >
                                  {isCancelLoading ? "Cancelling…" : "Cancel reservation"}
                                </button>
                              ) : null}
                            </div>
                          </div>
                        ) : (
                          <p>No additional details available.</p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />

      <EditReservationModal
        isOpen={Boolean(editTargetId)}
        reservation={editReservation}
        onClose={handleCloseEdit}
        onSubmit={handleSubmitEdit}
        isSubmitting={isSavingEdit}
      />
    </>
  );
};

export default BookingHistory;
