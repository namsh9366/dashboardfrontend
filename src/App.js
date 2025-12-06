import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Registration from "./pages/Registration";
import Students from "./pages/Students";
import Faculty from "./pages/Faculty";
import Login from "./pages/Login";
import Courses from "./pages/Courses"; // <-- Import Courses

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} /> {/* Login page first */}
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/students" element={<Layout><Students /></Layout>} />
        <Route path="/faculty" element={<Layout><Faculty /></Layout>} />
        <Route path="/register" element={<Layout><Registration /></Layout>} />
        <Route path="/courses" element={<Layout><Courses /></Layout>} /> {/* Courses route */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
