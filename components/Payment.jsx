

import React, { useState } from "react";

function Payment() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handlePayment = () => {
    setLoading(true);
    setMessage("");

    // Load Razorpay checkout
    const script = document.createElement("script");

    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => {
      setLoading(false);

      // Demo only: use an order ID generated separately
      const options = {
        key: "rzp_test_YOUR_KEY_ID",

        // Replace with a real Razorpay TEST order ID.
        order_id: "order_YOUR_TEST_ORDER_ID",

        name: "Yashoda Hospital",
        description: "Appointment Payment",

        handler: function () {
          setMessage(
            "Checkout completed. Payment is not verified by this demo."
          );
        },

        theme: {
          color: "#087f8c"
        },

        modal: {
          ondismiss: function () {
            setMessage("Payment window closed.");
          }
        }
      };

      const paymentObject = new window.Razorpay(options);

      paymentObject.on("payment.failed", function () {
        setMessage("Test payment failed.");
      });

      paymentObject.open();
    };

    script.onerror = () => {
      setLoading(false);
      setMessage("Unable to load Razorpay. Check your internet connection.");
    };

    document.body.appendChild(script);
  };

  return (
    <section className="payment-page">

      <div className="payment-card">

        <div className="payment-icon">✚</div>

        <h1>Yashoda Hospital</h1>

        <p className="payment-description">
          Secure Appointment Payment
        </p>

        <div className="payment-amount">
          <span>Appointment Fee</span>
          <h2>₹100</h2>
        </div>

        <p className="payment-note">
          Razorpay test checkout demonstration.
        </p>

        <button
          className="pay-now-btn"
          onClick={handlePayment}
          disabled={loading}
        >
          {loading ? "Loading..." : "Pay Now"}
        </button>

        {message && (
          <p className="payment-message">
            {message}
          </p>
        )}

        <p className="payment-footer">
          Payment checkout powered by Razorpay
        </p>

      </div>

    </section>
  );
}

export default Payment;

