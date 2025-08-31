import { useEffect, useState } from "react";
import api from "../utils/api";

export default function Users() {
  const [users,setUsers] = useState([]);

  const fetchUsers = async () => {
    try{
      const res = await api.get("/admin/users");
      setUsers(res.data);
    }catch(err){ console.log(err); }
  }

  const deleteUser = async (id) => {
    if(!window.confirm("Are you sure?")) return;
    await api.delete(`/admin/users/${id}`);
    fetchUsers();
  }

  const toggleRole = async (id, role) => {
    const newRole = role==="user"?"admin":"user";
    await api.put(`/admin/users/${id}`, { role: newRole });
    fetchUsers();
  }

  useEffect(()=>{ fetchUsers(); },[]);

  return (
    <div className="overflow-x-auto">
      <table className="w-full table-auto border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Email</th>
            <th className="px-4 py-2 border">Role</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u=>(
            <tr key={u._id}>
              <td className="px-4 py-2 border">{u.name}</td>
              <td className="px-4 py-2 border">{u.email}</td>
              <td className="px-4 py-2 border">{u.role}</td>
              <td className="px-4 py-2 border space-x-2">
                <button onClick={()=>toggleRole(u._id,u.role)} className="bg-yellow-400 px-2 py-1 rounded">Toggle Role</button>
                <button onClick={()=>deleteUser(u._id)} className="bg-red-500 px-2 py-1 text-white rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
