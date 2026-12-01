
function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-logo">
        Sneha J<span>.</span>
      </a>

      <p>
        Building, learning and growing — one project at a time.
      </p>

      <p className="copyright">
        © {new Date().getFullYear()} Sneha J. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
