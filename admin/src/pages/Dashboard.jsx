import { motion } from "framer-motion";
import CarChart from "../components/CarChart";
import RevenueChart from "../components/RevenueChart";
import { useCars } from "../contexts/CarContext";
import { useAdminReservations } from "../hooks/useAdminReservations";

const formatCount = (value, isLoading) => {
  if (isLoading) return "Loading…";
  return `${value.toLocaleString()} car${value === 1 ? "" : "s"}`;
};

export default function Dashboard() {
  const { cars, isLoading } = useCars();
  const {
    reservations,
    isLoading: isLoadingReservations,
  } = useAdminReservations();

  const totalCars = cars.length;
  const totalAvailable = cars.filter((car) => car.status === "available").length;
  const totalReserved = cars.filter((car) => car.status === "unavailable").length;
  const summaryItems = [
    {
      title: "Total Cars",
      value: formatCount(totalCars, isLoading),
      className: "bg-[#FF0000]/20",
    },
    {
      title: "Total Reservations",
      value: formatCount(totalReserved, isLoading),
      className: "bg-[#FF9500]/20",
    },
    {
      title: "Cars Available",
      value: formatCount(totalAvailable, isLoading),
      className: "bg-[#09E9AC]/20",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col gap-5">
      <motion.div
        className="hidden lg:flex items-center justify-between gap-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {summaryItems.map((item) => (
          <motion.div
            key={item.title}
            variants={cardVariants}
            className={`w-full rounded-full px-9 py-3 ${item.className}`}
          >
            <h4 className="font-bold text-[#064F3B]">{item.title}</h4>
            <p className="text-xl font-bold text-[#064F3B]">{item.value}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="flex flex-col lg:flex-row justify-between gap-10 min-h-0">
        <motion.div
          className="flex w-full flex-col gap-10 min-h-0"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hidden lg:block" variants={cardVariants}>
            <h4 className="font-bold text-[#064F3B]">Cars Recently Rented</h4>
            <CarChart />
          </motion.div>
          <motion.div variants={cardVariants}>
            <h4 className="font-bold text-[#064F3B]">Revenue Snapshot</h4>
            <RevenueChart />
          </motion.div>
        </motion.div>

        <motion.div
          className="flex w-full flex-col font-bold max-h-screen"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h4 className="mb-5 shrink-0 text-[#064F3B]">Upcoming Reservations</h4>
          <div className="flex-1 overflow-auto space-y-3 shadow-lg border border-slate-200 p-5 rounded-xl">
            {isLoadingReservations ? (
              <div className="text-center text-sm text-[#064F3B]">Loading reservations…</div>
            ) : !reservations.length ? (
              <div className="text-center text-sm text-[#064F3B]">No reservations found.</div>
            ) : (
              reservations
                .filter((reservation) => {
                  const start = reservation.startDate ? new Date(reservation.startDate) : null;
                  if (!start || Number.isNaN(start.getTime())) return false;
                  return start >= new Date();
                })
                .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
                .slice(0, 20)
                .map((reservation) => {
                  const car = reservation.car || reservation.Car || {};
                  const user = reservation.user || reservation.User || {};
                  const startLabel = reservation.startDate
                    ? new Date(reservation.startDate).toLocaleString(undefined, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "—";

                  return (
                    <motion.div
                      key={reservation.id}
                      className="flex items-center justify-between gap-5 rounded-xl border border-gray-200 p-3"
                      whileHover={{ scale: 1.01 }}
                      transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    >
                      <div>
                        <p>Model: {car.make} {car.model} {car.year}</p>
                        <p>User: {user.firstName} {user.lastName}</p>
                        <p>Date: {startLabel}</p>
                      </div>
                      <div className="flex flex-col gap-2">
                        <span className="rounded-full bg-[#70AD47]/15 px-3 py-1 text-xs font-semibold text-[#70AD47] uppercase">
                          {reservation.status}
                        </span>
                      </div>
                    </motion.div>
                  );
                })
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
