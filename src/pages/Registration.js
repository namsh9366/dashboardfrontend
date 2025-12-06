import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Registration() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost/college_api/registration.php', { username, password, role });
      if (res.data.status === "success") {
        alert("Registration successful!");
        navigate("/"); // go to login
      } else {
        alert("Error: " + res.data.message);
      }
    } catch (err) {
      alert("Network error");
    }
  };

  return (
    <div style={{ padding: 30, maxWidth: 400, margin: "auto" }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required style={{ width: "100%", padding: 10, marginBottom: 10 }} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ width: "100%", padding: 10, marginBottom: 10 }} />
        <select value={role} onChange={e => setRole(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 10 }}>
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
        </select>
        <button type="submit" style={{ width: "100%", padding: 10, backgroundColor: "#28a745", color: "#fff", border: "none" }}>Register</button>
      </form>
    </div>
  );
}
