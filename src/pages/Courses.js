import { useState, useEffect } from "react";
import { getCourses, addCourse, updateCourse, deleteCourse } from "../api/api";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");

  // Add form
  const [newCourse, setNewCourse] = useState({ name: "" });

  // Edit form
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({ name: "" });

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const res = await getCourses();
      setCourses(res.data);
    } catch (err) {
      alert("Error fetching courses. Make sure your backend is running!");
      console.error(err);
    }
  };

  const handleAdd = async () => {
    if (!newCourse.name) {
      alert("Please enter course name");
      return;
    }
    await addCourse(newCourse);
    setNewCourse({ name: "" });
    loadCourses();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    await deleteCourse(id);
    loadCourses();
  };

  const handleEdit = (course) => {
    setEditing(course.id);
    setFormData({ name: course.name });
  };

  const handleSave = async () => {
    await updateCourse(editing, formData);
    setEditing(null);
    loadCourses();
  };

  // Filter courses based on search
  const filteredCourses = courses.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 30 }}>
      <h2>Courses ({courses.length})</h2>

      {/* Add Course */}
      <div style={{ padding: 20, marginBottom: 30, border: "1px solid #ccc" }}>
        <h3>Add Course</h3>
        <input
          type="text"
          placeholder="Course Name"
          value={newCourse.name}
          onChange={(e) => setNewCourse({ name: e.target.value })}
          style={{ width: "100%", marginBottom: 10, padding: 8 }}
        />
        <button onClick={handleAdd}>Add Course</button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 20 }}
      />

      {/* Courses Table */}
      <table border="1" width="100%" cellPadding="10">
        <thead style={{ background: "#007bff", color: "#fff" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredCourses.map((course) => (
            <tr key={course.id}>
              <td>{course.id}</td>

              <td>
                {editing === course.id ? (
                  <input
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                ) : (
                  course.name
                )}
              </td>

              <td>
                {editing === course.id ? (
                  <>
                    <button onClick={handleSave}>Save</button>
                    <button onClick={() => setEditing(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(course)}>Edit</button>
                    <button
                      onClick={() => handleDelete(course.id)}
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
