import { useEffect, useState } from "react";
import { FiArrowUp, FiGithub, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#home">PA<span>.</span></a>
        <p>Designed &amp; built by Pawan Alam</p>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/pawan-alam-0b5363293" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href="https://github.com/your-github-username" target="_blank" rel="noreferrer" aria-label="GitHub profile placeholder"><FiGithub /></a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Pawan Alam</span>
      </div>
      {showTop && (
        <a className="back-to-top" href="#home" aria-label="Back to top"><FiArrowUp /></a>
      )}
    </footer>
  );
}
