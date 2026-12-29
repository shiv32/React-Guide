import React, { useState } from "react";

export default function App() {

  const [name, setName] = useState("");
  const [students, setStudents] = useState([]);

  function addStudent(event) {
    
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) return;

    setStudents((currentStudents) => [...currentStudents, trimmedName]);
    setName("");
  }

  return (
    <main className="container">
      <h1>Student Management</h1>

      <form onSubmit={addStudent}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter student name"
          aria-label="Student name"
        />
        <button type="submit">Add Student</button>
      </form>

      <h2>Student List</h2>
      {students.length === 0 ? (
        <p className="muted">No students added yet.</p>
      ) : (
        <ul>
          {students.map((student, index) => (
            <li key={`${student}-${index}`}>{student}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
