
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Your Health Is Our Priority</h1>
          <p>
            Welcome to Yashoda  Hospital. We provide trusted,
            affordable and quality healthcare for everyone.
          </p>
          <Link to="/contact" className="main-btn">
            Book Appointment
          </Link>
        </div>
      </section>

      <section className="intro section">
        <div>
          <h2>Welcome to Yashoda Hospital</h2>
          <p>
            Our hospital is dedicated to providing excellent
            healthcare services with experienced doctors,
            modern technology and compassionate care.
          </p>
        </div>
        <img
          src="https://tse1.mm.bing.net/th/id/OIP.FR3Il_EyP6ibUuMWfBJMXwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
          alt="Modern hospital"
        />
      </section>

      <section className="highlights section">
        <h2>Why Choose Us?</h2>
        <div className="highlight-grid">
          <div className="highlight-card">
            <h3>Expert Doctors</h3>
            <p>Experienced medical professionals.</p>
          </div>
          <div className="highlight-card">
            <h3>24/7 Emergency</h3>
            <p>Emergency care whenever you need it.</p>
          </div>
          <div className="highlight-card">
            <h3>Modern Equipment</h3>
            <p>Advanced medical technology.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
