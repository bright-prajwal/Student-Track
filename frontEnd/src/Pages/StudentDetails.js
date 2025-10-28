import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './StudentDetails.css';

function StudentDetails() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/students/${id}`).then(res => setStudent(res.data));
  }, [id]);

  return student ? (
    <div className="profile-container">
      <div className="profile-card">

        <img
        src='user.png'
          alt="Student Avatar"
          className="profile-avatar"
        />
         <h2>Student Details</h2>
        <h3>{student.name}</h3>
        <p><strong>ID:</strong> {student.studentId}</p>
        <p><strong>Phone:</strong> {student.phone}</p>
        <p><strong>Subjects:</strong> {student.subjects}</p>
      </div>
    </div>
  ) : (
    <p className="loading-text">Loading student profile...</p>
  );
}

export default StudentDetails;
