<form className="flex items-center gap-4">
    
    <div className="flex flex-col gap-4 w-full">
      <label className="mb-1 text-sm font-semibold text-gray-700">Pick Up Address</label>
      <div className="relative">
        <input
          type="text"
          placeholder="Airport, city or address"
          className="w-full pl-10 pr-4 py-2 border rounded-md"
        />
        <i className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
         <FaSearch />
        </i>
      </div>
    </div>

   
    <div className="flex flex-col gap-4 w-full">
      <label className="mb-1 text-sm font-semibold text-gray-700">Pick Up Date</label>
      <div className="relative">
        <input
          type="text"
          placeholder="Sep 25, 12:00pm"
          className="w-full pl-10 pr-4 py-2 border rounded-md"
        />
        <i className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <FaCalendar />
        </i>
      </div>
    </div>

    
    <div className="flex flex-col gap-4 w-full">
      <label className="mb-1 text-sm font-semibold text-gray-700">Drop Off Address</label>
      <div className="relative">
        <input
          type="text"
          placeholder="Airport, city or address"
          className="w-full pl-10 pr-4 py-2 border rounded-md"
        />
        <i className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        <FaSearch />
        </i>
      </div>
    </div>

    
    <div className="flex flex-col gap-4 w-full">
      <label className="mb-1 text-sm font-semibold text-gray-700">Drop Off Date</label>
      <div className="relative">
        <input
          type="text"
          placeholder="Sep 25, 12:00pm"
          className="w-full pl-10 pr-4 py-2 border rounded-md"
        />
        <i className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
        <FaCalendar />
        </i>
      </div>
    </div>

    
    <button className="whitespace-nowrap px-6 py-2 self-end text-[16px] text-white font-bold bg-[#C9A36A] rounded-lg transition-colors duration-300 hover:bg-[#b99757]">
      Show Cars
    </button>
  </form>