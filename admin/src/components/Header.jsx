import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { FiMenu, FiBell, FiSearch, FiSliders, FiChevronDown } from "react-icons/fi";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


export function Header({
  onOpenSidebar,   
  onAddCar,        
  onCreateReservation,
}) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  const path = location.pathname.replace(/\/$/, "");
  const pageTitleMap = {
    "": "Dashboard",
    "/": "Dashboard",
    "/dashboard": "Dashboard",
    "/fleets": "Fleets",
    "/reservations": "Reservations",
    "/payments": "Payments",
    "/reports": "Reports",
    "/settings": "Settings",
    "/help": "Help",
  };
  const pageTitle = pageTitleMap[path] || "Dashboard";

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleAction = (action) => {
    action();
    setIsDropdownOpen(false);
  };

  const dropdownRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!isDropdownOpen) return;
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsDropdownOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, { passive: true });
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDropdownOpen]);

  return (
    <header className="sticky top-0 z-40 w-full shadow-md bg-white rounded-full">

      {/* DESKTOP */}
      <div className="hidden lg:flex items-center justify-between gap-5 px-4 lg:px-6 h-18 py-5">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Logo" />
          <span className="font-semibold text-[#0C3B2E]">Welcome Back</span>
        </div>

        <div className="flex w-1/2 items-center gap-2">
          <div>
            <button
              type="button"
              aria-label="Notifications"
              className="relative inline-flex h-6 w-6 items-center justify-center rounded-full text-[#0C3B2E] hover:bg-black/5"
            >
              <FiBell className="w-full h-full" />
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 text-[10px] leading-4 flex items-center justify-center bg-[#0C3B2E] text-white rounded-full ring-1 ring-white">
                5
              </span>
            </button>
          </div>
          <div className="relative flex flex-1 items-center">
            <FiSearch className="absolute left-3 text-[#0C3B2E]/70" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search…"
              className="w-full h-10 pl-9 pr-10 rounded-full bg-white/70 outline-none ring-1 ring-black/10 focus:ring-2 focus:ring-[#0C3B2E]/30"
            />
            <button
              type="button"
              className="absolute right-2 inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/5 text-[#0C3B2E]"
              aria-label="Open filters"
            >
              <FiSliders />
            </button>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-6 font-semibold text-[#0C3B2E]">
          <div onClick={onAddCar} className="hover:underline cursor-pointer">Add Car</div>
          <div onClick={onCreateReservation} className="hover:underline cursor-pointer">Create Reservation</div>
          <div onClick={() => navigate("/reports")} className="cursor-pointer">View Report</div>
        </div>
      </div>

      {/* MOBILE */}
      <div className="lg:hidden flex items-center justify-between px-3 h-14">
        <div className="flex items-center gap-3">		
          <button
            onClick={onOpenSidebar}
            aria-label="Open menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#0C3B2E]"
          >
            <FiMenu className="text-xl" />
          </button>
          <h1 className="text-xl font-bold text-[#0C3B2E]">{pageTitle}</h1>
        </div>
        
        <div className="flex items-center gap-5 relative">
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={toggleDropdown}
              className="flex items-center justify-center h-9 w-9 rounded-full hover:bg-[#0C3B2E]/10 transition-colors"
              aria-label="Quick actions"
              aria-expanded={isDropdownOpen}
            >
              <FaPlus className="text-[#0C3B2E]" />
            </button>
            
            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute left-0 -translate-x-1/2 mt-2 w-max bg-white rounded-lg shadow-lg py-2 z-50 border border-gray-100">
                <div 
                  onClick={() => handleAction(onAddCar)}
                  className="px-4 py-3 text-sm text-[#0C3B2E] hover:bg-[#0C3B2E]/5 cursor-pointer flex items-center gap-2"
                >
                  <FaPlus className="text-xs" />
                  <span>Add Car</span>
                </div>
                <div 
                  onClick={() => handleAction(onCreateReservation)}
                  className="px-4 py-3 text-sm text-[#0C3B2E] hover:bg-[#0C3B2E]/5 cursor-pointer flex items-center gap-2"
                >
                  <FaPlus className="text-xs" />
                  <span>Create Reservation</span>
                </div>
              </div>
            )}
          </div>
          
          <button
            type="button"
            aria-label="Notifications"
            className="relative inline-flex h-6 w-6 items-center justify-center rounded-full text-[#0C3B2E] hover:bg-black/5"
          >
            <FiBell className="w-full h-full" />
            <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 text-[10px] leading-4 flex items-center justify-center bg-[#0C3B2E] text-white rounded-full ring-1 ring-white">
              5
            </span>
          </button>
          <img src="/logo.png" alt="Profile" />
        </div>
      </div>
    </header>
  );
}
