
const projects = [
  {
    number: "01",
    title: "FarmFinance",
    subtitle: "Farm Financial Management System",
    description:
      "A full-stack application for managing crop records, income, expenses and financial transactions. Integrated Python-based exploratory data analysis to validate records, identify missing values and calculate financial KPIs.",
    technologies: [
      "Python", "SQL", "Pandas", "NumPy",
      "MySQL", "React.js", "Node.js", "Express.js"
    ],
    github: "https://github.com/snehajalihal/FarmFinance",
    category: "FULL-STACK DEVELOPMENT"
  },
  {
    number: "02",
    title: "Event Management System",
    subtitle: "Internship Project at Contriver",
    description:
      "Developed a web-based event management application featuring user authentication, event browsing, event registration and role-based administrative functionality. Integrated SQLite and deployed the application using PythonAnywhere.",
    technologies: [
      "Python", "Flask", "SQLite",
      "HTML", "CSS", "JavaScript"
    ],
    github: "https://github.com/snehajalihal/EventManagementSystem",
    category: "WEB DEVELOPMENT"
  },
  {
    number: "03",
    title: "AI Agent-Based Windows Scanner",
    subtitle: "System Vulnerability & Network Scanner",
    description:
      "Developed a hybrid intelligent system combining rule-based expert logic and machine learning to assess Windows system vulnerabilities and classify security status into Safe, Moderate and Critical levels.",
    technologies: [
      "Python", "PowerShell", "Nmap",
      "React.js", "TypeScript", "FastAPI"
    ],
    github: "https://github.com/snehajalihal/AI_AGENT_BASED",
    category: "AI & CYBERSECURITY"
  }
];

function Projects() {
  return (
    <section className="section" id="projects">
      <p className="section-tag">MY RECENT WORK</p>

      <h2>
        Featured <span>Projects</span>
      </h2>

      <p className="section-subtitle">
        A selection of projects where I've applied my
        technical knowledge to build practical solutions.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-category">
                {project.category}
              </span>
            </div>

            <h3>{project.title}</h3>

            <h4>{project.subtitle}</h4>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project on GitHub ↗
            </a>

          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
