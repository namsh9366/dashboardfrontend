import { useEffect, useState } from "react";
import { getStudents, deleteStudent, updateStudent, addStudent } from "../api/api";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  // Add form
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    course_id: "",
  });

  // Edit form
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course_id: "",
  });

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  const handleAdd = async () => {
    if (!newStudent.name || !newStudent.email || !newStudent.course_id) {
      alert("Please fill all fields");
      return;
    }
    await addStudent(newStudent);
    setNewStudent({ name: "", email: "", course_id: "" });
    loadStudents();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    await deleteStudent(id);
    loadStudents();
  };

  const handleEdit = (student) => {
    setEditing(student.id);
    setFormData({
      name: student.name,
      email: student.email,
      course_id: student.course_id,
    });
  };

  const handleSave = async () => {
    await updateStudent(editing, formData);
    setEditing(null);
    loadStudents();
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 30 }}>
      <h2>Students</h2>

      {/* Add Student Form */}
      <div style={{ padding: 20, marginBottom: 30, border: "1px solid #ccc" }}>
        <h3>Add Student</h3>

        <input
          type="text"
          placeholder="Name"
          value={newStudent.name}
          onChange={(e) =>
            setNewStudent({ ...newStudent, name: e.target.value })
          }
          style={{ width: "100%", marginBottom: 10, padding: 8 }}
        />

        <input
          type="email"
          placeholder="Email"
          value={newStudent.email}
          onChange={(e) =>
            setNewStudent({ ...newStudent, email: e.target.value })
          }
          style={{ width: "100%", marginBottom: 10, padding: 8 }}
        />

        <input
          type="number"
          placeholder="Course ID"
          value={newStudent.course_id}
          onChange={(e) =>
            setNewStudent({ ...newStudent, course_id: e.target.value })
          }
          style={{ width: "100%", marginBottom: 10, padding: 8 }}
        />

        <button onClick={handleAdd}>Add Student</button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 20 }}
      />

      {/* Table */}
      <table border="1" width="100%" cellPadding="10">
        <thead style={{ background: "#007bff", color: "#fff" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>

              <td>
                {editing === s.id ? (
                  <input
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                ) : (
                  s.name
                )}
              </td>

              <td>
                {editing === s.id ? (
                  <input
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                ) : (
                  s.email
                )}
              </td>

              <td>
                {editing === s.id ? (
                  <input
                    value={formData.course_id}
                    onChange={(e) =>
                      setFormData({ ...formData, course_id: e.target.value })
                    }
                  />
                ) : (
                  s.course_name
                )}
              </td>

              <td>
                {editing === s.id ? (
                  <>
                    <button onClick={handleSave}>Save</button>
                    <button onClick={() => setEditing(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(s)}>Edit</button>
                    <button
                      onClick={() => handleDelete(s.id)}
                      style={{ color: "red" }}
                    >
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
