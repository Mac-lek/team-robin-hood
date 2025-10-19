import CarChart from "../components/CarChart";
import RevenueChart from "../components/RevenueChart";
import { useCars } from "../contexts/CarContext";

const formatCount = (value, isLoading) => {
  if (isLoading) return "Loading…";
  return `${value.toLocaleString()} car${value === 1 ? "" : "s"}`;
};

export default function Dashboard() {
  const { cars, isLoading } = useCars();

  const totalCars = cars.length;
  const totalAvailable = cars.filter((car) => car.status === "available").length;
  const totalReserved = cars.filter((car) => car.status === "unavailable").length;

  return (
    <div className="flex flex-col gap-5">
      <div className="hidden lg:flex items-center justify-between gap-10">
        <div className="w-full rounded-full bg-[#FF0000]/20 px-9 py-3">
          <h4 className="font-bold text-[#064F3B]">Total Cars</h4>
          <p className="text-xl font-bold text-[#064F3B]">
            {formatCount(totalCars, isLoading)}
          </p>
        </div>
        <div className="w-full rounded-full bg-[#FF9500]/20 px-9 py-3">
          <h4 className="font-bold text-[#064F3B]">Total Reservations</h4>
          <p className="text-xl font-bold text-[#064F3B]">
            {formatCount(totalReserved, isLoading)}
          </p>
        </div>
        <div className="w-full rounded-full bg-[#09E9AC]/20 px-9 py-3">
          <h4 className="font-bold text-[#064F3B]">Cars Available</h4>
          <p className="text-xl font-bold text-[#064F3B]">
            {formatCount(totalAvailable, isLoading)}
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-between gap-10 min-h-0">
        <div className="flex w-full flex-col gap-10 min-h-0">
          <div className="hidden lg:block">
            <h4 className="font-bold text-[#064F3B]">Cars Recently Rented</h4>
            <CarChart />
          </div>
          <div>
            <h4 className="font-bold text-[#064F3B]">Revenue Snapshot</h4>
            <RevenueChart />
          </div>
        </div>

        <div className="flex w-full flex-col font-bold max-h-screen">
          <h4 className="mb-5 shrink-0 text-[#064F3B]">Upcoming Reservations</h4>
          <div className="flex-1 overflow-auto space-y-3 shadow-lg border border-slate-200 p-5 rounded-xl">
            {Array.from({ length: 50 }, (_, i) => ({
              id: i + 1,
              model: `SUV ${2010 + ((i * 3) % 15)}`,
              user: i % 5 === 0 ? "Returning User" : "Guest User",
              date: new Date(2025, 9, 1 + (i % 28)).toLocaleDateString(undefined, {
                day: "numeric",
                month: "short",
                year: "numeric",
              }),
            })).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-5 rounded-xl border border-gray-200 p-3"
              >
                <div>
                  <p>Model: {item.model}</p>
                  <p>User: {item.user}</p>
                  <p>Date: {item.date}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <button className="rounded-full bg-[#70AD47] px-3 py-1 text-white">
                    Confirm
                  </button>
                  <button className="rounded-full bg-[#ED7D31] px-3 py-1 text-white">
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
