import { NavLink } from "react-router-dom";
import {
  FiHelpCircle,
  FiLogOut,
  FiX,
  FiUsers,
} from "react-icons/fi";
import { MdOutlineDashboard, MdOutlineSettings } from "react-icons/md";
import { IoCarSport } from "react-icons/io5";
import { TbReport } from "react-icons/tb";
import { TiCreditCard } from "react-icons/ti";
import { PiChartLineUpBold } from "react-icons/pi";

const linkBase =
  "flex items-center gap-2 px-2 py-1.5 rounded-md text-[#0C3B2E]";
const activePill =
  "bg-[#09E9AC] text-[#064F3B] font-bold";

export function Sidebar({ openSidebar, onClose, onLogout }) {
  const NavItems = ({ onItemClick }) => (
    <nav className="space-y-1 text-xl">
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? activePill : "hover:bg-black/5"}`
        }
        end
        onClick={onItemClick}
      >
        <MdOutlineDashboard />
        Dashboard
      </NavLink>

      <NavLink
        to="/fleets"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? activePill : "hover:bg-black/5"}`
        }
        onClick={onItemClick}
      >
        <IoCarSport />
        Fleets
      </NavLink>

      <NavLink
        to="/reservations"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? activePill : "hover:bg-black/5"}`
        }
        onClick={onItemClick}
      >
        <TbReport />
        Reservations
      </NavLink>

      <NavLink
        to="/payments"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? activePill : "hover:bg-black/5"}`
        }
        onClick={onItemClick}
      >
        <TiCreditCard />
        Payments
      </NavLink>

      <NavLink
        to="/reports"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? activePill : "hover:bg-black/5"}`
        }
        onClick={onItemClick}
      >
        <PiChartLineUpBold />
        Report
      </NavLink>

      <NavLink
        to="/users"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? activePill : "hover:bg-black/5"}`
        }
        onClick={onItemClick}
      >
        <FiUsers />
        Users
      </NavLink>
    </nav>
  );

  const OtherItems = ({ onItemClick }) => (
    <nav className="space-y-1 text-xl">
      <NavLink
        to="/settings"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? activePill : "hover:bg-black/5"}`
        }
        onClick={onItemClick}
      >
        <MdOutlineSettings />
        Setting
      </NavLink>

      <NavLink
        to="/help"
        className={({ isActive }) =>
          `${linkBase} ${isActive ? activePill : "hover:bg-black/5"}`
        }
        onClick={onItemClick}
      >
        <FiHelpCircle />
        Help &amp; Center
      </NavLink>

      <button
        className={`${linkBase} w-full text-left hover:bg-black/5`}
        onClick={() => {
          onItemClick?.();
          onLogout?.();
        }}
      >
        <FiLogOut />
        Log Out
      </button>
    </nav>
  );

  return (
    <>
      {/* Mobile drawer */}
      <div className={`lg:hidden fixed inset-0 z-50 ${openSidebar ? "" : "pointer-events-none"}`}>
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${openSidebar ? "opacity-100" : "opacity-0"}`}
          onClick={onClose}
        />
        <div
          className={`absolute inset-y-0 left-0 w-72 max-w-[85%] bg-white shadow-2xl p-4 flex flex-col justify-between transform transition-transform duration-200 ${openSidebar ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold text-gray-500">Quick Access</p>
              <button
                aria-label="Close sidebar"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-black/5"
                onClick={onClose}
              >
                <FiX className="text-xl" />
              </button>
            </div>
            <NavItems onItemClick={onClose} />
          </div>

          <div className="pt-4">
            <p className="font-semibold text-gray-500 mb-2">Others</p>
            <OtherItems onItemClick={onClose} />
          </div>
        </div>
      </div>

		{/* Desktop sidebar */}
      <aside className="hidden lg:block w-60 shrink-0">
        <div className="h-full rounded-3xl bg-white shadow-sm flex flex-col justify-between p-4">
          <div className="mb-4">
            <p className=" font-semibold text-gray-500 mb-2">Quick Access</p>
            <NavItems />
          </div>

          <div>
            <p className=" font-semibold text-gray-500 mb-2">Others</p>
            <OtherItems />
          </div>
        </div>
      </aside>
    </>
  );
}
