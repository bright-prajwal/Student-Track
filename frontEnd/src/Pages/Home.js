import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import "./Home.css";

function App() {
      const navigate = useNavigate(); 
  return (
    <>
      <header className="header">
        <div className="container header-content">
          <div className="logo">Student Registration</div>
          <nav className="nav-links">
            <a href="#home">Home</a>
          </nav>
        </div>
      </header>

      
      <section className="hero container">
        <div className="hero-content">
          <p className="sub-title">We are Learner</p>
          <h1>
            Online Student Registration
            <br />
            From
          </h1>

          <div className="hero-buttons">
            {/* <button className="btn-primary"> Register Now</button>
            <button className="btn-secondary">View List</button> */}

            <button
              className="btn-primary"
              onClick={() => navigate("/register")}
            >
              Register Now
            </button>
            
            <button
              className="btn-secondary"
              onClick={() => navigate("/students")}
            >
              View List
            </button>
          </div>
        </div>
      </section>

      
    </>
  );
}

export default App;
