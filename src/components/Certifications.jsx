const certifications = [
  {
    name: "Data Analysis Internship Certificate",
    issuer: "Cognifyz IT Solutions Pvt. Ltd.",
    category: "INTERNSHIP",
    file: "/certificates/cognifyz-internship.pdf"
  },
  {
    name: "Data Science & Web Development Internship Certificate",
    issuer: "Contriver",
    category: "INTERNSHIP",
    file: "/certificates/contriver-internship.webp"
  },
  {
    name: "Exploring Data",
    issuer: "IBM",
    category: "DATA ANALYTICS"
  },
  {
    name: "Introduction to Generative AI",
    issuer: "Google",
    category: "GENERATIVE AI"
  },
  {
    name: "Claude Code in Action",
    issuer: "Claude Academy",
    category: "AI DEVELOPMENT"
  },
  {
    name: "Introduction to Model Context Protocol",
    issuer: "Claude Academy",
    category: "AI TECHNOLOGY"
  }
];

function Certifications() {
  return (
    <section className="section" id="certifications">
      <p className="section-tag">CONTINUOUS LEARNING</p>
      <h2>Certifications & <span>Learning</span></h2>
      <div className="certifications-grid">
        {certifications.map((cert) => (
          <div className="cert-card" key={cert.name}>
            <div className="cert-icon">✦</div>
            <span className="cert-category">{cert.category}</span>
            <h3>{cert.name}</h3>
            <p>{cert.issuer}</p>
            {cert.file && (
              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Certificate ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
