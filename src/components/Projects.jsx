const projects = [
  {
    number: "01", title: "RetailPulse", subtitle: "Sales & Profitability Analysis",
    description: "Analyzed 9,994 retail transactions from the Kaggle Sample Superstore dataset using MySQL, Excel and Power BI. Identified three loss-making subcategories—Tables, Bookcases and Supplies—with approximately $22.4K in combined losses. Built interactive dashboards for sales, profitability, category, regional and discount analysis.",
    technologies: ["MySQL", "Excel", "Power BI", "DAX", "Power Query"], category: "DATA ANALYTICS"
  },
  {
    number: "02", title: "FarmFinance", subtitle: "Farm Financial Management System",
    description: "Developed a full-stack application to track farm income, expenses, crop records and transactions. Used Python for data cleaning and validation, and analyzed crop-wise profitability and monthly income, expenses and net profit with visualizations.",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "Python", "Pandas", "NumPy", "Matplotlib", "SQLAlchemy"], category: "FULL-STACK & FINANCIAL ANALYTICS"
  },
  {
    number: "03", title: "Zomato Restaurant Data Analysis", subtitle: "Data Analysis Internship Project — Cognifyz",
    description: "Performed exploratory analysis of a Bengaluru restaurant dataset covering ratings, cuisines, pricing, locations and service availability. Examined online ordering and table-booking patterns, customer reviews, voting behavior and engagement in relation to ratings.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"], category: "EXPLORATORY DATA ANALYSIS"
  },
  {
    number: "04", title: "Event Management System", subtitle: "Web Development Internship Project — Contriver",
    description: "Built a web application with user authentication, event registration and an admin dashboard with role-based access. Implemented SQLite database operations to manage event details and user information.",
    technologies: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"], category: "WEB DEVELOPMENT"
  }
];
function Projects() {
  return (
    <section className="section" id="projects">
      <p className="section-tag">MY RECENT WORK</p>
      <h2>Featured <span>Projects</span></h2>
      <p className="section-subtitle">Projects demonstrating data analysis, business insights and application development.</p>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top"><span className="project-number">{project.number}</span><span className="project-category">{project.category}</span></div>
            <h3>{project.title}</h3><h4>{project.subtitle}</h4>
            <p className="project-description">{project.description}</p>
            <div className="project-tech">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
            <a href="https://github.com/snehajalihal" target="_blank" rel="noopener noreferrer" className="project-link">Explore GitHub Profile ↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Projects;
