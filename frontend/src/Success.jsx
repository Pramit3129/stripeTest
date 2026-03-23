import React from "react";
import { Link } from "react-router-dom";

const Success = () => (
  <div style={{ textAlign: "center", marginTop: "3rem" }}>
    <h1>Payment Successful!</h1>
    <p>
      Thank you for your subscription. Your payment was processed successfully.
    </p>
    <Link to="/">Go back to Home</Link>
  </div>
);

export default Success;
