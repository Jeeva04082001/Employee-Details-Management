import { NavLink } from "react-router-dom";
import {
  Dashboard,
  People,
  Folder,
  Settings
} from "@mui/icons-material";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-5 py-2 text-sm
     ${isActive ? "bg-blue-700" : "hover:bg-blue-800"}`;

  return (
    <div className="w-[220px] bg-[#1e3a8a] text-white flex flex-col justify-between">
      <div>
        <div className="h-[60px] flex items-center px-5 border-b border-blue-700">
          <div className="bg-white text-blue-800 font-bold px-3 py-1 rounded text-sm">
            Logo
          </div>
        </div>

        <nav className="mt-4">
          <NavLink to="/employees" className={linkClass}>
            <People fontSize="small" />
            Employee Details
          </NavLink>

          <NavLink to="/documents" className={linkClass}>
            <Folder fontSize="small" />
            Documents
          </NavLink>

          <NavLink to="/settings" className={linkClass}>
            <Settings fontSize="small" />
            Settings
          </NavLink>
        </nav>
      </div>

      <div className="px-4 py-3 border-t border-blue-700 text-xs">
        Jeeva<br />
        <span className="text-blue-200">Admin</span>
      </div>
    </div>
  );
}
