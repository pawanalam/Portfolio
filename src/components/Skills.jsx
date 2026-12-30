import { motion } from "framer-motion";
import {
  SiCss, SiExpress, SiGit, SiGithub, SiHtml5, SiJavascript, SiMongodb,
  SiNodedotjs, SiPostman, SiPython, SiReact, SiScikitlearn, SiBootstrap,
} from "react-icons/si";
import { FiCode, FiDatabase, FiLayers, FiTool } from "react-icons/fi";

const groups = [
  {
    title: "Frontend Development", icon: <FiLayers />,
    skills: [["HTML5", <SiHtml5 />], ["CSS3", <SiCss />], ["JavaScript", <SiJavascript />],
      ["React.js", <SiReact />], ["Bootstrap", <SiBootstrap />], ["Responsive Web Design", <FiCode />]],
  },
  {
    title: "Backend Development", icon: <FiCode />,
    skills: [["Node.js", <SiNodedotjs />], ["Express.js", <SiExpress />], ["REST APIs", <FiCode />],
      ["JWT Authentication", <FiCode />], ["Middleware", <FiLayers />], ["Backend Validation", <FiCode />]],
  },
  {
    title: "Database", icon: <FiDatabase />,
    skills: [["MongoDB", <SiMongodb />], ["Mongoose", <SiMongodb />]],
  },
  {
    title: "Development Tools", icon: <FiTool />,
    skills: [["Git", <SiGit />], ["GitHub", <SiGithub />], ["VS Code", <FiCode />], ["Postman", <SiPostman />]],
  },
  {
    title: "Additional Knowledge", icon: <FiLayers />,
    skills: [["Python", <SiPython />], ["Machine Learning", <FiLayers />], ["Scikit-learn", <SiScikitlearn />]],
  },
];

export default function Skills() {
  return (
    <section className="section section-muted section-anchor" id="skills">
      <div className="container">
        <div className="section-intro">
          <p className="eyebrow">My toolkit</p>
          <h2>Skills &amp; technologies</h2>
          <p>The tools I use to turn ideas into reliable, user-friendly experiences.</p>
        </div>
        <div className="skill-groups">
          {groups.map((group, groupIndex) => (
            <motion.article
              className="skill-group"
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: groupIndex * 0.04 }}
            >
              <h3><span className="group-icon">{group.icon}</span>{group.title}</h3>
              <div className="skill-list">
                {group.skills.map(([name, icon]) => (
                  <div className="skill-card" key={name}>
                    <span className="skill-icon" aria-hidden="true">{icon}</span>
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
