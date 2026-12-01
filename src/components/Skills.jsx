
const skillGroups = [
  {
    title: "Programming Languages",
    skills: ["Python", "SQL", "JavaScript", "TypeScript", "PowerShell"]
  },
  {
    title: "Data Analysis",
    skills: ["Pandas", "NumPy", "Matplotlib", "EDA", "Data Cleaning"]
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
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "VS Code", "MySQL Workbench", "Nmap"]
  },
  {
    title: "Business Analysis",
    skills: ["Requirements Gathering", "System Analysis", "Documentation"]
  }
];

function Skills() {
  return (
    <section className="section" id="skills">
      <p className="section-tag">WHAT I WORK WITH</p>
      <h2>Technical <span>Skills</span></h2>
      <p className="section-subtitle">
        Technologies and tools I've worked with.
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
