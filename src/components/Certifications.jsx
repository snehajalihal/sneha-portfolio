const certifications = [
  { name: "Data Analysis Internship Certificate", issuer: "Cognifyz Technologies", category: "INTERNSHIP", viewUrl: "/Sneha%20Cognifyz%20Internship.pdf" },
  { name: "Data Science Internship Certificate", issuer: "Contriver", category: "INTERNSHIP", viewUrl: "/Contriver%20Internship%20Certificate.jpg" },
  { name: "Data Science for Beginners", issuer: "Board Infinity", category: "DATA SCIENCE" },
  { name: "Gen AI Certificate", issuer: "NASSCOM", category: "GENERATIVE AI" },
  { name: "Data Analytics Essentials", issuer: "Cisco Networking Academy", category: "DATA ANALYTICS" },
  { name: "Data Analytics Job Simulation", issuer: "Deloitte", category: "JOB SIMULATION" },
  { name: "SQL (Intermediate)", issuer: "HackerRank", category: "SQL" },
  { name: "Python (Basic)", issuer: "HackerRank", category: "PYTHON" }
];
function Certifications() {
  return (
    <section className="section" id="certifications">
      <p className="section-tag">CONTINUOUS LEARNING</p>
      <h2>Certifications & <span>Learning</span></h2>
      <div className="certifications-grid">
        {certifications.map((cert) => (
          <article className="cert-card" key={cert.name}>
            <div className="cert-icon">✦</div><span className="cert-category">{cert.category}</span>
            <h3>{cert.name}</h3><p>{cert.issuer}</p>
            {cert.viewUrl && <a className="cert-view-link" href={cert.viewUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${cert.name}`}>View Certificate ↗</a>}
          </article>
        ))}
      </div>
    </section>
  );
}
export default Certifications;
