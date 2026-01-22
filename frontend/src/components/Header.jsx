import "../styling/Header.css";

function Header() {
  return (
    <header className="gov-header">
      <div className="gov-container">
        <div className="gov-emblem">
          🇮🇳
        </div>

        <div className="gov-title">
          <h1>Rainwater Harvesting Assessment System</h1>
          <p>Ministry of Jal Shakti, Government of India</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
