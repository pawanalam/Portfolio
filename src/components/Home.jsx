import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDownRight, FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Home() {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <section className="hero section-anchor" id="home">
      <div className="hero-grid container">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.11 } } }}
        >
          <motion.p className="eyebrow" variants={fadeUp}>
            <span className="status-dot" /> Available for internship opportunities
          </motion.p>
          <motion.h1 variants={fadeUp}>
            Hello, I&apos;m <span className="gradient-text">Pawan Alam</span>
          </motion.h1>
          <motion.h2 variants={fadeUp}>MERN Stack Developer</motion.h2>
          <motion.p className="hero-description" variants={fadeUp}>
            Building responsive and dynamic web applications with modern web technologies.
          </motion.p>
          <motion.div className="hero-actions" variants={fadeUp}>
            <a className="button button-primary" href="#projects">
              View My Projects <FiArrowUpRight aria-hidden="true" />
            </a>
            <a
              className="button button-secondary"
              href="/resume/Pawan_Alam_MERN_Developer_Resume.pdf"
              download="Pawan_Alam_MERN_Developer_Resume.pdf"
            >
              <FiArrowDownRight aria-hidden="true" /> Download Resume
            </a>
            <a className="button button-quiet" href="#contact">Contact Me</a>
          </motion.div>
          <motion.div className="hero-socials" variants={fadeUp}>
            <a
              href="https://www.linkedin.com/in/pawan-alam-0b5363293"
              target="_blank"
              rel="noreferrer"
              aria-label="Pawan Alam on LinkedIn"
            ><FiLinkedin /></a>
            <a
              href="https://github.com/pawanalam"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile placeholder"
              title="Replace your-github-username with your GitHub username"
            ><FiGithub /></a>
            <span className="social-divider" />
            <a className="email-link" href="mailto:alampawan30@gmail.com">alampawan30@gmail.com</a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="portrait-glow" />
          <div className="portrait-frame">
            {!imageUnavailable ? (
              <img
                src="/images/profile.png"
                alt="Pawan Alam"
                onError={() => setImageUnavailable(true)}
              />
            ) : (
              <div className="portrait-placeholder" aria-label="Profile photo will be added here">
                <span>PA</span>
                <small>Add your photo at<br />public/images/profile.jpg</small>
              </div>
            )}
          </div>
          <div className="floating-card">
            <span className="floating-card-icon"><FiArrowUpRight /></span>
            <span><strong>Building for the web</strong><small>One project at a time</small></span>
          </div>
          <span className="hero-orbit orbit-one" />
          <span className="hero-orbit orbit-two" />
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
    </section>
  );
}
