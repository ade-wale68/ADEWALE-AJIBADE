import React, { useState } from "react";

import "../styles/Contact.css";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const { name, email, subject, message } = formData;
    const safeName = encodeURIComponent(name || "Customer");
    const safeEmail = encodeURIComponent(email || "");
    const safeSubject = encodeURIComponent(subject || "Project Inquiry");
    const safeMessage = encodeURIComponent(message || "");

    const mailtoLink = `mailto:your.email@example.com?subject=${safeSubject}&body=${safeMessage}%0A%0A---%0AName: ${safeName}%0AEmail: ${safeEmail}`;

    window.location.href = mailtoLink;

    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-shell">
        <div className="contact-header">
          <span className="eyebrow">Let’s work together</span>
          <h1>Contact Me</h1>
          <p>
            Have a project in mind or just want to say hello? Tell me a little about it and I’ll get back to you as soon as possible.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <div className="info-card">
              <h2>Get in Touch</h2>
              <div className="info-item">
                <span className="label">Email</span>
                <a href="mailto:your.email@example.com">your.email@example.com</a>
              </div>
              <div className="info-item">
                <span className="label">Phone</span>
                <a href="tel:+2340000000000">+234 000 000 0000</a>
              </div>
              <div className="info-item">
                <span className="label">Location</span>
                <p>Lagos, Nigeria</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field-row">
              <div className="input-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="email">Your Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="Website redesign"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Send Message
            </button>

            {submitted && (
              <p className="success-msg">Thank you! Your email app should open with your message.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;

