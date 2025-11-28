import React from "react";

export default function AboutMe() {
  return (
    <div className="container my-5">
      <div className="row g-4">
        {/* Left Section */}
        <div className="col-md-6">
          <div className="card shadow-lg border-0 h-100">
            <div className="card-body">
              <h1 className="card-title fw-bold mb-3">About Me</h1>
              <p className="card-text text-muted">
                Hi, I'm <span className="fw-semibold">Ravi Thakur</span>, a passionate{" "}
                <span className="text-primary fw-semibold">Web Developer</span> and{" "}
                <span className="text-success fw-semibold">Data Analyst</span>.
                I enjoy building modern web applications and analyzing data to
                discover meaningful insights.
              </p>
              <p className="card-text text-muted">
                Currently pursuing <strong>BCA</strong>, I focus on problem-solving,
                coding, and strengthening my skills in both development and analytics.
              </p>
            </div>
          </div>
        </div>

        {/* Right Section (Skills) */}
        <div className="col-md-6">
          <div className="card shadow-lg border-0 h-100">
            <div className="card-body">
              <h2 className="card-title fw-bold mb-3">My Skills</h2>

              <div className="mb-4">
                <h5 className="text-primary fw-semibold">Web Development</h5>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item">HTML, CSS, JavaScript</li>
                  <li className="list-group-item">React, Bootstrap, Tailwind</li>
                  <li className="list-group-item">Node.js, Express.js</li>
                  <li className="list-group-item">SQL, MongoDB</li>
                </ul>
              </div>

              <div>
                <h5 className="text-success fw-semibold">Data Analysis</h5>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item">Excel , Power Bi</li>
                  <li className="list-group-item">Python (Pandas, NumPy, Matplotlib)</li>
                  <li className="list-group-item">SQL for Data Analysis</li>
                  <li className="list-group-item">Data Cleaning & Visualization</li>
                  <li className="list-group-item">Exploratory Data Analysis (EDA)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
