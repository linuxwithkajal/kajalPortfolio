import { FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/contact",
        formData
      );

      alert(res.data.message);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      console.log(error);
      alert("Failed to send message");
    }
  };

  return (
    <section id="contact" className="contact-section">

      <div className="contact-left">

        <h1>Let's Work Together</h1>

        <p>
          Whether you have a cloud infrastructure challenge,
          want to collaborate on a DevOps project,
          or just want to say hello — my inbox is always open.
        </p>

        <div className="contact-card">
          <FaEnvelope className="contact-icon" />
          <div>
            <span>Email</span>
            <h4>missarya1106@gmail.com</h4>
          </div>
        </div>

        <div className="contact-card">
          <FaMapMarkerAlt className="contact-icon" />
          <div>
            <span>Location</span>
            <h4>India</h4>
          </div>
        </div>

        <div className="contact-card">
  <FaLinkedin className="contact-icon" />
  <div>
    <span>LinkedIn</span>
    <h4>
      <a
        href="https://www.linkedin.com/in/kajal-arya-88733425a"
        target="_blank"
        rel="noopener noreferrer"
      >
        Kajal Arya
      </a>
    </h4>
  </div>
</div>

        <div className="contact-card">
  <FaGithub className="contact-icon" />
  <div>
    <span>GitHub</span>
    <h4>
      <a
        href="https://github.com/linuxwithkajal"
        target="_blank"
        rel="noopener noreferrer"
      >
        yourgithub
      </a>
    </h4>
  </div>
</div>
      </div>

      <div className="contact-right">

        <h2>Send a Message</h2>

        <form onSubmit={handleSubmit}>

          <div className="input-row">

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />

          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Tell me about your project..."
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit">
            Send Message →
          </button>

        </form>

      </div>

    </section>
  );
};

export default Contact;