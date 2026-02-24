import { Link, Outlet } from "react-router-dom";
import {
  FaTruck,
  FaUserTie,
  FaRoute,
  FaClipboardList,
  FaChartBar
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-100 to-blue-100 flex">

      {/* Sidebar */}
      <div className="w-[18%] h-screen bg-gradient-to-b from-blue-900 to-indigo-900 text-white p-6 shadow-xl">

        

        {/* Profile Section */}
        <div className="flex flex-col items-center mb-10">
          <img
            src="https://i.pravatar.cc/100"
            alt="Profile"
            className="w-20 h-20 rounded-full border-4 border-yellow-400 shadow-lg object-cover"
          />
          <h3 className="mt-3 font-semibold text-lg">Rajendra</h3>
          <p className="text-sm text-gray-300">Admin</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-6 text-[17px]">

          <Link to="/dashboard" className="flex items-center gap-3 hover:text-yellow-400 transition">
            Dashboard
          </Link>

          <Link to="/dashboard/vehicles" className="flex items-center gap-3 hover:text-yellow-400 transition">
            <FaTruck /> Vehicles
          </Link>

          <Link to="/dashboard/drivers" className="flex items-center gap-3 hover:text-yellow-400 transition">
            <FaUserTie /> Drivers
          </Link>

          <Link to="/dashboard/routes" className="flex items-center gap-3 hover:text-yellow-400 transition">
            <FaRoute /> Routes
          </Link>

          <Link to="/dashboard/booking" className="flex items-center gap-3 hover:text-yellow-400 transition">
            <FaClipboardList /> Booking
          </Link>

          <Link to="/dashboard/reports" className="flex items-center gap-3 hover:text-yellow-400 transition">
            <FaChartBar /> Reports
          </Link>

        </nav>
      </div>

      {/* Main Content */}
      <div className="w-[82%] p-8 overflow-y-auto">
        <Outlet />
      </div>

    </div>
  );
}