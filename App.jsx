
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink
} from "react-router-dom";

import Home from "./components/Home";
import Service from "./components/Service";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";

import Payment from "./components/Payment";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <header className="navbar">
          <div className="logo">🏥 MediCare</div>

          <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/service">Services</NavLink>
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/contact">Contact</NavLink>

          </nav>

          <NavLink to="/contact" className="appointment-btn">
            Book Appointment
          </NavLink>
        </header>

        {/* Welcome Marquee */}
        <div className="welcome-banner">
          <div className="welcome-track">
            <span>
              ✨ Welcome Shaker Developer ✨
            </span>
          </div>
        </div>




        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            
            <Route path="/service" element={<Service />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/payment" element={<Payment />} />
          </Routes>
        </main>

        <footer className="footer">
          <h2>🏥 Yashoda Hospital</h2>
          <p>Your Health, Our Priority.</p>
          <p>© 2026 MediCare Hospital. All Rights Reserved.</p>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;

