
import React from "react";

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">

      <div className="project-image">
        <img src={project.image} alt={project.title} />

        <div className="image-overlay">
          <a href={project.live} target="_blank" rel="noreferrer">
            View Live Website ↗
          </a>
        </div>
      </div>

      <div className="project-info">

        <div className="project-tags">
          {project.tags.map((tag, index) => (
            <span key={index}>{tag}</span>
          ))}
        </div>

        <h2>{project.title}</h2>

        <p>{project.description}</p>

        <div className="project-buttons">

          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="live-btn"
          >
            Live Demo ↗
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="github-btn"
          >
            GitHub ↗
          </a>

        </div>

      </div>

    </div>
  );
};

export default ProjectCard;