import { motion } from "framer-motion";
import { FiArrowUpRight, FiExternalLink, FiGithub } from "react-icons/fi";

const projects = [
  {
    number: "01", category: "Full-stack application", title: "MERN Stack E-Commerce Products Selling Website",
    description: "Developed a MERN Stack E-Commerce Website with user registration and login functionality, implementing secure authentication using JWT tokens to identify logged-in users and protect restricted routes. Integrated MongoDB to store and manage user and product information. Implemented dynamic product pages to display product-specific details based on user selection. Developed an Admin Panel allowing sellers to add and update product information. Created a User Profile section where users can view their personal account information. Restricted product purchasing functionality to authenticated users.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "JWT"],
    github: "https://github.com/pawanalam/E-Commere_Product_Project",
    // demo: "https://github.com/pawanalam/E-Commere_Product_Project",
  },
  {
    number: "02", category: "Full-stack application", title: "MERN Stack User Authentication & Management System",
    description: "Developed a MERN Stack User Authentication and Management System with user registration and login functionality. Implemented password restrictions and form validation during registration to ensure valid user information. Integrated MongoDB to store and manage user data and verify login credentials. Created a personalized dashboard where users can view their name and email address. Implemented profile management functionality allowing users to update their name and email or delete their account information. Designed a responsive interface with React.js and integrated backend operations using Node.js and Express.js.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB","JavaScript"],
    github: "https://github.com/pawanalam/Authentication_MernStack_project",
    // demo: "https://github.com/pawanalam/Authentication_MernStack_project",
  },
  {
    number: "03", category: "Freelance · html, css, javascript", title: "Lonavala Villa Website",
    description: "Developed a responsive frontend website for a Lonavala Villa as a freelance client project. Designed an attractive user interface to showcase villa information and provide visitors with an easy browsing experience. Deployed the website online.",
    technologies: ["HTML", "CSS", "JavaScript","Boostrap"],
    github: "https://github.com/pawanalam/Vogue_Villa_Lonavala_frontend",
    demo: "https://lonavala-villa.netlify.app/",
  },
  {
    number: "04", category: "Frontend using react.js", title: "task managment system",
    description: "Developed a React.js-based Task Management System with user registration and login functionality, storing user details in browser Local Storage. Implemented three main features: Text-to-Task conversion, Daily Task Management, and Notes Management. Users can add, delete and mark daily tasks as completed, with an Undo option to restore completed tasks. The Notes section allows users to add a subject and save related notes. Integrated Local Storage to persist user details, tasks and notes even after refreshing the page. Designed a responsive and interactive frontend to simplify daily task organization and management.",
    technologies: ["react.js", "JavaScript", "Routing", "ChatGpt"],
    github: "https://github.com/pawanalam/React_Task_Management",
    demo: "https://task-management-api-1jkc.onrender.com/",
  },
  {
    number: "05", category: "Machine learning", title: "Heart Failure Risk Prediction",
    description: "Developed a machine learning project to predict heart disease risk using a dataset. Performed data preprocessing, exploratory data analysis, feature encoding and model training using different machine learning algorithms.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    github: "https://github.com/pawanalam/heart_prediction_risk",
    demo: "https://heartpredictionrisk-tbgdphgj5rkg9zfrnzz8dz.streamlit.app/",
  },
];

export default function Projects() {
  return (
    <section className="section section-anchor" id="projects">
      <div className="container projects-container">
        <div className="section-intro section-intro-row">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Projects I&apos;ve built</h2>
          </div>
          <p>A few hands-on projects where I put my skills into practice.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
            >
              <div className="project-topline">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-skills">
                <span className="project-skills-label">Skills used</span>
                <div className="project-tags">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>
              <div className="project-links">
                <a className="project-button project-button-secondary" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>
                  <FiGithub /> GitHub <FiArrowUpRight className="link-arrow" />
                </a>
                {project.demo ? (
                  <a className="project-button project-button-primary" href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open live demo of ${project.title}`}>
                    <FiExternalLink /> Demo <FiArrowUpRight className="link-arrow" />
                  </a>
                ) : (
                  <span className="link-placeholder">Demo coming soon</span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
