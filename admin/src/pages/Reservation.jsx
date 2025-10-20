import { useMemo, useState } from "react";
import {
  cancelReservation,
  reassignReservation,
} from "../services/reservationService";
import { useAdminReservations } from "../hooks/useAdminReservations";

const currencyFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 2,
});

const formatCurrency = (value) => {
  const numeric = Number(value);
  if (Number.isNaN(numeric)) {
    return value ?? "—";
  }
  return currencyFormatter.format(numeric);
};

const formatDate = (value) => {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const Reservation = () => {
  const { reservations, isLoading, error, refresh } = useAdminReservations();
  const [actionMessage, setActionMessage] = useState("");

  const handleCancel = async (reservation) => {
    if (!reservation?.id) return;
    const confirmation = window.confirm(
      `Cancel reservation #${reservation.id}? This cannot be undone.`
    );
    if (!confirmation) return;

    try {
      await cancelReservation(reservation.id);
      setActionMessage(`Reservation #${reservation.id} cancelled.`);
      await refresh();
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Failed to cancel reservation.";
      setActionMessage(message);
    }
  };

  const handleReassign = async (reservation) => {
    if (!reservation?.id) return;
    const rawUserId = window.prompt(
      "Enter the user ID you want to assign this reservation to:",
      ""
    );
    if (!rawUserId) return;

    const newUserId = Number(rawUserId);
    if (!Number.isFinite(newUserId)) {
      setActionMessage("Assignment cancelled. Please provide a valid numeric user ID.");
      return;
    }

    try {
      await reassignReservation(reservation.id, { newUserId });
      setActionMessage(`Reservation #${reservation.id} reassigned to user ${newUserId}.`);
      await refresh();
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Failed to reassign reservation.";
      setActionMessage(message);
    }
  };

  const rows = useMemo(() => reservations ?? [], [reservations]);

  return (
    <div className="w-full overflow-x-auto space-y-4">
      {actionMessage ? (
        <div className="rounded-lg border border-[#064F3B]/20 bg-[#064F3B]/5 px-4 py-2 text-sm text-[#064F3B]">
          {actionMessage}
        </div>
      ) : null}

      {isLoading ? (
        <div className="rounded-lg border border-[#064F3B]/20 bg-white px-4 py-6 text-center text-[#064F3B]">
          Loading reservations…
        </div>
      ) : error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-6 text-center text-red-600">
          {error}
        </div>
      ) : !rows.length ? (
        <div className="rounded-lg border border-[#064F3B]/20 bg-white px-4 py-6 text-center text-[#064F3B]">
          No reservations found.
        </div>
      ) : (
        <table className="w-full table-auto">
          <thead className="text-[#C9A36A] bg-[#064F3B] roboto leading-[100%] text-[16px] md:text-[18px] font-bold">
            <tr>
              <th className="px-4 py-3 text-left">Reservation</th>
              <th className="px-4 py-3 text-left">Customer</th>
              <th className="px-4 py-3 text-left">Schedule</th>
              <th className="px-4 py-3 text-left">Payment</th>
              <th className="px-4 py-3 text-left">Total</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => {
              const car = item.car || item.Car || {};
              const user = item.user || item.User || {};
              const period = `${formatDate(item.startDate)} → ${formatDate(item.endDate)}`;

              return (
                <tr
                  key={item.id}
                  className="ubuntu text-[14px] md:text-[15px] text-[#064F3B] border-b border-[#064F3B]/10"
                >
                  <td className="px-4 py-3 align-top">
                    <div className="flex flex-col gap-1">
                      <span className="font-semibold">#{item.id}</span>
                      <span>{car.make} {car.model} {car.year}</span>
                      <span className="text-xs text-[#064F3B]/70">{car.location || '—'}</span>
                      <span className="text-xs text-[#C9A36A] font-semibold uppercase">{item.status}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="flex flex-col gap-1">
                      <span className="font-semibold">{user.firstName} {user.lastName}</span>
                      <span className="text-xs text-[#064F3B]/70">{user.email || '—'}</span>
                      <span className="text-xs text-[#064F3B]/70">{user.phoneNumber || '—'}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="flex flex-col gap-1">
                      <span>{period}</span>
                      <span className="text-xs text-[#064F3B]/70">
                        Pickup: {item.pickupLocation || '—'}
                      </span>
                      <span className="text-xs text-[#064F3B]/70">
                        Dropoff: {item.dropoffLocation || '—'}
                      </span>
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
                  <td className="px-4 py-3 align-top">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleCancel(item)}
                        className="rounded-full bg-[#ED7D31] px-3 py-1 text-xs font-semibold text-white hover:bg-[#d66b27]"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReassign(item)}
                        className="rounded-full bg-[#70AD47] px-3 py-1 text-xs font-semibold text-white hover:bg-[#5e913b]"
                      >
                        Reassign
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Reservation;
