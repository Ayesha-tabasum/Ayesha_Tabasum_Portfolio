

import React from "react";
import "./Contact.css";

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const subject = form.subject.value;
    const budget = form.budget.value;
    const message = form.message.value;

    const mailtoLink = `mailto:your-email@example.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nBudget: ${budget}\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <div className="contact-page">

      {/* HERO SECTION */}

      <section className="contact-hero">

        <div className="contact-label">
          Get in touch
        </div>

        <h1>
          Let's Work
          <span> Together.</span>
        </h1>

        <div className="contact-line"></div>

        <p>
          Have a project in mind or just want to say hello?
          I'd love to hear from you. Let's create something
          meaningful together.
        </p>

      </section>


      {/* CONTACT MAIN SECTION */}

      <section className="contact-container">


        {/* LEFT SIDEBAR */}

        <div className="contact-sidebar">

          {/* EMAIL BOX */}

          <div className="contact-info-box">

            <div className="contact-icon">✉</div>

            <h3>Email Me</h3>

            <p>Let's discuss your next project.</p>

            <a href="atabasum476@gmail.com">
              your-email@example.com
            </a>

          </div>


          {/* CALL BOX */}

          <div className="contact-info-box">

            <div className="contact-icon">☎</div>

            <h3>Call Me</h3>

            <p>Available for a quick conversation.</p>

            <a href="tel: +92 329 8347157">
             +92 329 8347157
            </a>

          </div>


          {/* FOLLOW BOX */}

          <div className="contact-info-box follow-box">

            <div className="contact-icon">♡</div>

            <h3>Follow Me</h3>

            <p>Let's connect on social platforms.</p>

            <div className="contact-social-links">

              <a
                href="https://www.linkedin.com/in/ayeshatabasum123/"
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


         

        </div>


        {/* CENTER CONTACT FORM */}

        <div className="contact-form-box">

          <div className="form-heading">

            <span className="form-label">HAVE A PROJECT?</span>

            <h2>Send Me a Message</h2>

            <p>
              Fill out the form below and I'll get back to you soon.
            </p>

          </div>


          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

            </div>


            <div className="form-row">

              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="What's this about?"
                  required
                />
              </div>

              <div className="form-group">
                <label>Budget</label>

                <select name="budget" defaultValue="">
                  <option value="" disabled>
                    Select budget
                  </option>
                  <option value="Less than $100">Less than $100</option>
                  <option value="$100 - $300">$100 - $300</option>
                  <option value="$300 - $500">$300 - $500</option>
                  <option value="$500+">$500+</option>
                  <option value="Not decided yet">Not decided yet</option>
                </select>

              </div>

            </div>


            <div className="form-group message-group">

              <label>Your Message</label>

              <textarea
                name="message"
                rows="6"
                placeholder="Tell me a little about your project..."
                required
              ></textarea>

            </div>


            <button type="submit" className="contact-submit-btn">
              Send Message <span>↗</span>
            </button>

          </form>

        </div>


        {/* RIGHT SIDEBAR */}

        <div className="contact-right-sidebar">


          {/* PREFER EMAIL */}

          <div className="prefer-email-box">

            <div className="prefer-icon">✉</div>

            <h3>Prefer Email?</h3>

            <p>
              That's perfectly fine! Drop me an email anytime.
              I usually respond within a few hours.
            </p>

            <a href="mailto:your-email@example.com">
              Write an Email <span>↗</span>
            </a>

          </div>


          {/* TESTIMONIAL */}

          <div className="testimonial-box">

            <span className="testimonial-label">
              A LITTLE KINDNESS
            </span>

            <div className="testimonial-profile">

              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200"
                alt="Portrait"
              />

              <div>
                <h4>Ayesha Tabasum</h4>

                <div className="testimonial-stars">
                  ★★★★★
                </div>
              </div>

            </div>

            <div className="quote-mark">“</div>

            <p className="testimonial-quote">
              Great things are created when creativity meets
              purpose. Every project is an opportunity to learn,
              grow and make something meaningful.
            </p>

            <div className="testimonial-bottom-line"></div>

          </div>


        </div>

      </section>

    </div>
  );
}

export default Contact;