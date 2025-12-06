import { useState, useEffect } from "react";
import { getFaculty, addFaculty, updateFaculty, deleteFaculty } from "../api/api";

export default function Faculty() {
  const [faculty, setFaculty] = useState([]);
  const [search, setSearch] = useState("");

  const [newFaculty, setNewFaculty] = useState({ name: "", subject: "", email: "" });
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({ name: "", subject: "", email: "" });

  useEffect(() => {
    loadFaculty();
  }, []);

  const loadFaculty = async () => {
    try {
      const res = await getFaculty();
      setFaculty(res.data);
    } catch (error) {
      console.error("Error loading faculty:", error);
    }
  };

  const handleAdd = async () => {
    if (!newFaculty.name || !newFaculty.subject || !newFaculty.email) {
      alert("Please fill all fields");
      return;
    }
    await addFaculty(newFaculty);
    setNewFaculty({ name: "", subject: "", email: "" });
    loadFaculty();
  };

  const handleEdit = (f) => {
    setEditing(f.id);
    setFormData({ name: f.name, subject: f.subject, email: f.email });
  };

  const handleSave = async () => {
    await updateFaculty(editing, formData);
    setEditing(null);
    loadFaculty();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this faculty?")) return;
    await deleteFaculty(id);
    loadFaculty();
  };

  const filteredFaculty = faculty.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 30 }}>
      <h2>Faculty</h2>

      {/* Add Faculty Form */}
      <div style={{ padding: 20, marginBottom: 30, border: "1px solid #ccc" }}>
        <h3>Add Faculty</h3>

        <input
          type="text"
          placeholder="Name"
          value={newFaculty.name}
          onChange={(e) => setNewFaculty({ ...newFaculty, name: e.target.value })}
          style={{ width: "100%", marginBottom: 10, padding: 8 }}
        />
        <input
          type="text"
          placeholder="Subject"
          value={newFaculty.subject}
          onChange={(e) => setNewFaculty({ ...newFaculty, subject: e.target.value })}
          style={{ width: "100%", marginBottom: 10, padding: 8 }}
        />
        <input
          type="email"
          placeholder="Email"
          value={newFaculty.email}
          onChange={(e) => setNewFaculty({ ...newFaculty, email: e.target.value })}
          style={{ width: "100%", marginBottom: 10, padding: 8 }}
        />
        <button onClick={handleAdd}>Add Faculty</button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 20 }}
      />

      {/* Faculty Table */}
      <table border="1" width="100%" cellPadding="10">
        <thead style={{ background: "#28a745", color: "#fff" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Subject</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredFaculty.map((f) => (
            <tr key={f.id}>
              <td>{f.id}</td>
              <td>
                {editing === f.id ? (
                  <input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                ) : (
                  f.name
                )}
              </td>
              <td>
                {editing === f.id ? (
                  <input
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                ) : (
                  f.subject
                )}
              </td>
              <td>
                {editing === f.id ? (
                  <input
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                ) : (
                  f.email
                )}
              </td>
              <td>
                {editing === f.id ? (
                  <>
                    <button onClick={handleSave}>Save</button>
                    <button onClick={() => setEditing(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(f)}>Edit</button>
                    <button onClick={() => handleDelete(f.id)} style={{ color: "red" }}>
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
