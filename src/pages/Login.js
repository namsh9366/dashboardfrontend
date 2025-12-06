import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost/college_api/login.php', { username, password });
      if (res.data.status === "success") {
        localStorage.setItem("role", res.data.role);
        localStorage.setItem("username", res.data.username);
        navigate("/dashboard");
      } else {
        alert("Login failed: " + res.data.message);
      }
    } catch (err) {
      alert("Network error: Is your XAMPP server running?");
    }
  };

  return (
    <div style={{ padding: 30, maxWidth: 400, margin: "auto" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required style={{ width: "100%", padding: 10, marginBottom: 10 }} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ width: "100%", padding: 10, marginBottom: 10 }} />
        <button type="submit" style={{ width: "100%", padding: 10, backgroundColor: "#007bff", color: "#fff", border: "none" }}>Login</button>
      </form>
    </div>
  );
}
