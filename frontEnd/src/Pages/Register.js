import { useState } from "react";
import api from "../api/api";
import "./Register.css";

function Register() {
  const [form, setForm] = useState({
    studentName: "",
    studentId: "",
    studentPhone: "",
    subjects: "",
  });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { studentName, studentId, studentPhone, subjects } = form;

    
    if (!studentName || !studentId || !studentPhone || !subjects)
      return setMessage("All fields are required");
    if (studentName.length < 3)
      return setMessage("Student Name must be at least 3 characters");
    if (!/^[a-zA-Z0-9]+$/.test(studentId))
      return setMessage("Student ID must be alphanumeric");
    if (!/^\d{10}$/.test(studentPhone))
      return setMessage("Student Phone must be a 10-digit number");
    if (!subjects.includes(","))
      return setMessage("Subjects should be comma-separated");

    const studentData = {
      name: studentName,
      studentId,
      phone: studentPhone,
      subjects,
    };

    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(studentData),
      });

      const result = await response.text();
      setMessage("" + result);
    } catch (error) {
      console.error("Error during registration:", error);
      setMessage("Registration failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box single-column">
        <h2>Student Registration</h2>
        {message && (
          <p
            className={message.startsWith("✅") ? "success-text" : "error-text"}
          >
            {message}
          </p>
        )}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>
            <input
              id="studentName"
              placeholder="Full Name"
              onChange={(e) =>
                setForm({ ...form, studentName: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label htmlFor="studentId">Student ID</label>
            <input
              id="studentId"
              placeholder="Alphanumeric ID"
              onChange={(e) => setForm({ ...form, studentId: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label htmlFor="studentPhone">Student Phone</label>
            <input
              id="studentPhone"
              type="number"
              placeholder="10-digit Phone Number"
              onChange={(e) =>
                setForm({ ...form, studentPhone: e.target.value })
              }
            />
          </div>
          <div className="form-group">
            <label htmlFor="subjects">Subjects</label>
            <input
              id="subjects"
              placeholder="Comma-separated subjects"
              onChange={(e) => setForm({ ...form, subjects: e.target.value })}
            />
          </div>
          <button type="submit">Register Student</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
