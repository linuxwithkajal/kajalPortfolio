const Footer = () => {
  return (
    <footer className="footer">

      {/* Waves */}
      <div className="waves">
        <div className="wave wave1"></div>
        <div className="wave wave2"></div>
        <div className="wave wave3"></div>
        <div className="wave wave4"></div>
      </div>

      <div className="footer-container">
        <div className="footer-left">
          <span className="copyright">
            ©2026 Kajal Arya
          </span>

          <span className="footer-text">
            — built with React + Vite
          </span>
        </div>

        <div className="footer-right">
          <a
            href="https://linkedin.com/in/kajal-arya-88733425a"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/linuxwithkajal"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>

    </footer>
  );
};

export default Footer;