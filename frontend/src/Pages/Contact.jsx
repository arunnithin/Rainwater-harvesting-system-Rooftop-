import "../styling/Contact.css";

function Contact() {
  return (
    <main className="contact-container">
      <h2>Contact Information</h2>

      <p>
        For queries, suggestions, or technical assistance related to the
        Rainwater Harvesting Assessment Portal, please reach out to us.
      </p>

      <div className="contact-details">
        <p><strong>Email:</strong> support@rainwater.gov.in</p>
        <p><strong>Phone:</strong> +91 80155 51512</p>
        <p><strong>Office:</strong> Department of Water Resources, Government of India</p>
      </div>
    </main>
  );
}

export default Contact;
