const skillGroups = [
  {
    title: "Programming & Query Languages",
    skills: ["Python", "SQL", "JavaScript", "TypeScript"]
  },
  {
    title: "Data Analysis & Visualization",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA", "Data Cleaning", "Statistical Analysis", "Trend Analysis"]
  },
  {
    title: "BI & Reporting",
    skills: ["Power BI", "DAX", "Power Query", "Microsoft Excel", "KPI Reporting", "Financial KPI Analysis"]
  },
  {
    title: "Databases",
    skills: ["MySQL", "SQLite", "SQLAlchemy"]
  },
  {
    title: "Frameworks & Development",
    skills: ["React.js", "Node.js", "Express.js", "Flask", "FastAPI"]
  },
  {
    title: "Tools & Business Analysis",
    skills: ["Git", "GitHub", "VS Code", "MySQL Workbench", "Requirements Gathering", "System Analysis", "Documentation"]
  }
];

function Skills() {
  return (
    <section className="section" id="skills">
      <p className="section-tag">WHAT I WORK WITH</p>
      <h2>Technical <span>Skills</span></h2>
      <p className="section-subtitle">
        Tools and techniques used across my data analysis and software projects.
      </p>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
