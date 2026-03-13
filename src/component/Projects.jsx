import React from "react";
import todo from "../assets/todo.png";
import flexifile from "../assets/flexifile.png";
import bmi from "../assets/bmi.jpeg";
import darpan from "../assets/darpan.png";

const Projects = () => {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "45px", fontSize: "50px" }}>
        Some of my recent projects
      </h1>

      <br />
      <hr style={{ width: "50%", margin: "0 auto" }} />
      <br />

      <div
        style={{
          textAlign: "center",
          width: "60%",
          margin: "0 auto",
          padding: "20px",
          backgroundColor: "#f9f9f9",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        }}
      >
        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.6",
            color: "#333",
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
          }}
        >
          Below are some of the projects I have recently worked on. These
          include full-stack applications and modern web interfaces built using
          technologies like React, Node.js, and MongoDB. All the projects are
          designed with clean code practices and fully mobile-responsive UI.
        </p>
      </div>

      <div className="mainBox">
        {/* Flexifile */}
        <div className="card">
          <img src={flexifile} className="cardImg1" alt="Flexifile" />
          <div className="card-body">
            <h5 className="card-title">Flexifile</h5>

            <p className="card-text">
              A document and file management system built with React, Node.js
              and MongoDB. It allows users to upload, organize and manage files
              efficiently with a clean and mobile-responsive UI.
            </p>

            <a href="#" className="btn">
              View Project
            </a>
          </div>
        </div>

        {/* School Management System */}
        <div className="card">
          <img src={darpan} className="cardImg2" alt="School Management" />
          <div className="card-body">
            <h5 className="card-title">School Management System</h5>

            <p className="card-text">
              A full-stack school management platform built using Node.js,
              Express, MongoDB and React. It manages students, teachers,
              attendance, fees and reports with role-based access.
            </p>

            <a href="#" className="btn">
              View Project
            </a>
          </div>
        </div>

        {/* Headless CMS */}
        <div className="card">
          <img src={todo} className="cardImg3" alt="Headless CMS" />
          <div className="card-body">
            <h5 className="card-title">Headless CMS</h5>

            <p className="card-text">
              A modern Headless CMS built using Node.js, Express and MongoDB
              with React frontend. It supports blog management, role-based
              access and dynamic content control.
            </p>

            <a href="#" className="btn">
              View Project
            </a>
          </div>
        </div>

        {/* React Todo App */}
        <div className="card">
          <img src={bmi} className="cardImg4" alt="Todo App" />
          <div className="card-body">
            <h5 className="card-title">React Todo App</h5>

            <p className="card-text">
              A simple mobile-responsive Todo application built using React
              where users can add, edit, delete and manage daily tasks.
            </p>

            <a
              href="https://github.com/RajeevSingh62/React-Todo-App"
              className="btn"
            >
              View Project
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;