import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        "service_t7y7jgg",
        "template_j7e0jdf",
        form.current,
        "RlNXHbjSJW8NMmQE0"
      )
      .then(
        () => {
          setStatus("Message sent successfully ✅");
          setLoading(false);
          form.current.reset();
        },
        () => {
          setStatus("Failed to send message ❌");
          setLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Contact Me</h2>

      <div className="contact-container">
        <form ref={form} onSubmit={sendEmail} className="contact-form">

          <div className="input-group">
            <label>Name</label>
            <input type="text" name="user_name" required />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input type="email" name="user_email" required />
          </div>

          <div className="input-group">
            <label>Message</label>
            <textarea name="message" rows="5" required />
          </div>

          <button type="submit" className="contact-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && <p className="status-message">{status}</p>}

        </form>
      </div>
    </section>
  );
}

export default Contact;
