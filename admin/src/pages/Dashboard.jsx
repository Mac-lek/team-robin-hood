import CarChart from "../components/CarChart";
import RevenueChart from "../components/RevenueChart";
import { useEffect, useState } from "react";
import { useFleetMetrics } from "../hooks/useFleetMetrics";
import { fetchUpcomingReservations } from "../services/reservations";

export default function Dashboard() {
  const { metrics, cars, loading, error } = useFleetMetrics({ refreshInterval: 60000 });
  const [upcoming, setUpcoming] = useState([]);
  const [reservationsError, setReservationsError] = useState("");
  const [reservationsLoading, setReservationsLoading] = useState(true);

  const carTypeChartData = Object.entries(metrics.byType).map(([name, value]) => ({
    name: name.toUpperCase(),
    value,
  }));

  const defaultRevenueData = [
    { name: 'SUV', value: 8 },
    { name: 'HILUX', value: 4 },
    { name: 'SIENNA', value: 4 },
    { name: 'HIGHLANDER', value: 3 },
    { name: 'BUSES', value: 3 },
    { name: 'CAMRY', value: 2 },
  ];

  const revenueData = carTypeChartData.length ? carTypeChartData : defaultRevenueData;

  useEffect(() => {
    let active = true;
    const loadReservations = async () => {
      try {
        setReservationsLoading(true);
        const data = await fetchUpcomingReservations(30);
        if (active) {
          setUpcoming(data);
          setReservationsError("");
        }
      } catch (err) {
        if (active) {
          setReservationsError(err instanceof Error ? err.message : "Failed to load upcoming reservations");
        }
      } finally {
        if (active) {
          setReservationsLoading(false);
        }
      }
    };
    loadReservations();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="hidden items-center justify-between gap-6 lg:flex">
        <MetricPill
          color="bg-[#4F6DBA]/10"
          title="Total Cars"
          value={loading ? 'Loading…' : `${metrics.total} vehicles`}
        />
        <MetricPill
          color="bg-[#09E9AC]/15"
          title="Available"
          value={loading ? 'Loading…' : `${metrics.available} ready`}
        />
        <MetricPill
          color="bg-[#FF9500]/15"
          title="Reserved / Offline"
          value={loading ? 'Loading…' : `${metrics.reserved} reserved`}
        />
        <MetricPill
          color="bg-[#ED7D31]/15"
          title="In Maintenance"
          value={loading ? 'Loading…' : `${metrics.maintenance} in shop`}
        />
      </div>

      {error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-4 text-red-600">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="flex w-full flex-col gap-8">
          <div className="hidden lg:block">
            <CarChart data={carTypeChartData} />
          </div>
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-[#064F3B]">Revenue Snapshot</h4>
            <RevenueChart title="Reservations by Category" data={revenueData} />
          </div>
        </div>

        <div className="flex w-full max-h-screen flex-col">
          <h4 className="mb-4 text-lg font-semibold text-[#064F3B]">Upcoming Reservations</h4>
          <div className="flex-1 overflow-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-md">
            {reservationsLoading ? (
              <p className="text-sm text-[#064F3B]/70">Loading upcoming reservations…</p>
            ) : reservationsError ? (
              <p className="text-sm text-red-600">{reservationsError}</p>
            ) : upcoming.length === 0 ? (
              <p className="text-sm text-[#064F3B]/70">No upcoming reservations in the queue.</p>
            ) : (
              <div className="space-y-3">
                {upcoming.map((reservation) => (
                  <ReservationRow key={reservation.id} reservation={reservation} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricPill({ color, title, value }) {
  return (
    <div className={`w-full rounded-full ${color} px-9 py-3`}> 
      <h4 className="text-sm font-semibold text-[#064F3B] uppercase tracking-wide">{title}</h4>
      <p className="text-lg font-semibold text-[#064F3B]">{value}</p>
    </div>
  );
}

function ReservationRow({ reservation }) {
  const start = new Date(reservation.startDate);
  const end = reservation.endDate ? new Date(reservation.endDate) : null;
  const user = reservation.user || {};
  const car = reservation.car || {};
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-[#f9fbfa] p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-semibold text-[#064F3B]">
          {car.year} {car.make} {car.model}
        </p>
        <p className="text-xs text-[#064F3B]/70">
          {start.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
          {end ? ` → ${end.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}` : ''}
        </p>
        <p className="text-xs text-[#064F3B]/60">Pickup: {reservation.pickupLocation || 'N/A'}</p>
        <p className="text-xs text-[#064F3B]/60">Dropoff: {reservation.dropoffLocation || 'N/A'}</p>
      </div>
      <div className="flex flex-col gap-1 text-xs text-[#064F3B]/70 md:items-end">
        <span className="font-semibold text-[#064F3B]">
          {user.firstName} {user.lastName}
        </span>
        <span>{user.email}</span>
        <span>{user.phoneNumber}</span>
        <span className="mt-1 inline-flex w-max rounded-full bg-[#064F3B]/10 px-3 py-1 font-semibold text-[#064F3B]">
          {reservation.status.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
