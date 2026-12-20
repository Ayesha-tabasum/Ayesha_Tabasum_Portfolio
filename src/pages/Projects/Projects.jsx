
import React from "react";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import "./Projects.css";

const projects = [

  {
    title: "Restaurant Website - Pizza Dot",
    description:
      "A modern restaurant website featuring food collections, menu, gallery, contact information and table booking options.",

    image: "/projects/restaurant website.png",

    live: "https://restaurantwebsitebyayeshatabasum.netlify.app",

    github: "https://github.com/Ayesha-tabasum/RESTAURANT-WEBSITE",

    tags: ["React", "CSS", "Responsive Design"]
  },

  {
    title: "Student Productivity Dashboard - StudyFlow",
    description:
      "A student productivity dashboard designed to manage tasks, study plans, focus sessions, goals, notes and productivity insights.",

    image: "/projects/studentproductivity_dashboard.png",

    live: "https://studentproductivitdashboard.netlify.app",

    github: "https://github.com/Ayesha-tabasum/studyflow-student-productivity-dashboard",

    tags: ["React", "Dashboard", "Productivity"]
  },

  {
    title: "E-commerce Website",
    description:
      "An online shopping platform with product browsing, authentication and shopping features through a clean modern interface.",

    image: "/projects/ecommerce website.png",

    live: "https://ecommercewebsitebyayeshatabasum.netlify.app",

    github: "https://github.com/Ayesha-tabasum/Ecommerce-website",

    tags: ["React", "Node.js", "MongoDB"]
  },

  {
    title: "Notes App",
    description:
      "A simple notes management application that allows users to create, organize and search notes with a light and dark theme.",

    image: "/projects/notes_app.png",

    live: "https://noteappbyayeshatabasum.netlify.app",

    github: "https://github.com/Ayesha-tabasum/NOTE-APP",

    tags: ["React", "CRUD", "CSS"]
  },

  {
    title: "Task Manager - TaskFlow",
    description:
      "A task management application featuring task organization, project management, priorities, status tracking and productivity tools.",

    image: "/projects/task_manager_app.png",

    live: "https://taskmanagerwebsitebyayeshatabasum.netlify.app",

    github: "https://github.com/Ayesha-tabasum/TASK-MANAGER",

    tags: ["React", "Node.js", "MongoDB"]
  }

];

const Projects = () => {

  return (

    <section className="projects-section" id="projects">

      <div className="projects-heading">

        <span>MY PORTFOLIO</span>

        <h1>
          Featured <span>Projects</span>
        </h1>

        <p>
          Turning ideas into reality through creative design and modern web development. Explore my projects, featuring responsive websites and interactive web applications built with a focus on clean UI, seamless user experiences, and practical functionality.
        </p>

      </div>


      <div className="projects-container">

        {projects.map((project, index) => (

          <ProjectCard
            key={index}
            project={project}
          />

        ))}

      </div>

    </section>

  );

};

export default Projects;