import React from "react";
import "./App.css";
import "./CourseCard.jsx ";

function App() {
  return (
    <div className="app">

      {/* Header */}
      <div className="header">
        <h2>Course Catalog</h2>
      </div>

      {/* Cards */}
      <div className="container">

        <div className="card">
          <img src="dsa.png" alt="DSA" />
          <div className="card-content">
            <h3>Data Structure and Algorithms</h3>
            <p><b>Duration:</b> 40hrs</p>
            <p><b>Course Fee:</b> Rs. 100</p>
          </div>
        </div>

        <div className="card">
          <img src="java.png" alt="Java" />
          <div className="card-content">
            <h3>Java Programming</h3>
            <p><b>Duration:</b> 30hrs</p>
            <p><b>Course Fee:</b> Rs. 80</p>
          </div>
        </div>

        <div className="card">
          <img src="react.png" alt="React" />
          <div className="card-content">
            <h3>React JS</h3>
            <p><b>Duration:</b> 40hrs</p>
            <p><b>Course Fee:</b> Rs. 120</p>
          </div>
        </div>

        <div className="card">
          <img src="ml.png" alt="ML" />
          <div className="card-content">
            <h3>Machine Learning</h3>
            <p><b>Duration:</b> 35hrs</p>
            <p><b>Course Fee:</b> Rs. 200</p>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="footer">
        Copyright © 2026. All rights reserved. - Ankit Raj - KL University
      </div>

    </div>
  );
}

export default App;