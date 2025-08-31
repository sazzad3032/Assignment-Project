import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  let user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const linkClass = ({ isActive }) => isActive ? "text-indigo-600 font-semibold" : "hover:text-indigo-600";

  return (
    <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
      <NavLink to="/" className="text-xl font-bold text-indigo-600">User Management</NavLink>
      <div className="space-x-4 flex items-center">
        {!user ? (
          <>
            <NavLink to="/" className={linkClass}>Login</NavLink>
            <NavLink to="/signup" className={linkClass}>Signup</NavLink>
          </>
        ) : (
          <>
            {user.role === "admin" && <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>}
            <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
