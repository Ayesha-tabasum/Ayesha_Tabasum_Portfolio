

import React from "react";
import {
  UserRound,
  Code2,
  MapPin,
  Mail,
  Heart,
  Sparkles,
  Globe,
  Palette,
  Smartphone,
  Database,
  Monitor,
  Layers,
  LayoutDashboard,
  Laptop,
  Server,
  GitBranch
} from "lucide-react";

import "./About.css";

const skills = [
  { name: "HTML", percent: 95, icon: Globe },
  { name: "CSS", percent: 90, icon: Palette },
  { name: "JavaScript", percent: 85, icon: Code2 },
  { name: "React", percent: 85, icon: Layers },
  { name: "Node.js", percent: 80, icon: Server },
  { name: "MongoDB", percent: 80, icon: Database }
];

const services = [
  {
    icon: Monitor,
    title: "Web Development",
    description:
      "Building modern, responsive and functional websites with clean and maintainable code."
  },
  {
    icon: Palette,
    title: "UI Design",
    description:
      "Creating clean, attractive and user-friendly interfaces with attention to every detail."
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Developing websites that look beautiful and work smoothly on all screen sizes."
  },
  {
    icon: Laptop,
    title: "Full Stack Development",
    description:
      "Developing complete web applications by connecting frontend, backend and databases."
  }
];

const About = () => {
  return (
    <main className="about-page">

      {/* INTRODUCTION */}

      <section className="about-intro">

        <span className="about-label">
          GET TO KNOW ME
        </span>

        <h1>
          A Little About <span>Me</span>
        </h1>

        <p>
          Hello! I'm Ayesha Tabasum, a passionate Full Stack Developer
          and Computer Science student who enjoys turning creative
          ideas into meaningful digital experiences. I love building
          modern, responsive and user-friendly websites that combine
          beautiful designs with smooth functionality. My journey in
          web development has allowed me to explore both frontend and
          backend technologies, from designing interactive interfaces
          to developing server-side applications and working with
          databases. I enjoy solving problems, learning new
          technologies and continuously improving my development
          skills. For me, web development is not just about writing
          code; it's about creating experiences that are useful,
          engaging and enjoyable for people.
        </p>

      </section>


      {/* ABOUT MAIN CARD */}

      <section className="about-main-card">

        {/* LEFT IMAGE */}

        <div className="about-photo">

          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900"
            alt="Creative workspace"
          />

          <div className="photo-caption">
            <Sparkles size={18} />
            <span>Creating With Passion</span>
          </div>

        </div>


        {/* RIGHT CONTENT */}

        <div className="about-details">

          <span className="about-small-label">
            WHO I AM
          </span>

          <h2>
            I Design With Heart,
            <span> Purpose & A Little Spark.</span>
          </h2>

          <p className="about-details-text">
            I believe every great website starts with a thoughtful
            idea and a creative approach. I focus on combining
            functionality, simplicity and visual appeal to create
            digital experiences that make a difference.
          </p>


          {/* INFORMATION GRID */}

          <div className="personal-info-grid">

            <div className="info-item">
              <div className="info-icon">
                <UserRound />
              </div>

              <div>
                <span>Name</span>
                <h4>Ayesha Tabasum</h4>
              </div>
            </div>


            <div className="info-item">
              <div className="info-icon">
                <Code2 />
              </div>

              <div>
                <span>Role</span>
                <h4>Full Stack Developer</h4>
              </div>
            </div>


            <div className="info-item">
              <div className="info-icon">
                <MapPin />
              </div>

              <div>
                <span>Location</span>
                <h4>Chichawatni</h4>
              </div>
            </div>


            <div className="info-item">
              <div className="info-icon">
                <Mail />
              </div>

              <div>
                <span>Email</span>
                <h4 className="email-text">
                  atabasum476@gmail.com
                </h4>
              </div>
            </div>

          </div>


          {/* QUOTE */}

          <div className="about-quote">
            <span className="quote-mark">“</span>

            <p>
              Great things are built with
              <strong> creativity, passion </strong>
              and the courage to turn ideas into reality.
            </p>

            <Heart size={19} className="quote-heart" />
          </div>

        </div>

      </section>


      {/* BOTTOM TWO BOXES */}

      <section className="about-bottom-grid">


        {/* MY SKILLS */}

        <div className="skills-box">

          <div className="box-heading">
            <span>MY EXPERTISE</span>
            <h2>My <span>Skills</span></h2>

            <p>
              Technologies and tools I use to bring ideas to life.
            </p>
          </div>


          <div className="skills-grid">

            {skills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <div className="skill-item" key={index}>

                  <div
                    className="skill-circle"
                    style={{
                      "--progress": `${skill.percent}%`
                    }}
                  >

                    <div className="skill-circle-inner">
                      <Icon size={25} />
                      <strong>{skill.percent}%</strong>
                    </div>

                  </div>

                  <h4>{skill.name}</h4>

                </div>
              );
            })}

          </div>

        </div>


        {/* WHAT I DO */}

        <div className="what-i-do-box">

          <div className="box-heading">
            <span>HOW I CAN HELP</span>
            <h2>What I <span>Do</span></h2>

            <p>
              Turning concepts into beautiful and functional
              digital solutions.
            </p>
          </div>


          <div className="services-list">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div className="service-item" key={index}>

                  <div className="service-icon">
                    <Icon size={23} />
                  </div>

                  <div className="service-content">
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </section>

    </main>
  );
};

export default About;
