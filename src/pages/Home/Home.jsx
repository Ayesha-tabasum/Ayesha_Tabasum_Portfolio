import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <section className="home-section" id="home">

      <div className="home-content">

        <div className="availability">
          <span className="status-dot"></span>
          Available for Freelance
        </div>

        <h1 className="home-heading">
          HELLO, I'M A
          <span className="developer-text">
            WEB DEVELOPER
            <span className="heading-underline"></span>
          </span>
        </h1>

        <p className="home-description">
          I'm a passionate Web Developer with 1 year of hands-on
          experience, specializing in building modern, responsive,
          and user-friendly websites. I transform creative ideas
          into functional digital experiences through clean code,
          thoughtful UI design, and modern web technologies.
          My focus is on creating websites that not only look
          beautiful but also deliver smooth and meaningful
          user experiences.
        </p>

        <div className="home-buttons">
          <a href="/projects" className="primary-btn">
            View My Work <span>↗</span>
          </a>

          <a
            href="/Ayesha_Tabasum_CV.pdf"
            download
            className="secondary-btn"
          >
            Download CV <span>↓</span>
          </a>
        </div>

        <div className="home-socials">

          <a
            href="https://www.linkedin.com/in/ayeshatabasum123"
            target="_blank"
            rel="noreferrer"
          >
            <span>in</span> LinkedIn
          </a>

          <a
            href="https://github.com/Ayesha-tabasum"
            target="_blank"
            rel="noreferrer"
          >
            <span>⌘</span> GitHub
          </a>

          <a
            href="https://www.netlify.com/"
            target="_blank"
            rel="noreferrer"
          >
            <span>◆</span> Netlify
          </a>

        </div>

      </div>

      <div className="home-image-container">

        <div className="image-glow"></div>

        <div className="image-frame">
          <img
            src="/pic/coding-girl.png"
            alt="Developer portrait"
          />
        </div>

        <div className="image-decoration decoration-one"></div>
        <div className="image-decoration decoration-two"></div>

        <div className="floating-label">
          <span>✦</span> Creative Developer
        </div>

      </div>

    </section>
  );
};

export default Home;