import { useEffect, useMemo, useState } from "react";
import BookingsChart from "../components/BookingsChart";
import RevenueSummaryChart from "../components/RevenueSummaryChart";
import IncomePerStateBar from "../components/IncomePerStateChart";
import {
  fetchBookingsReport,
  fetchRevenueReport,
  fetchSummaryReport,
} from "../services/reportService";
import { useAdminReservations } from "../hooks/useAdminReservations";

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

const capFirst = (value = "") =>
  value.length ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : "Unknown";

export default function Report() {
  const {
    reservations,
    isLoading: isLoadingReservations,
    error: reservationsError,
  } = useAdminReservations();

  const [summary, setSummary] = useState(null);
  const [summaryError, setSummaryError] = useState("");
  const [isLoadingSummary, setIsLoadingSummary] = useState(true);

  const [revenueData, setRevenueData] = useState([]);
  const [bookingsReport, setBookingsReport] = useState([]);
  const [reportError, setReportError] = useState("");
  const [isLoadingReports, setIsLoadingReports] = useState(true);

  useEffect(() => {
    const loadSummary = async () => {
      setIsLoadingSummary(true);
      setSummaryError("");
      try {
        const { data } = await fetchSummaryReport();
        setSummary(data || null);
      } catch (error) {
        const message =
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Unable to load summary report.";
        setSummaryError(message);
        setSummary(null);
      } finally {
        setIsLoadingSummary(false);
      }
    };

    const loadDetailedReports = async () => {
      setIsLoadingReports(true);
      setReportError("");
      try {
        const [revenueRes, bookingsRes] = await Promise.all([
          fetchRevenueReport(),
          fetchBookingsReport(),
        ]);

        setRevenueData(Array.isArray(revenueRes?.data) ? revenueRes.data : []);
        setBookingsReport(Array.isArray(bookingsRes?.data) ? bookingsRes.data : []);
      } catch (error) {
        const message =
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Unable to load reports.";
        setReportError(message);
        setRevenueData([]);
        setBookingsReport([]);
      } finally {
        setIsLoadingReports(false);
      }
    };

    loadSummary();
    loadDetailedReports();
  }, []);

  const summaryCards = useMemo(() => {
    if (!summary) {
      return [
        { title: "Total Cars", value: "—", className: "bg-[#FF0000]/20" },
        { title: "Total Reservations", value: "—", className: "bg-[#FF9500]/20" },
        { title: "Total Revenue", value: "—", className: "bg-[#09E9AC]/20" },
      ];
    }

    return [
      {
        title: "Total Cars",
        value: `${summary.totalCars ?? 0}`,
        className: "bg-[#FF0000]/20",
      },
      {
        title: "Total Reservations",
        value: `${summary.totalReservations ?? 0}`,
        className: "bg-[#FF9500]/20",
      },
      {
        title: "Total Revenue",
        value: formatCurrency(summary.totalRevenue ?? 0),
        className: "bg-[#09E9AC]/20",
      },
    ];
  }, [summary]);

  const bookingDistribution = useMemo(() => {
    if (bookingsReport.length) {
      const total = bookingsReport.reduce((sum, entry) => {
        const value = Number(entry.totalBookings ?? entry.totalbookings ?? entry.count ?? 0);
        return sum + (Number.isNaN(value) ? 0 : value);
      }, 0);

      if (total > 0) {
        return bookingsReport.map((entry) => {
          const rawMonth = entry.month || entry.Month || entry.date;
          const date = rawMonth ? new Date(rawMonth) : null;
          const label = date && !Number.isNaN(date.getTime())
            ? date.toLocaleDateString(undefined, { month: "short" })
            : rawMonth || "Unknown";
          const value = Number(entry.totalBookings ?? entry.totalbookings ?? entry.count ?? 0);

          return {
            name: label,
            value: Math.round(((Number.isNaN(value) ? 0 : value) / total) * 100),
          };
        });
      }
    }

    if (!reservations?.length) return [];

    const counts = reservations.reduce((acc, reservation) => {
      const car = reservation.car || reservation.Car || {};
      const tag = car.tag || "other";
      acc[tag] = (acc[tag] || 0) + 1;
      return acc;
    }, {});

    const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
    if (!total) return [];

    return Object.entries(counts).map(([name, count]) => ({
      name: capFirst(name),
      value: Math.round((count / total) * 100),
    }));
  }, [bookingsReport, reservations]);

  const revenueSeries = useMemo(() => {
    if (!revenueData.length) return [];

    return revenueData.map((entry) => {
      const rawMonth = entry.month || entry.Month || entry.date;
      const date = rawMonth ? new Date(rawMonth) : null;
      const label = date && !Number.isNaN(date.getTime())
        ? date.toLocaleDateString(undefined, { month: "short", year: "numeric" })
        : rawMonth || "Unknown";

      const totalRevenue = Number(entry.totalRevenue ?? entry.totalrevenue ?? entry.value ?? 0);

      return {
        month: label,
        category: "Revenue",
        value: totalRevenue,
      };
    });
  }, [revenueData]);

  const incomePerState = useMemo(() => {
    if (!reservations?.length) return [];

    const totals = reservations.reduce((acc, reservation) => {
      const car = reservation.car || reservation.Car || {};
      const location = car.location || reservation.pickupLocation || "Unknown";
      const amount = Number(reservation.totalCost ?? 0);
      if (!Number.isNaN(amount)) {
        acc[location] = (acc[location] || 0) + amount;
      }
      return acc;
    }, {});

    return Object.entries(totals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [reservations]);

  return (
    <div className="flex flex-col gap-5">
      <div className="hidden lg:flex items-center justify-between gap-10">
        {summaryCards.map((card) => (
          <div
            key={card.title}
            className={`w-full rounded-full px-9 py-3 shadow-sm border border-[#064F3B]/10 text-[#064F3B] ${card.className}`}
          >
            <h4 className="font-bold">{card.title}</h4>
            <p className="text-xl font-bold">
              {isLoadingSummary ? "Loading…" : card.value}
            </p>
          </div>
        ))}
      </div>

      {summaryError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {summaryError}
        </div>
      ) : null}

      {reportError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {reportError}
        </div>
      ) : null}

      <div className="flex flex-col-reverse lg:flex-row w-full gap-5">
        <div className="flex w-full flex-col gap-5">
          <div className="flex w-full gap-5 flex-col lg:flex-row">
            <div className="w-full">
              {isLoadingReports || isLoadingReservations ? (
                <div className="rounded-xl border border-[#064F3B]/10 bg-white px-4 py-6 text-center text-[#064F3B]">
                  Loading booking distribution…
                </div>
              ) : (
                <BookingsChart
                  data={
                    bookingDistribution.length ? bookingDistribution : undefined
                  }
                />
              )}
            </div>
            <div className="hidden lg:flex flex-col gap-3 w-full shadow-lg border border-slate-200 px-5 py-5 rounded-xl text-[#064F3B]">
              <h4 className="font-bold">Quick Metrics</h4>
              <div className="flex flex-col gap-3 text-sm">
                <span>
                  Upcoming reservations: {isLoadingReservations ? "…" : reservations.length}
                </span>
                <span>
                  Revenue records: {isLoadingReports ? "…" : revenueSeries.length}
                </span>
                <span>
                  Coverage states: {incomePerState.length || "0"}
                </span>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex">
            {isLoadingReports ? (
              <div className="w-full rounded-xl border border-[#064F3B]/10 bg-white px-4 py-6 text-center text-[#064F3B]">
                Loading revenue summary…
              </div>
            ) : (
              <RevenueSummaryChart
                data={revenueSeries.length ? revenueSeries : undefined}
              />
            )}
          </div>
        </div>

        <div className="flex flex-col-reverse lg:flex-col lg:w-[40%] gap-5">
          <div className="flex flex-col gap-5 shadow-lg border border-slate-200 px-5 py-5 rounded-xl font-bold text-[#064F3B]">
            <h4 className="font-bold">Top Car Segments</h4>
            <div className="flex flex-col gap-4 text-sm font-semibold">
              {(bookingDistribution.length ? bookingDistribution : [{ name: 'No data', value: 0 }]).map((item) => (
                <div key={item.name} className="flex justify-between items-center">
                  <span>{item.name}</span>
                  <span className="text-[#C9A36A]">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {isLoadingReservations ? (
              <div className="rounded-xl border border-[#064F3B]/10 bg-white px-4 py-6 text-center text-[#064F3B]">
                Loading income by state…
              </div>
            ) : (
              <IncomePerStateBar
                data={incomePerState.length ? incomePerState : undefined}
              />
            )}
          </div>
        </div>
      </div>

      {reservationsError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {reservationsError}
        </div>
      ) : null}
    </div>
  );
}
