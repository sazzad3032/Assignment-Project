import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      // redirect to login if no user found
      navigate("/login");
    } else {
      // save user to state
      setUser(storedUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // show nothing until user is loaded
  if (!user) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-purple-100">
      <h1 className="text-3xl font-bold mb-4">Welcome, {user.name}</h1>
      <p className="text-gray-700 mb-6">This is your dashboard.</p>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white p-3 rounded hover:bg-red-600"
      >
        Logout
      </button>
    </div>
  );
}
