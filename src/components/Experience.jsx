import { motion } from "framer-motion";
import { FiAward, FiBookOpen, FiMonitor } from "react-icons/fi";

const experiences = [
  {
    icon: <FiMonitor />, type: "Internship", title: "Front-End Developer Internship",
    organization: "VirtuNexa",
  },
  {
    icon: <FiBookOpen />, type: "Industrial Training", title: "Web Development Training",
    organization: "One-month offline industrial training",
  },
  {
    icon: <FiAward />, type: "Training & Certification", title: "Machine Learning Internship",
    organization: "IBM",
  },
];

export default function Experience() {
  return (
    <section className="section section-muted section-anchor" id="experience">
      <div className="container">
        <div className="section-intro">
          <p className="eyebrow">Learning in practice</p>
          <h2>Internship &amp; training</h2>
          <p>Experiences and training that have supported my growth as a developer.</p>
        </div>
        <div className="experience-list">
          {experiences.map((item, index) => (
            <motion.article
              className="experience-card"
              key={item.title}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <span className="experience-icon">{item.icon}</span>
              <div><span className="experience-type">{item.type}</span><h3>{item.title}</h3><p>{item.organization}</p></div>
              <span className="experience-index">0{index + 1}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
