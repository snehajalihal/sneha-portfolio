
function Experience() {
  return (
    <section className="section" id="experience">
      <p className="section-tag">MY JOURNEY</p>

      <h2>Professional <span>Experience</span></h2>

      <div className="timeline">
        <div className="timeline-card">
          <div className="timeline-dot"></div>

          <span className="timeline-date">
            FEB 2026 — MAY 2026
          </span>

          <h3>Data Science Intern</h3>

          <h4>Contriver · Bengaluru, Karnataka</h4>

          <p>
            Completed a four-month Data Science internship,
            applying Python, standard machine learning libraries
            and deep learning concepts to practical data tasks.
          </p>

          <ul>
            <li>
              Developed an Event Management System as the
              internship project.
            </li>
            <li>
              Worked on requirements gathering, backend
              development, database integration and testing.
            </li>
            <li>
              Implemented authentication and role-based
              administrative functionality.
            </li>
            <li>
              Deployed the application using PythonAnywhere.
            </li>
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
