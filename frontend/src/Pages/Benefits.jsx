import "../styling/Benefits.css";

function Benefits() {
  return (
    <main className="benefits-container">
      <h2>Benefits of Rainwater Harvesting</h2>

      <div className="benefits-grid">
        <div className="benefit-card">
          <h3>Water Conservation</h3>
          <p>
            Reduces dependency on groundwater and preserves natural water
            resources.
          </p>
        </div>

        <div className="benefit-card">
          <h3>Cost Savings</h3>
          <p>
            Lowers water bills by utilizing harvested rainwater for daily needs.
          </p>
        </div>

        <div className="benefit-card">
          <h3>Flood Mitigation</h3>
          <p>
            Minimizes urban flooding by managing rooftop runoff efficiently.
          </p>
        </div>

        <div className="benefit-card">
          <h3>Environmental Impact</h3>
          <p>
            Supports sustainable urban development and climate resilience.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Benefits;
