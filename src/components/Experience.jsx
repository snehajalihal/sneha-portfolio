function Experience() {
  return (
    <section className="section" id="experience">
      <p className="section-tag">MY JOURNEY</p>
      <h2>Professional <span>Experience</span></h2>

      <div className="timeline">
        <div className="timeline-card">
          <div className="timeline-dot"></div>
          <span className="timeline-date">NOV 2026 — DEC 2026</span>
          <h3>Data Analysis Intern</h3>
          <h4>Cognifyz Technologies</h4>
          <p>
            Completed hands-on data analysis tasks using Python,
            Pandas, NumPy and Matplotlib, applying exploratory data
            analysis and statistical techniques.
          </p>
          <ul>
            <li>Analyzed restaurant data through a Zomato restaurant analysis project.</li>
            <li>Investigated customer ratings, pricing, cuisines and online ordering patterns.</li>
          </ul>
          <div className="experience-tags">
            <span>Python</span>
            <span>Pandas</span>
            <span>NumPy</span>
            <span>Matplotlib</span>
          </div>
        </div>

        <div className="timeline-card" style={{ marginTop: "25px" }}>
          <div className="timeline-dot"></div>
          <span className="timeline-date">FEB 2026 — MAY 2026</span>
          <h3>Data Science Intern</h3>
          <h4>Contriver · Bengaluru, Karnataka</h4>
          <p>
            Applied Python and machine learning fundamentals to
            practical data science tasks and worked with machine
            learning libraries and deep learning concepts.
          </p>
          <ul>
            <li>Developed an Event Management System as an internship project.</li>
            <li>Worked on requirements gathering, backend development and database integration.</li>
            <li>Implemented authentication and role-based administrator and participant workflows.</li>
            <li>Deployed the application using PythonAnywhere.</li>
          </ul>
          <div className="experience-tags">
            <span>Python</span>
            <span>Flask</span>
            <span>SQLite</span>
            <span>Machine Learning</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
