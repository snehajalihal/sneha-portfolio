const skillGroups = [
  { title: "Programming", skills: ["Python", "SQL", "HTML", "CSS"] },
  { title: "Data & Analytics", skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Exploratory Data Analysis", "Data Cleaning", "Data Preprocessing", "Financial KPI Analysis", "Dashboards"] },
  { title: "BI & Reporting", skills: ["Power BI", "DAX", "Power Query", "Microsoft Excel"] },
  { title: "Databases", skills: ["MySQL", "SQLite", "SQLAlchemy"] },
  { title: "Web Development", skills: ["React.js", "Node.js", "CRUD Operations"] },
  { title: "Tools & Business Analysis", skills: ["Git", "GitHub", "VS Code", "MySQL Workbench", "Requirements Gathering", "System Analysis & Design", "Documentation"] }
];
function Skills() {
  return (
    <section className="section" id="skills">
      <p className="section-tag">WHAT I WORK WITH</p>
      <h2>Technical <span>Skills</span></h2>
      <p className="section-subtitle">Tools and techniques I use across data analysis and software projects.</p>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Skills;
