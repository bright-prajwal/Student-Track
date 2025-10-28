import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './StudentList.css'; 

function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/students').then(res => setStudents(res.data));
  }, []);

  return (
    <div className="student-list-container">
      <h2>📋 Registered Students</h2>
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>ID</th>
            <th>Phone</th>
            <th>Subjects</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td><Link to={`/students/${s.id}`} className="student-link">{s.name}</Link></td>
              <td>{s.studentId}</td>
              <td>{s.phone}</td>
              <td>{s.subjects}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
