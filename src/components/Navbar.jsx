
function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Sneha J<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#certifications">Certifications</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="nav-socials">
        <a
          href="https://github.com/snehajalihal"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/sneha-jalihal-bbba7031a"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
