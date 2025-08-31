import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user || user.role !== "admin") return null;

  const linkClass = ({ isActive }) =>
    isActive
      ? "bg-indigo-100 text-indigo-700 block px-4 py-2 rounded-md font-semibold"
      : "hover:bg-indigo-50 hover:text-indigo-600 block px-4 py-2 rounded-md";

  return (
    <div className="w-64 h-screen bg-white shadow-md flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-bold p-4 border-b">Admin Panel</h2>
        <nav className="mt-4 flex flex-col space-y-1">
          <NavLink to="/dashboard" className={linkClass}>Users</NavLink>
        </nav>
      </div>
      <div className="p-4 border-t">
        <button onClick={handleLogout} className="w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600">
          Logout
        </button>
      </div>
    </div>
  );
}

