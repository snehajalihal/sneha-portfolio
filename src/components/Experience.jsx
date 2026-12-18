function Experience() {
  return (
    <section className="section" id="experience">
      <p className="section-tag">MY JOURNEY</p>
      <h2>Professional <span>Experience</span></h2>
      <div className="timeline">
        <div className="timeline-card">
          <div className="timeline-dot"></div><span className="timeline-date">10 NOV 2026 — 10 DEC 2026</span>
          <h3>Data Analyst Intern</h3><h4>Cognifyz Technologies</h4>
          <p>Independently performed data cleaning, exploratory data analysis and visualization using Python and its data analysis libraries.</p>
          <ul>
            <li>Analyzed a Bengaluru restaurant dataset for the Zomato Restaurant Data Analysis project.</li>
            <li>Examined ratings, cuisines, pricing, locations, online ordering, table booking and customer engagement patterns.</li>
            <li>Used findings to compare service availability and restaurant performance trends.</li>
          </ul>
          <div className="experience-tags"><span>Python</span><span>Pandas</span><span>NumPy</span><span>Matplotlib</span><span>Seaborn</span></div>
        </div>
        <div className="timeline-card" style={{ marginTop: "25px" }}>
          <div className="timeline-dot"></div><span className="timeline-date">FEB 2026 — MAY 2026</span>
          <h3>Web Development & Data Science Intern</h3><h4>Contriver · Bengaluru</h4>
          <p>Worked on web development and data science internship activities, applying Python and web technologies in a practical project.</p>
          <ul>
            <li>Developed an Event Management System using Python and Flask.</li>
            <li>Implemented user authentication, event registration and an admin dashboard with role-based access.</li>
            <li>Used SQLite database operations to manage event details and user records.</li>
          </ul>
          <div className="experience-tags"><span>Python</span><span>Flask</span><span>SQLite</span><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
        </div>
      </div>
    </section>
  );
}
export default Experience;
