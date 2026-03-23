import React from "react";
import { Link } from "react-router-dom";

const Cancel = () => (
  <div style={{ textAlign: "center", marginTop: "3rem" }}>
    <h1>Payment Cancelled</h1>
    <p>
      Your payment was cancelled. You can try again or contact support if you
      need help.
    </p>
    <Link to="/">Go back to Home</Link>
  </div>
);

export default Cancel;
