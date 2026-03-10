export default function StudentTable({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return <p>No students found</p>;
  }

  return (
    <table className="student-table">
      <thead>   
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.name}</td>
            <td>{student.email}</td>
            <td>{student.age}</td>

            <td>
              <button className="edit-btn" onClick={() => onEdit(student)}>
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => onDelete(student.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
