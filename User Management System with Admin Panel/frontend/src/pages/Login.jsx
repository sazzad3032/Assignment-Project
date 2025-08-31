import { useState } from "react";
import api from "../utils/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [user, setUser] = useState(null); // store logged-in user

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user); // set user in state
    } catch (err) {
      setMsg(err.response?.data?.message || "Server not reachable");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-yellow-100">
      {!user ? (
        <>
          <h2 className="text-2xl font-bold mb-6">Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border rounded"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border rounded"
              required
            />
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded"
            >
              Login
            </button>
          </form>
          {msg && <p className="mt-4 text-red-500">{msg}</p>}
        </>
      ) : (
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Welcome, {user.name}!</h1>
          <p className="text-gray-700 mb-4">You are now logged in.</p>
          <button
            onClick={() => (window.location.href = "/dashboard")}
            className="bg-indigo-600 text-white px-6 py-2 rounded"
          >
            Go to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}
