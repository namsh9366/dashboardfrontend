import { Link } from "react-router-dom";
import "../App.css";

export default function Layout({ children }) {
  return (
    <div className="container">
      <div className="sidebar">
        <h2>College App</h2>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/students">Students</Link>
        <Link to="/faculty">Faculty</Link>
        <Link to="/register">Register</Link>
      </div>
      <div className="content">{children}</div>
    </div>
  );
}
