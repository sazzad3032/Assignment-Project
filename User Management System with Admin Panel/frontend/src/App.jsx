import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="flex">
      {user?.role === "admin" && <Sidebar />}
      <div className="flex-1">
        <Navbar />
        <Routes>
          <Route path="/" element={!user ? <Login /> : <Navigate to={user.role==="admin"?"/dashboard":"/"} />} />
          <Route path="/signup" element={!user ? <Signup /> : <Navigate to={user.role==="admin"?"/dashboard":"/"} />} />
          <Route path="/dashboard" element={user?.role==="admin" ? <Dashboard /> : <Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}
