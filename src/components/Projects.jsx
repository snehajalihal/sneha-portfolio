const projects = [
  {
    number: "01", title: "RetailPulse", subtitle: "Sales & Profitability Analysis",
    description: "Analyzed 9,994 retail transactions from the Kaggle Sample Superstore dataset using MySQL, Excel and Power BI. Identified three loss-making subcategories—Tables, Bookcases and Supplies—with approximately $22.4K in combined losses. Built interactive dashboards for sales, profitability, category, regional and discount analysis.",
    technologies: ["MySQL", "Excel", "Power BI", "DAX", "Power Query"], category: "DATA ANALYTICS", github: "https://github.com/snehajalihal/RetailPulse-Analytics"
  },
  {
    number: "02", title: "FarmFinance", subtitle: "Farm Financial Management System",
    description: "Developed a full-stack application to track farm income, expenses, crop records and transactions. Used Python for data cleaning and validation, and analyzed crop-wise profitability and monthly income, expenses and net profit with visualizations.",
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "Python", "Pandas", "NumPy", "Matplotlib", "SQLAlchemy"], category: "FULL-STACK & FINANCIAL ANALYTICS", github: "https://github.com/snehajalihal/FarmFinance"
  },
  {
    number: "03", title: "Zomato Restaurant Data Analysis", subtitle: "Data Analysis Internship Project — Cognifyz",
    description: "Performed exploratory analysis of a Bengaluru restaurant dataset covering ratings, cuisines, pricing, locations and service availability. Examined online ordering and table-booking patterns, customer reviews, voting behavior and engagement in relation to ratings.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"], category: "EXPLORATORY DATA ANALYSIS", github: "https://github.com/snehajalihal/Cognifyz_Data_Analysis"
  },
  {
    number: "04", title: "Event Management System", subtitle: "Web Development Internship Project — Contriver",
    description: "Built a web application with user authentication, event registration and an admin dashboard with role-based access. Implemented SQLite database operations to manage event details and user information.",
    technologies: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"], category: "WEB DEVELOPMENT", github: "https://github.com/snehajalihal/EventManagementSystem"
  },
  {
    number: "05", title: "Zippto Night Owl Analysis", subtitle: "Food Delivery Business & Unit Economics",
    description: "End-to-end analysis of late-night food delivery performance, including transaction cleaning, night-versus-day KPIs, refunds, delivery costs, contribution margins and a free-delivery experiment. Built Excel reports and an interactive Streamlit dashboard. Night orders were 16.89% of orders since launch; night contribution was -₹25.62 per order versus ₹94.88 during the day.",
    technologies: ["Python", "Pandas", "SQL", "DuckDB", "SciPy", "Excel", "Streamlit", "Plotly"], category: "BUSINESS & EXPERIMENT ANALYTICS",
    github: "https://github.com/snehajalihal/Zippto-Night-Owl-Analysis", live: "https://zippto-night-owl-analysisgit-pvrsfvnjb4rzv4jtwqs3sk.streamlit.app/"
  },
  {
    number: "06", title: "Hiring Pipeline Performance Analysis", subtitle: "Priberry Data Analyst Work Sample",
    description: "Analyzed 1,206 job-board application records (1,200 after duplicate removal) to evaluate hiring-source performance, application completion and employer response times. Referrals generated about 10.74 hires per 100 applications; applicants completing all four steps had a 48.39% shortlist rate versus 9.28% for others.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter Notebook"], category: "PEOPLE & RECRUITMENT ANALYTICS",
    github: "https://github.com/snehajalihal/Hiring-Pipeline-Performance-Analysis"
  },
  {
    number: "07", title: "Pizza Sales Analysis", subtitle: "SQL & Power BI Dashboard",
    description: "Used SQL to clean, transform and aggregate pizza sales data, then explored product performance and sales trends through Power BI visualizations and business KPIs.",
    technologies: ["SQL", "Power BI", "Data Visualization"], category: "SALES ANALYTICS",
    github: "https://github.com/snehajalihal/Pizza-Sales-Analysis-SQL-PowerBI"
  },
  {
    number: "08", title: "AI-Based Windows System Vulnerability & Network Scanner", subtitle: "System Monitoring & Security Assessment Prototype",
    description: "Built a Windows-focused dashboard that assesses selected firewall, Microsoft Defender and Windows Update settings, displays system metrics, discovers devices from the Windows IPv4 neighbour cache and stores scan history. Includes an educational Random Forest risk-classification prototype.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "scikit-learn", "SQLite"], category: "AI & CYBERSECURITY",
    github: "https://github.com/snehajalihal/AI_AGENT_BASED"
  },
  {
    number: "09", title: "AgriVision AI", subtitle: "Plant Disease Detection & Smart Farming Assistant",
    description: "Created an AI-assisted plant health application that analyzes leaf images and returns structured potential disease assessments, symptoms and care suggestions. Includes a detection dashboard, reports, plant-care knowledge base and conversational AgriBot.",
    technologies: ["React", "TypeScript", "Vite", "Gemini API", "Recharts"], category: "GENERATIVE AI & AGRICULTURE",
    github: "https://github.com/snehajalihal/AgriVision-AI"
  },
  {
    number: "10", title: "Canteen Management System", subtitle: "Online Ordering & Administration Platform",
    description: "Developed a full-stack canteen application with customer registration, food browsing, cart and ordering workflows, order history and feedback. Admin features support food catalogue, inventory, customer and order management, authentication and real-time events.",
    technologies: ["Angular", "TypeScript", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT"], category: "FULL-STACK WEB DEVELOPMENT",
    github: "https://github.com/snehajalihal/Canteen-Management-System"
  },
  {
    number: "11", title: "Recruitment Application Analytics", subtitle: "Recruitment Data Analysis",
    description: "A recruitment analytics project focused on exploring application data and deriving insights from recruitment pipeline performance.",
    technologies: ["Analytics", "Data Analysis"], category: "RECRUITMENT ANALYTICS",
    github: "https://github.com/snehajalihal/Recruitment-Application-Analytics"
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
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">View Project ↗</a>
            {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">Live Dashboard ↗</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
export default Projects;
