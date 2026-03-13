import React, { useState, useEffect } from "react";
import p from "../assets/p.png";
import profile from "../assets/profile.jpeg";
import RajeevResume from "../assets/rajeev resume.pdf";
import todo from "../assets/todo.png";
import flexifile from "../assets/flexifile.png";
import bmi from "../assets/bmi.jpeg";
import darpan from "../assets/darpan.png";

const Home = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = scrollTop / docHeight;
      setScrollProgress(scrollPercent);

      // Detect visible sections
      const sections = document.querySelectorAll("[data-section]");
      const newVisibleSections = {};
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        newVisibleSections[section.getAttribute("data-section")] = isVisible;
      });
      setVisibleSections(newVisibleSections);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const projects = [
    {
      img: flexifile,
      title: "Flexifile",
      desc: "A document and file management system built with React, Node.js and MongoDB. It allows users to upload, organize and manage files efficiently.",
    },
    {
      img: darpan,
      title: "School Management System",
      desc: "A full-stack school management platform with role-based access for managing students, teachers, attendance, fees and reports.",
    },
    {
      img: todo,
      title: "Headless CMS",
      desc: "A modern Headless CMS built with Node.js, Express and MongoDB supporting blog management and dynamic content control.",
    },
    {
      img: bmi,
      title: "React Todo App",
      desc: "A mobile-responsive Todo application where users can add, edit, delete and manage daily tasks.",
    },
  ];

  const skills = [
    { name: "HTML", level: 85 },
    { name: "CSS3", level: 75 },
    { name: "JavaScript", level: 80 },
    { name: "React.js", level: 90 },
    { name: "Node.js", level: 90 },
    { name: "Express.js", level: 90 },
    { name: "MongoDB", level: 90 },
    { name: "Java", level: 90 },
    { name: "C Language", level: 80 },
    { name: "Redux", level: 75 },
    { name: "AWS", level: 60 },
  ];

  const contactInfo = [
    { name: "Email", value: "Rajeevsingh629944@gmail.com", link: "mailto:Rajeevsingh629944@gmail.com" },
    { name: "Phone", value: "+916299443754", link: "tel:+916299443754" },
    { name: "LinkedIn", value: "LinkedIn Profile", link: "https://www.linkedin.com/in/rajeev-singh-145a72250/" },
    { name: "GitHub", value: "github.com/RajeevSingh62", link: "https://github.com/RajeevSingh62" },
  ];

  const liveProjects = [
    {
      name: "SupplyBase",
      description: "B2B supply chain platform and admin dashboard for managing vendors, inventory, and orders in real-time.",
      links: [
        { label: "Main Platform", url: "https://supplybase.co.uk/" },
        { label: "Admin Panel", url: "https://staging-admnsplbs2025.supplybase.co.uk/auth/login" },
      ],
      tech: ["React.js", "Node.js", "MongoDB", "Socket.io", "AWS EC2"],
    },
    {
      name: "MyBildr",
      description: "Employee management system with real-time collaboration, task tracking, and team communication features.",
      links: [
        { label: "Visit Platform", url: "https://mybildr.com" },
      ],
      tech: ["React.js", "Node.js", "MongoDB", "Socket.io", "AWS EC2"],
    },
    {
      name: "The Designers Class",
      description: "EdTech platform for fashion and designing courses with interactive lessons, student progress tracking, and live sessions.",
      links: [
        { label: "Visit Platform", url: "http://www.thedesignersclass.com/" },
      ],
      tech: ["React.js", "Node.js", "MongoDB", "Socket.io", "AWS EC2"],
    },
  ];

  return (
    <div className="home-container">
      {/* Scroll Progress Bar */}
      <div className="scroll-progress-bar" style={{ width: `${scrollProgress * 100}%` }}></div>

      {/* Hero Section */}
      <section className="hero-section section" data-section="hero">
        <div className={`hero-content firstsection ${visibleSections.hero ? "fade-in" : ""}`}>
          <h1 className="hero-title">
            Hi, my name is <span className="purple">Rajeev Singh</span>
          </h1>
          <p className="hero-subtitle">
            I'm a passionate MERN stack developer with a strong foundation in building dynamic and responsive web applications. I specialize in leveraging MongoDB, Express.js, React, and Node.js to create seamless user experiences and robust back-end solutions.
          </p>
          <div className="hero-buttons">
            <a href={RajeevResume} download className="btn btn-primary">
              📥 Download Resume
            </a>
            <a href="https://github.com/RajeevSingh62" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              💻 Visit GitHub
            </a>
          </div>
        </div>
        <div className={`hero-image secondsection ${visibleSections.hero ? "slide-in" : ""}`}>
          <img src={p} alt="Rajeev Singh" />
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" data-section="about">
        <div className={`about-container ${visibleSections.about ? "fade-in" : ""}`}>
          <div className="about-profile">
            <div className="about-profile-content">
              <img src={profile} alt="Profile" className="about-image" />
              <div className="about-info">
                <h3>Rajeev Singh</h3>
                <p className="profile-role">Full Stack Developer</p>
                <p className="profile-detail"><strong>Email:</strong> Rajeevsingh629944@gmail.com</p>
                <p className="profile-detail"><strong>Phone:</strong> +916299443754</p>
              </div>
            </div>
          </div>

          <div className="about-content">
            <h2>About Me</h2>
            <hr className="section-divider" />
            <p className="about-text">
              As a motivated and passionate MERN Fullstack Developer, I specialize in creating dynamic web applications using MongoDB, Express.js, React, and Node.js. I thrive on solving complex problems and continuously improving my knowledge to stay current with industry trends.
            </p>
            <p className="about-text">
              With a strong foundation in both front-end and back-end development, I am eager to apply my skills to real-world projects and contribute to innovative teams. My goal is to build efficient, scalable, and user-friendly applications that make a positive impact.
            </p>
          </div>
        </div>

        {/* Skills Section */}
        <div className={`skills-section ${visibleSections.about ? "fade-in" : ""}`}>
          <h2>My Skills</h2>
          <hr className="section-divider" />
          <div className="skills-grid">
            {skills.map((skill, idx) => (
              <div key={idx} className="skill-item">
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percent">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div
                    className="skill-progress"
                    style={{
                      width: visibleSections.about ? `${skill.level}%` : "0%",
                      transition: "width 1s ease-in-out",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section" data-section="projects">
        <div className={`projects-header ${visibleSections.projects ? "fade-in" : ""}`}>
          <h2>My Recent Projects</h2>
          <hr className="section-divider" />
          <p className="projects-intro">
            Below are some of the projects I have recently worked on. These include full-stack applications and modern web interfaces built using React, Node.js, and MongoDB with clean code practices and mobile-responsive design.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`project-card ${visibleSections.projects ? "fade-in" : ""}`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="card-image-wrapper">
                <img src={project.img} alt={project.title} className="card-image" />
              </div>
              <div className="card-body">
                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.desc}</p>
                <button className="btn btn-tertiary">View Project</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Client Projects Section */}
      <section className="live-projects-section" data-section="live-projects">
        <div className={`live-projects-container ${visibleSections["live-projects"] ? "fade-in" : ""}`}>
          <h2>Live Client Projects</h2>
          <hr className="section-divider" />
          <p className="live-projects-intro">
            These are production-ready applications I've developed for clients. All projects are currently live and actively used by their teams.
          </p>

          <div className="live-projects-grid">
            {liveProjects.map((project, idx) => (
              <div
                key={idx}
                className={`live-project-card ${visibleSections["live-projects"] ? "fade-in" : ""}`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="live-badge">🚀 Live</div>
                <h3 className="live-project-title">{project.name}</h3>
                <p className="live-project-description">{project.description}</p>

                <div className="live-project-links">
                  {project.links.map((link, linkIdx) => (
                    <a
                      key={linkIdx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="live-link-btn"
                    >
                      {link.label} →
                    </a>
                  ))}
                </div>

                <div className="live-project-tech">
                  {project.tech.map((tech, techIdx) => (
                    <span key={techIdx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" data-section="contact">
        <div className={`contact-container ${visibleSections.contact ? "fade-in" : ""}`}>
          <h2>Get In Touch</h2>
          <hr className="section-divider" />
          <p className="contact-intro">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out through any platform below!
          </p>

          <div className="contact-grid">
            {contactInfo.map((contact, idx) => (
              <a
                key={idx}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <div className="contact-icon">📬</div>
                <h4>{contact.name}</h4>
                <p>{contact.value}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section" data-section="footer">
        <p>&copy; 2024 Rajeev Singh. All rights reserved. Made with ❤️</p>
      </footer>
    </div>
  );
};

export default Home;
