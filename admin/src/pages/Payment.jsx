import bookings from "../data/Payment"

import React from 'react'

const Payment = () => {
  return (
    <div className="w-full overflow-x-auto">

      <table className="w-full table-auto">
        <thead className="text-[#C9A36A] bg-[#064F3B] roboto mx-0 leading-[100%] text-[20px] font-bold">
            <tr>
                <th className="px-[15px] py-2 text-center whitespace-nowrap">
                    Car Id
                </th>
                <th className="px-[15px] py-2 text-center whitespace-nowrap">
                    Client Name
                </th>
                <th className="px-[15px] py-2 text-center whitespace-nowrap">
                    Car Model
                </th>
                <th className="px-[15px] py-2 text-center whitespace-nowrap">
                   Booking Date
                </th>
                <th className="px-[15px] py-2 text-center whitespace-nowrap">
                    No. of Days
                </th>
                <th className="px-[15px] py-2 text-center whitespace-nowrap">
                    Payment Status
                </th>
                <th className="px-[15px] py-2 text-center whitespace-nowrap">
                    Balence
                </th>
                <th className="px-[15px] py-2 text-center whitespace-nowrap">
                    State
                </th>
            </tr>
        </thead>

        <tbody>
            { bookings.map((item, index) => (
            <tr key={index}
            className="ubuntu leading-[36px] text-[16px] font-bold"
            >
                <td className="px-[15px] py-2 text-center whitespace-nowrap">
                    {item.carId}
                </td>
                <td className="flex items-center gap-2 px-[15px] py-2 text-center whitespace-nowrap">
                <span className="w-1 h-4 bg-green-600 rounded-sm"> </span>
                    {item.clientName}
                </td>
                <td className="px-[15px] py-2 text-center whitespace-nowrap">
                    {item.carModel}
                </td>
                <td className="px-[15px] py-2 text-center whitespace-nowrap">
                    {item.bookingDate}
                </td>
                <td className="px-[15px] py-2 text-center whitespace-nowrap">
                    {item.reference}
                </td>
                 <td className={`px-[15px] py-2 text-center whitespace-nowrap ${
                    item.paymentStatus === "Successful"
                    ? "text-green-600"
                    : item.paymentStatus === "Unsuccessful"
                    ? "text-red-600"
                    : "text-yellow-600"
                 }`}>
                    {item.paymentStatus}
                </td>
                 <td className="px-[15px] py-2 text-center whitespace-nowrap">
                    {item.balance}
                </td>
                    <td className="px-[15px] py-2 text-center whitespace-nowrap">
                    {item.state}
                </td>

                
            </tr>
            ))
            }
        </tbody>
      </table>
      </div>
  )
}

export default Payment

