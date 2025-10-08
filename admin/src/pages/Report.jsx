import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import { useMemo } from "react";
import BookingsChart from "../components/BookingsChart";
import RevenueSummaryChart from "../components/RevenueSummaryChart";
import IncomePerStateBar from "../components/IncomePerStateChart";

const cars = ["Highlander", "Toyota", "Honda", "Nissan", "Mazda"]
const names = ["John", "Doe", "Jane", "Doe", "John"]

function CarTrendItem({ name }) {
    const isDown = useMemo(() => Math.random() < 0.5, []);
    return (
        <div className="flex justify-between font-bold items-center text-[#064F3B]">
            <div>{name}</div>
            <div className={isDown ? "text-red-600" : "text-[#064F3B]"}>
                {isDown ? <FaArrowDown /> : <FaArrowUp />}
            </div>
        </div>
    );
}

function TransactionItem({ name }) {
    const amount = useMemo(() => {
        const min = 50;
        const max = 5000;
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }, []);

    return (
        <div className="flex justify-between items-center w-full text-[#064F3B] font-bold">
            <div>{name}</div>
            <div className="font-medium">+${amount}</div>
        </div>
    );
}

export default function Report() {
    return (
        <>
			<div className="flex flex-col gap-5">

				<div className="hidden lg:flex items-center justify-between gap-10">
					<div className="w-full rounded-full bg-[#FF0000]/20 px-9 py-2">
						<h4 className="font-bold text-[#064F3B]">Total Car Hire</h4>
						<p className="font-bold">100 cars</p>
					</div>
					<div className="w-full rounded-full bg-[#FF9500]/20 px-9 py-2">
						<h4 className="font-bold text-[#064F3B]">Total Reservations</h4>
						<p className="font-bold">100 cars</p>
					</div>
					<div className="w-full rounded-full bg-[#09E9AC]/20 px-9 py-2">
						<h4 className="font-bold text-[#064F3B]">Total Car Available</h4>
						<p className="font-bold">100 cars</p>
					</div>
				</div>

				<div className="flex flex-col-reverse lg:flex-row w-full gap-5">

					<div className="flex w-full flex-col gap-5">
						<div className="flex w-full gap-5 ">
							<div className="w-full">
								<BookingsChart />
							</div>
							<div className="hidden lg:flex flex-col gap-5 w-full shadow-lg border border-slate-200 px-5 py-5 rounded-xl font-bold">
								{/* Quick Actions */}
								<h4 className="font-bold">Quick Actions</h4>
								<div className="flex flex-col gap-5">
									<div className="text-[#064F3B] hover:underline cursor-pointer">Reserve a Car</div>
									<div className="text-[#064F3B] hover:underline cursor-pointer">Cancel Reservation</div>
									<div className="text-[#064F3B] hover:underline cursor-pointer">Add a Car</div>
									<div className="text-[#064F3B] hover:underline cursor-pointer">Initiate a Refund</div>
								</div>
							</div>
						</div>
						<div className="hidden lg:flex">
							{/* Revenue Summary */}
							<RevenueSummaryChart />
						</div>
					</div>

					<div className="flex flex-col-reverse lg:flex-row lg:w-[40%] flex-col gap-5">
						<div className="flex flex-col gap-5 shadow-lg border border-slate-200 px-5 py-5 rounded-xl font-bold">
							{/* Most Rented Cars */}
							<h4 className="font-bold">Most Rented Cars</h4>
							<div className="flex flex-col gap-5">
								{cars.map((car) => (
                                    <CarTrendItem key={car} name={car} />
                                ))}
							</div>
						</div>

						{/* Transactions */}
						<div className="hidden lg:flex flex-col gap-2 shadow-lg border border-slate-200 px-5 py-5 rounded-xl font-bold">
							<div className="flex justify-between items-center font-bold w-full">
								<h4>Transactions</h4>
								<div className="text-red-600">See More</div>
							</div>
							
							<div className="flex flex-col gap-1">
								{names.map((n, idx) => (
                                    <TransactionItem key={`${n}-${idx}`} name={n} />
                                ))}
							</div>
						</div>
						<div>
							{/* Income Per State */}
							<IncomePerStateBar />
						</div>
					</div>

				</div>
			</div>
        </>
    )
}

