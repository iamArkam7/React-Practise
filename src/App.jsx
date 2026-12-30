import { useState } from "react";

function App() {

  const [studentName, setStudentName] = useState("");
  const [students, setStudents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [error,setError] = useState("");

  // Add Student
 const handleSubmit = (e) => {
  e.preventDefault();

  if (studentName.trim() === "") {
    setError("Please Enter Student Name!");
    return;
  }

  setError("");

  if (editIndex !== null) {
    const updatedStudents = [...students];
    updatedStudents[editIndex] = studentName;

    setStudents(updatedStudents);
    setEditIndex(null);
  } else {
    setStudents([...students, studentName]);
  }

  setStudentName("");
};
  // Delete Student
  const handleDelete = (index) => {
    setStudents(
      students.filter((student, i) => i !== index)
    );
  };

  //Edit Student
  const handleEdit = (index) => {
    setStudentName(students[index]);
    setEditIndex(index);
  };

  return (
    <div>
      <h1>Student Management</h1>

      {/* Student Form */}
      <form onSubmit={handleSubmit}>

        <input
           type="text"
            placeholder="Enter Student Name"
             value={studentName}
            onChange={(e) => {
           setStudentName(e.target.value);
            setError("");
              }}
          />
          {error && <p>{error}</p>}

        <button type="submit">Add Student</button>

      </form>

      {/* Student List */}
      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No students added yet.</p>
      ) : (

        students.map((student, index) => (
          <div key={index}>

            <h3>
              {student}
               
              
              <button type="button" onClick={() => handleEdit(index)}>
              Edit
              </button>
            
              <button onClick={() => handleDelete(index)}>
                Delete
              </button>
            </h3>

          </div>
        ))

      )}

    </div>
  );
}

export default App;