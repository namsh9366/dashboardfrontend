import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost/college_api", // Correct base URL
});

// Auth
export const register = (data) => API.post("/registration.php", data);
export const login = (data) => API.post("/login.php", data);

// Users
export const getUsers = () => API.get("/get_users.php");

// Students CRUD
export const getStudents = () => API.get("/students.php");
export const addStudent = (data) => API.post("/students.php", data);
export const updateStudent = (id, data) => API.put(`/students.php?id=${id}`, data);
export const deleteStudent = (id) => API.delete(`/students.php?id=${id}`);

// Courses CRUD
export const getCourses = () => API.get("/courses.php");
export const addCourse = (data) => API.post("/courses.php", data);
export const updateCourse = (id, data) => API.put(`/courses.php?id=${id}`, data);
export const deleteCourse = (id) => API.delete(`/courses.php?id=${id}`);

// Faculty CRUD
export const getFaculty = () => API.get("/faculty.php");
export const addFaculty = (data) => API.post("/faculty.php", data);
export const updateFaculty = (id, data) => API.put(`/faculty.php?id=${id}`, data);
export const deleteFaculty = (id) => API.delete(`/faculty.php?id=${id}`);
