const certifications = [
  { name: "Data Analysis Internship Certificate", issuer: "Cognifyz Technologies", category: "INTERNSHIP", viewUrl: "/Sneha%20Cognifyz%20Internship.pdf" },
  { name: "Data Science Internship Certificate", issuer: "Contriver", category: "INTERNSHIP", viewUrl: "/Contriver%20Internship%20Certificate.jpg" },
  { name: "Machine Learning and Image Processing", issuer: "NASSCOM Foundation", category: "MACHINE LEARNING", viewUrl: "https://drive.google.com/file/d/1b5qmCKNs6YhvgdI1myo8MZBvQhCDfx6c/view?usp=sharing" },
  { name: "Data Science for Beginners", issuer: "Board Infinity", category: "DATA SCIENCE", viewUrl: "https://drive.google.com/file/d/1OMYmM3uiWJrDGEI5OzuyiuzBwAIPrX8s/view?usp=drivesdk" },
  { name: "Gen AI Certificate", issuer: "NASSCOM", category: "GENERATIVE AI", viewUrl: "https://drive.google.com/file/d/1PVChsIGDiLj9DAbQ7tLoatsF3ARRNZIO/view?usp=drivesdk" },
  { name: "Data Analytics Essentials", issuer: "Cisco Networking Academy", category: "DATA ANALYTICS", viewUrl: "https://drive.google.com/file/d/1qoaKuiDZVtMFo0DPcH7wEPZ_-dWWibhR/view?usp=drivesdk" },
  { name: "Data Analytics Job Simulation", issuer: "Forage (Deloitte)", category: "JOB SIMULATION", viewUrl: "https://drive.google.com/file/d/1IE8jFc75ZgIPRd_gJo14Cy6OhHkvxR7R/view?usp=drivesdk" },
  { name: "SQL (Intermediate)", issuer: "HackerRank", category: "SQL", viewUrl: "https://drive.google.com/file/d/13629CkZ6p8wcFB8lqtEEq7ZB3GhoiLel/view?usp=sharing" },
  { name: "Python (Basic)", issuer: "HackerRank", category: "PYTHON", viewUrl: "https://drive.google.com/file/d/1Xj8CWyRnjgkOaOVIJAJOj7Dz1AZOx_y4/view?usp=sharing" }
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
