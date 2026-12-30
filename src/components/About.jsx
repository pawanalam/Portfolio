import { motion } from "framer-motion";
import { FiArrowDown, FiMapPin } from "react-icons/fi";

export default function About() {
  return (
    <section className="section section-anchor" id="about">
      <div className="container about-grid">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow">A little about me</p>
          <h2>Curious by nature.<br /><span className="gradient-text">Developer by choice.</span></h2>
          <div className="about-location"><FiMapPin /> Mumbai, Maharashtra, India</div>
        </motion.div>
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p>
            I am a passionate MERN Stack Developer and Computer Engineering student with
            hands-on experience in developing responsive and dynamic web applications. I have
            practical knowledge of frontend and backend technologies, including React.js,
            JavaScript, Node.js, Express.js and MongoDB.
          </p>
          <p>
            I enjoy building real-world projects, implementing user authentication, developing
            REST APIs, managing databases and creating user-friendly interfaces. I am continuously
            improving my development skills and looking for MERN Stack Developer internship
            opportunities where I can contribute and grow as a developer.
          </p>
          <div className="about-facts">
            <div><span>Education</span><strong>BE Computer Engineering Student</strong></div>
            <div><span>College</span><strong>Konkan Gyanpith College of Engineering</strong></div>
            <div><span>Graduation</span><strong>Expected 2027</strong></div>
          </div>
          <a
            className="button button-primary"
            href="/resume/Pawan_Alam_MERN_Developer_Resume.pdf"
            download="Pawan_Alam_MERN_Developer_Resume.pdf"
          >
            <FiArrowDown aria-hidden="true" /> Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
