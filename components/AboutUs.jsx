
import React from "react";

function AboutUs() {
  return (
    <div className="about-page section">
      <h1>About MediCare Hospital</h1>

      <div className="about-content">
        <img
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000"
          alt="Hospital interior"
        />

        <div>
          <h2>Who We Are</h2>
          <p>
            MediCare Hospital is committed to providing quality
            healthcare services. Our team works to make patients
            feel comfortable and supported throughout their care.
          </p>

          <h2>Our Mission</h2>
          <p>
            To provide accessible, affordable and quality
            healthcare services to everyone.
          </p>

          <h2>Our Vision</h2>
          <p>
            To become a trusted healthcare institution through
            medical excellence and compassionate service.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;

