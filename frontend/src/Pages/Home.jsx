import "../styling/Home.css";

function Home() {
  return (
    <main class="home">
      <section class="home-intro">
        <h2>Rainwater Harvesting  Portal</h2>

        <p class="home-description">
          This official platform assists households, apartments, and institutions
          in assessing rooftop rainwater harvesting potential and adopting
          sustainable water management practices.
        </p>
      </section>

      <section class="home-cards">
        <article class="card">
          <h3>Assess Potential</h3>
          <p>
            Quickly estimate rooftop rainwater harvesting capacity using
            location-based rainfall data.
          </p>
        </article>

        <article class="card">
          <h3>Design Guidance</h3>
          <p>
            Receive recommendations for storage tanks, filtration units, and
            system layout.
          </p>
        </article>

        <article class="card">
          <h3>Sustainability</h3>
          <p>
            Supports water conservation, climate resilience, and reduced
            dependency on groundwater.
          </p>
        </article>
      </section>
    </main>
  );
}

export default Home;
