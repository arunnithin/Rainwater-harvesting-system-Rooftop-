import "../styling/About.css";

function About() {
  return (
    <main className="about-container">
      <h2>About the Initiative</h2>

      <p>
        The Rainwater Harvesting Assessment Portal is designed to support
        sustainable water management by enabling citizens and institutions
        to evaluate rooftop rainwater harvesting feasibility.
      </p>

      <p>
        This platform aligns with national water conservation goals and
        promotes efficient utilization of rainwater to reduce dependency
        on groundwater and municipal supply.
      </p>

      <section className="about-mission">
        <h3>Our Mission</h3>
        <ul>
          <li>Promote water sustainability</li>
          <li>Encourage rooftop rainwater harvesting adoption</li>
          <li>Support climate-resilient infrastructure</li>
        </ul>
      </section>
    </main>
  );
}

export default About;
