
import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [showPayment, setShowPayment] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    setShowPayment(true);
    setPaymentStatus("");
  };

  const handlePayment = () => {
    setPaymentStatus("success");

    alert(
      "Test payment successful! Your appointment details have been submitted."
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });

    setShowPayment(false);
  };

  const handleCancelPayment = () => {
    setShowPayment(false);
    setPaymentStatus("");
  };

  return (
    <div className="contact-page section">
      <h1>Book an Appointment</h1>
      <p>Fill in your details to request an appointment.</p>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>Address: Yashoda Hospitals, Hitech City, Hyderabad</p>
          <p>Phone: +91 98765 43210</p>
          <p>Email: info@medicarehospital.com</p>
          <p>Emergency: Available 24/7</p>

          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800"
            alt="Medical professional"
          />
        </div>

        <div className="contact-form">
          {!showPayment ? (
            <form onSubmit={handleProceedToPayment}>
              <h2>Appointment Details</h2>

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Your Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <textarea
                name="message"
                placeholder="Your Message / Appointment Details"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
              />

              <button type="submit">
                Proceed to Payment
              </button>
            </form>
          ) : (
            <div className="payment-section">
              <h2>Appointment Payment</h2>

              <p>
                Please review your appointment details before continuing.
              </p>

              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Phone:</strong> {formData.phone}</p>

              <h3>Test Payment</h3>
              <p>
                This is a simulated payment for project testing.
                No real money will be charged.
              </p>

              <button type="button" onClick={handlePayment}>
                Simulate Successful Payment
              </button>

              <button
                type="button"
                className="cancel-payment"
                onClick={handleCancelPayment}
              >
                Go Back
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contact;
