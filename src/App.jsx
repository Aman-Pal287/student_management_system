import { useState, useEffect, useRef } from "react";
import { debounce } from "./utils/debounce";
import studentsData from "./data/students.json";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import ConfirmDialog from "./components/ConfirmDialog";
import { exportToExcel } from "./utils/exportExcel";
import "./styles/table.css";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const debouncedSearch = useRef(
    debounce((value) => {
      setSearch(value);
    }, 500),
  ).current;

  useEffect(() => {
    setTimeout(() => {
      const stored = localStorage.getItem("students");

      if (stored) {
        setStudents(JSON.parse(stored));
      } else {
        setStudents(studentsData);
      }

      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleSave = (student) => {
    if (editingStudent) {
      const updated = students.map((s) => (s.id === student.id ? student : s));

      setStudents(updated);
      setEditingStudent(null);
    } else {
      setStudents([...students, student]);
    }
  };

  const handleDelete = () => {
    setStudents(students.filter((s) => s.id !== deleteId));
    setDeleteId(null);
  };

  if (loading) {
    return <h2>Loading Students...</h2>;
  }

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <h1>Students Management</h1>

      <StudentForm onSave={handleSave} editingStudent={editingStudent} />

      <input
        className="search-input"
        placeholder="Search by name or email..."
        onChange={(e) => debouncedSearch(e.target.value)}
      />

      <div className="top-actions">
        <button className="excel-btn" onClick={() => exportToExcel(students)}>
          Download All
        </button>

        <button
          className="excel-btn"
          onClick={() => exportToExcel(filteredStudents)}
        >
          Download Filtered
        </button>
      </div>

      <StudentTable
        students={filteredStudents}
        onEdit={setEditingStudent}
        onDelete={setDeleteId}
      />

      {deleteId && (
        <ConfirmDialog
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}

export default App;
