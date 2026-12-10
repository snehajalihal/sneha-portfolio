const projects = [
  {
    number: "01",
    title: "RetailPulse",
    subtitle: "Sales & Profitability Analysis",
    description:
      "Analyzed 9,994 retail transactions from the Kaggle Sample Superstore dataset. Used MySQL to identify loss-making subcategories with approximately $22.4K in combined losses and examined how higher discount levels related to profitability. Built interactive Power BI dashboards for sales, profit, category and regional KPIs.",
    technologies: ["MySQL", "Excel", "Power BI", "DAX", "Power Query"],
    github: "https://github.com/snehajalihal/RetailPulse-Analytics",
    category: "DATA ANALYTICS"
  },
  {
    number: "02",
    title: "Zomato Restaurant Data Analysis",
    subtitle: "Internship Project at Cognifyz",
    description:
      "Performed exploratory data analysis on a Bengaluru restaurant dataset, investigating ratings, cuisines, pricing, locations and service availability. Analyzed online ordering patterns, customer engagement, reviews and table-booking trends using Python visualization and analysis libraries.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    github: "https://github.com/snehajalihal/Cognifyz_Data_Analysis",
    category: "EXPLORATORY DATA ANALYSIS"
  },
  {
    number: "03",
    title: "FarmFinance",
    subtitle: "Farm Financial Management System",
    description:
      "Built a full-stack application to manage farm income, expenses, crop records and transactions. Integrated MySQL with Python for data cleaning and validation, and developed crop-wise profitability analysis and monthly financial visualizations to compare income, expenses and net profit.",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "Python", "Pandas", "NumPy"],
    github: "https://github.com/snehajalihal/FarmFinance",
    category: "FULL-STACK & FINANCIAL ANALYTICS"
  },
  {
    number: "04",
    title: "Event Management System",
    subtitle: "Internship Project at Contriver",
    description:
      "Developed a web-based event management platform with event browsing, participant registration and user authentication. Integrated SQLite and implemented role-based access for administrator and participant workflows. Deployed the application using PythonAnywhere.",
    technologies: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/snehajalihal/EventManagementSystem",
    category: "WEB DEVELOPMENT"
  }
];

function Projects() {
  return (
    <section className="section" id="projects">
      <p className="section-tag">MY RECENT WORK</p>
      <h2>Featured <span>Projects</span></h2>
      <p className="section-subtitle">
        Selected projects demonstrating data analysis, business insights and application development.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-category">{project.category}</span>
            </div>
            <h3>{project.title}</h3>
            <h4>{project.subtitle}</h4>
            <p className="project-description">{project.description}</p>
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
