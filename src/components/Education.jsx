
const education = [
  {
    degree: "B.E. — Computer Science Engineering",
    institution: "RYM Engineering College, Ballari",
    score: "CGPA: 7.83",
    year: "2026"
  },
  {
    degree: "PU College — Science (PCMB)",
    institution: "Independent PU College, Ballari",
    score: "63.33%",
    year: "2022"
  },
  {
    degree: "SSLC",
    institution: "St. Philomena's High School, Ballari",
    score: "70.04%",
    year: "2020"
  }
];

function Education() {
  return (
    <section className="section" id="education">
      <p className="section-tag">ACADEMIC BACKGROUND</p>

      <h2>My <span>Education</span></h2>

      <div className="education-grid">
        {education.map((item) => (
          <div className="education-card" key={item.degree}>
            <span className="education-year">{item.year}</span>

            <h3>{item.degree}</h3>

            <p>{item.institution}</p>

            <strong>{item.score}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
