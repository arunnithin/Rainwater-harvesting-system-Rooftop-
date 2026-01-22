import "../styling/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <p>© 2025 Ministry of Jal Shakti, Government of India</p>
          <p>Developed for Jal Shakti Hackathon 2025</p>
        </div>

        <div className="footer-right">
          <p>Contact: info@jalshakti.gov.in</p>
          <p>Follow us on: 
            <a href="https://twitter.com/JalShaktiG" target="_blank" rel="noopener noreferrer"> Twitter </a> | 
            <a href="https://facebook.com/JalShaktiG" target="_blank" rel="noopener noreferrer"> Facebook </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
