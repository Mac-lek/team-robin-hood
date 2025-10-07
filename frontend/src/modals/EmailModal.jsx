import React from 'react'

const EmailModal = ({ onSubmit }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 ">

      <div className="bg-white rounded-lg shadow-lg w-[70%] max-w-md px-6 py-10 flex flex-col gap-5 border border-[#3a3a3a]">
       <label htmlFor="email" className="block  font-semibold ">
          Email
        </label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          className="w-full px-4  py-2  border rounded-md focus:ring-2 focus:ring-[#C9A36A] outline-none"
        />

         <button
         onClick={onSubmit}
        type="submit"
        className="bg-[#C9A36A] text-white py-2 rounded-md font-semibold transition-colors duration-300 hover:bg-[#b99757] w-full mx-auto"
      >
        Submit
      </button>
      </div>
    </div>
  )
}

export default EmailModal



