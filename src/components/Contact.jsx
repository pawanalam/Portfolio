import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiMail, FiMapPin, FiSend } from "react-icons/fi";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(form.get("subject"));
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`,
    );
    setSubmitted(true);
    window.location.href = `mailto:alampawan30@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="section section-anchor contact-section" id="contact">
      <div className="container contact-grid">
        <motion.div
          className="contact-copy"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow">Let&apos;s connect</p>
          <h2>Have a role or project in mind?</h2>
          <p className="contact-lede">I&apos;m looking for MERN Stack Developer internship opportunities and would be glad to hear from you.</p>
          <a className="contact-detail" href="mailto:alampawan30@gmail.com"><span><FiMail /></span>alampawan30@gmail.com<FiArrowUpRight className="detail-arrow" /></a>
          <a className="contact-detail" href="https://www.linkedin.com/in/pawan-alam-0b5363293" target="_blank" rel="noreferrer"><span><FiArrowUpRight /></span>Connect on LinkedIn<FiArrowUpRight className="detail-arrow" /></a>
          <div className="contact-location"><FiMapPin /> Mumbai, Maharashtra, India</div>
        </motion.div>
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="form-row">
            <label>Full Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
            <label>Email Address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
          </div>
          <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" required /></label>
          <label>Message<textarea name="message" rows="5" placeholder="Write your message..." required /></label>
          <button className="button button-primary send-button" type="submit">Send Message <FiSend /></button>
          <p className="form-note" aria-live="polite">
            {submitted
              ? "Your email app should open with the message ready to send. If it doesn't, email me directly."
              : "This frontend-only form opens your email app—no message is sent to a server."}
          </p>
        </motion.form>
      </div>
    </section>
  );
}
