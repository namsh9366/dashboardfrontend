import { useEffect, useState } from "react";
import { getUsers } from "../api/api";

export default function Dashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      alert("Error fetching users. Is XAMPP running?");
    }
  };

  // Separate students and faculty
  const students = users.filter((u) => u.role === "student");
  const faculty = users.filter((u) => u.role === "faculty");

  const totalUsers = users.length; // total users count

  return (
    <div style={{ padding: 30 }}>
      <h2>Welcome, {localStorage.getItem("username")}!</h2>

      {/* Count Boxes */}
      <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
        <div style={{ flex: 1, padding: 20, backgroundColor: "#007bff", color: "#fff", borderRadius: 8 }}>
          <h3>Total Students</h3>
          <p style={{ fontSize: 24 }}>{students.length}</p>
        </div>
        <div style={{ flex: 1, padding: 20, backgroundColor: "#28a745", color: "#fff", borderRadius: 8 }}>
          <h3>Total Faculty</h3>
          <p style={{ fontSize: 24 }}>{faculty.length}</p>
        </div>
        <div style={{ flex: 1, padding: 20, backgroundColor: "#6c757d", color: "#fff", borderRadius: 8 }}>
          <h3>Total Users</h3>
          <p style={{ fontSize: 24 }}>{totalUsers}</p>
        </div>
      </div>
    </div>
  );
}
