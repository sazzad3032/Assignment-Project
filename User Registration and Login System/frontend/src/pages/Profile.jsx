import React from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 via-white to-yellow-100">
      <div className="bg-white p-12 rounded-2xl shadow-xl w-full max-w-md text-center border border-gray-200">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          Welcome, {user.name}
        </h2>
        <p className="text-gray-600 mb-6">Email: {user.email}</p>
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-all duration-300"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
