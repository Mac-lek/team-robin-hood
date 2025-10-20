import { useEffect, useMemo, useState } from "react";
import { useAdminReservations } from "../hooks/useAdminReservations";
import { fetchAdminPaymentAnalytics } from "../services/paymentService";

const currencyFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 2,
});

const formatCurrency = (value) => {
  const numeric = Number(value);
  if (Number.isNaN(numeric)) return value ?? "—";
  return currencyFormatter.format(numeric);
};

const Payment = () => {
  const {
    reservations,
    isLoading: isLoadingReservations,
    error: reservationsError,
    refresh,
  } = useAdminReservations();

  const [analytics, setAnalytics] = useState(null);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);
  const [analyticsError, setAnalyticsError] = useState("");

  useEffect(() => {
    const loadAnalytics = async () => {
      setIsLoadingAnalytics(true);
      setAnalyticsError("");
      try {
        const { data } = await fetchAdminPaymentAnalytics();
        setAnalytics(data || null);
      } catch (error) {
        const message =
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Unable to load payment analytics.";
        setAnalyticsError(message);
        setAnalytics(null);
      } finally {
        setIsLoadingAnalytics(false);
      }
    };

    loadAnalytics();
  }, []);

  const rows = useMemo(() => reservations ?? [], [reservations]);

  const summaryCards = useMemo(() => {
    if (!analytics) {
      return [
        { title: "Total Income", value: "—", className: "bg-[#09E9AC]/20" },
        { title: "Successful Payments", value: "—", className: "bg-[#064F3B]/10" },
        { title: "Failed Payments", value: "—", className: "bg-[#ED7D31]/20" },
      ];
    }

    return [
      {
        title: "Total Income",
        value: formatCurrency(analytics.totalIncome ?? 0),
        className: "bg-[#09E9AC]/20",
      },
      {
        title: "Successful Payments",
        value: `${analytics.totalDeposits ?? 0}`,
        className: "bg-[#064F3B]/10",
      },
      {
        title: "Failed Payments",
        value: `${analytics.failedPayments ?? 0}`,
        className: "bg-[#ED7D31]/20",
      },
    ];
  }, [analytics]);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {summaryCards.map((card) => (
          <div
            key={card.title}
            className={`rounded-2xl px-5 py-4 text-[#064F3B] shadow-sm border border-[#064F3B]/10 ${card.className}`}
          >
            <p className="text-sm font-semibold uppercase">{card.title}</p>
            <p className="mt-2 text-2xl font-bold">
              {isLoadingAnalytics ? "Loading…" : card.value}
            </p>
          </div>
        ))}
      </div>

      {analyticsError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {analyticsError}
        </div>
      ) : null}

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[#064F3B]">Recent Payments</h2>
        <button
          type="button"
          onClick={refresh}
          className="rounded-full border border-[#064F3B]/20 px-4 py-2 text-sm font-semibold text-[#064F3B] hover:bg-[#064F3B]/10"
        >
          Refresh
        </button>
      </div>

      {isLoadingReservations ? (
        <div className="rounded-lg border border-[#064F3B]/20 bg-white px-4 py-6 text-center text-[#064F3B]">
          Loading reservation payments…
        </div>
      ) : reservationsError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-6 text-center text-red-600">
          {reservationsError}
        </div>
      ) : !rows.length ? (
        <div className="rounded-lg border border-[#064F3B]/20 bg-white px-4 py-6 text-center text-[#064F3B]">
          No payment records found.
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full table-auto">
            <thead className="text-[#C9A36A] bg-[#064F3B] roboto leading-[100%] text-[15px] md:text-[16px] font-bold">
              <tr>
                <th className="px-4 py-3 text-left">Reservation</th>
                <th className="px-4 py-3 text-left">Customer</th>
                <th className="px-4 py-3 text-left">Payment</th>
                <th className="px-4 py-3 text-left">Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((item) => {
                const car = item.car || item.Car || {};
                const user = item.user || item.User || {};
                return (
                  <tr
                    key={item.id}
                    className="ubuntu text-[13px] md:text-[14px] text-[#064F3B] border-b border-[#064F3B]/10"
                  >
                    <td className="px-4 py-3 align-top">
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold">#{item.id}</span>
                        <span>{car.make} {car.model} {car.year}</span>
                        <span className="text-xs text-[#064F3B]/70">{item.startDate} → {item.endDate}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold">{user.firstName} {user.lastName}</span>
                        <span className="text-xs text-[#064F3B]/70">{user.email || '—'}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                          item.paymentStatus === 'paid'
                            ? 'bg-emerald-100 text-emerald-700'
                            : item.paymentStatus === 'failed'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {item.paymentStatus || 'unpaid'}
                      </span>
                    </td>
                    <td className="px-4 py-3 align-top font-semibold">
                      {formatCurrency(item.totalCost)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Payment;
