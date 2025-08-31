import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function Signup() {
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [confirmPassword,setConfirmPassword]=useState("");
  const [role,setRole]=useState("user");
  const [msg,setMsg]=useState("");
  const navigate = useNavigate();

  const handleSignup = async e=>{
    e.preventDefault();
    if(password !== confirmPassword){ setMsg("Passwords do not match"); return; }

    try{
      const res = await api.post("/auth/signup",{ name,email,password,confirmPassword,role });
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate(res.data.user.role==="admin"?"/dashboard":"/");
    }catch(err){
      console.log(err);
      if(err.response?.data?.message) setMsg(err.response.data.message);
      else setMsg("Server not reachable");
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-200 to-yellow-200">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Signup</h2>
        <form onSubmit={handleSignup} className="space-y-4">
          <input type="text" placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)} className="w-full p-3 border rounded" required/>
          <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-3 border rounded" required/>
          <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-3 border rounded" required/>
          <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} className="w-full p-3 border rounded" required/>
          <select value={role} onChange={e=>setRole(e.target.value)} className="w-full p-3 border rounded">
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">Signup</button>
        </form>
        {msg && <p className="mt-4 text-center text-sm">{msg}</p>}
      </div>
    </div>
  );
}
