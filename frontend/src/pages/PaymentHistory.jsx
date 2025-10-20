import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import Header from "../components/Header";
import { Footer } from "../components/Footer";
import { useAuth } from "../contexts/AuthContext";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

const formatCurrency = (value) => {
  const numeric = Number(value);
  if (Number.isNaN(numeric)) return value ?? "—";
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
  }).format(numeric);
};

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

const statusBadgeClass = (status = "") => {
  const value = status.toLowerCase();
  if (value === "succeeded") return "bg-emerald-100 text-emerald-700";
  if (value === "processing") return "bg-amber-100 text-amber-700";
  if (value === "failed" || value === "declined") return "bg-red-100 text-red-700";
  return "bg-slate-100 text-slate-700";
};

export default function PaymentHistory() {
  const navigate = useNavigate();
  const { isAuthenticated, token, logout } = useAuth();

  const [payments, setPayments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const authHeaders = useMemo(
    () => ({ Authorization: `Bearer ${token}` }),
    [token]
  );

  useEffect(() => {
    if (!isAuthenticated || !token) {
      navigate("/signin", { replace: true });
      return;
    }

    const fetchPayments = async () => {
      setIsLoading(true);
      setError("");
      try {
        const response = await axios.get(`${API_BASE_URL}/api/payment/history`, {
          headers: authHeaders,
        });
        const payload = response.data;
        const list = Array.isArray(payload?.payments)
          ? payload.payments
          : Array.isArray(payload)
          ? payload
          : [];
        setPayments(list);
        if (!list.length) {
          setError("You have no payment records yet.");
        }
      } catch (fetchError) {
        console.error("Failed to load payment history:", fetchError);
        if (fetchError.response?.status === 401) {
          toast.info("Please sign in again to continue.");
          logout();
          navigate("/signin", { replace: true });
          return;
        }
        const message =
          fetchError.response?.data?.message ||
          fetchError.response?.data?.error ||
          "Unable to load payment history. Please try again.";
        setError(message);
        setPayments([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPayments();
  }, [authHeaders, isAuthenticated, logout, navigate, token]);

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
              <h1 className="text-3xl font-semibold text-[#064F3B]">Payment History</h1>
              <p className="text-sm text-[#064F3B]/70 mt-2">
                Review the status of your recent payments and associated reservations.
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="bg-white border border-[#064F3B]/10 rounded-2xl p-10 shadow-sm text-center text-[#064F3B]">
              Loading your payments…
            </div>
          ) : error ? (
            <div className="bg-white border border-red-200 rounded-2xl p-10 shadow-sm text-center text-red-600">
              {error}
            </div>
          ) : (
            <div className="space-y-4">
              {payments.map((payment) => {
                const reservation = payment.reservation || {};
                const status = payment.status || "unknown";

                return (
                  <div
                    key={payment.id}
                    className="bg-white border border-[#064F3B]/10 rounded-2xl shadow-sm p-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold uppercase tracking-wide text-[#064F3B]/70">
                          Payment #{payment.id}
                        </span>
                        <span className="text-lg font-semibold text-[#064F3B]">
                          {formatCurrency(payment.amount)}
                        </span>
                        <span className="text-xs text-[#064F3B]/70">
                          Made on {formatDateTime(payment.createdAt)}
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-semibold uppercase ${statusBadgeClass(
                          status
                        )}`}
                      >
                        {status}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-3 text-sm text-[#064F3B]/80 md:grid-cols-2">
                      <div>
                        <p>
                          <strong>Reservation:</strong> #{reservation.id || "—"}
                        </p>
                        <p>
                          <strong>Period:</strong> {reservation.startDate || "—"} → {reservation.endDate || "—"}
                        </p>
                        <p>
                          <strong>Pickup:</strong> {reservation.pickupLocation || "—"}
                        </p>
                        <p>
                          <strong>Dropoff:</strong> {reservation.dropoffLocation || "—"}
                        </p>
                      </div>
                      <div>
                        <p>
                          <strong>Provider Ref:</strong> {payment.paymentId || payment.paymentIntentId || "—"}
                        </p>
                        <p>
                          <strong>Message:</strong> {payment.providerMessage || "—"}
                        </p>
                        <p>
                          <strong>Currency:</strong> {payment.currency || "NGN"}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
