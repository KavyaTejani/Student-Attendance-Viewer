import { useEffect, useState } from "react";
import "./App.css";

function App() {
  
  const [students, setStudents] = useState([]);
  const [filter, setFilter] = useState("all"); // all | present | absent
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [showLowAttendance, setShowLowAttendance] = useState(false);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const data = await res.json();

        const enrichedStudents = data.map((student) => {
          const attendance = Math.floor(Math.random() * 101);

          return {
            id: student.id,
            name: student.name,
            attendance,
            status: attendance >= 75 ? "present" : "absent",
          };
        });

        setStudents(enrichedStudents);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  
  const filteredStudents = students
    .filter((student) => {
      if (filter === "present") return student.status === "present";
      if (filter === "absent") return student.status === "absent";
      return true;
    })
    .filter((student) =>
      showLowAttendance ? student.attendance < 75 : true
    )
    .sort((a, b) => b.attendance - a.attendance);

  
  if (loading) {
    return <div className="state-message">Loading students...</div>;
  }

  if (filteredStudents.length === 0) {
    return (
      <div className="state-message">
        No students match the selected filters
      </div>
    );
  }


  return (
    <div className="app-container">
      <h2> Student Attendance Viewer</h2>

      {/* Filters */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("present")}>Present</button>
        <button onClick={() => setFilter("absent")}>Absent</button>

        <label>
          <input
            type="checkbox"
            checked={showLowAttendance}
            onChange={() =>
              setShowLowAttendance((prev) => !prev)
            }
          />
          Show &lt; 75%
        </label>
      </div>

      {/* Student List */}
      <ul className="student-list">
        {filteredStudents.map((student) => (
          <li
            key={student.id}
            className={`student-item ${student.status} ${
              selectedStudentId === student.id ? "selected" : ""
            }`}
            onClick={() => setSelectedStudentId(student.id)}
          >
            <strong>{student.name}</strong>
            <div>Attendance: {student.attendance}%</div>
            <span className={`status ${student.status}`}>
              {student.status.toUpperCase()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;