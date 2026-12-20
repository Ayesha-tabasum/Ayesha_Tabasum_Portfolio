import React from "react";
import "./Skills.css";

const skillCategories = [
  {
    title: "Frontend",
    icon: "💻",
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
      "JWT",
      "MongoDB",
    ],
  },
  {
    title: "Tools",
    icon: "🛠️",
    skills: [
      "VS Code",
      "Git",
      "GitHub",
      "Postman",
      "Netlify",
      "Antigravity",
    ],
  },
];

const softSkills = [
  "Problem Solving",
  "Teamwork",
  "Communication",
  "Time Management",
  "Adaptability",
  "Creativity",
];

const learningSkills = [
  "AI Integration",
  "Docker",
  "Redis",
  "AWS",
];

function Skills() {
  return (
    <div className="skills-page">

      {/* Hero Section */}
      <section className="skills-hero">
        <span className="skills-small-heading">WHAT I KNOW</span>
        <h1>
          My <span>Skills</span>
        </h1>
        <div className="skills-underline"></div>
        <p>
          Technologies and tools I use to turn ideas into
          functional and beautiful digital experiences.
        </p>
      </section>

      {/* Main Skill Categories */}
      <section className="skills-categories">

        {skillCategories.map((category, index) => (
          <div className="skill-category-box" key={index}>

            <div className="category-heading">
              <span className="category-icon">{category.icon}</span>
              <h2>{category.title}</h2>
            </div>

            <div className="category-divider"></div>

            <ul className="category-skill-list">
              {category.skills.map((skill, skillIndex) => (
                <li key={skillIndex}>
                  <span className="skill-check">✓</span>
                  {skill}
                </li>
              ))}
            </ul>

          </div>
        ))}

      </section>

      {/* Soft Skills */}
      <section className="soft-skills-section">
        <div className="section-heading">
          <span>BEYOND TECHNICAL</span>
          <h2>Soft Skills</h2>
          <p>Skills that help me grow and work better with others.</p>
        </div>

        <div className="soft-skills-list">
          {softSkills.map((skill, index) => (
            <div className="soft-skill-item" key={index}>
              <span>✦</span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Currently Learning */}
      <section className="learning-section">
        <div className="learning-content">
          <span className="learning-label">GROWING EVERY DAY</span>
          <h2>Currently Learning</h2>
          <p>
            Exploring new technologies and continuously improving
            my development skills.
          </p>

          <div className="learning-tags">
            {learningSkills.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

     

        
     

    </div>
  );
}

export default Skills;