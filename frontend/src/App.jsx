import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Card from "./components/Card";
import Success from "./Success.jsx";
import Cancel from "./Cancel.jsx";

const Home = () => {
  const subs = [
    {
      type: "PRO",
      price: "$65",
      description: "Access to basic features and support.",
    },
    {
      type: "PREMIUM",
      price: "$199",
      description:
        "Access to all features, priority support, and exclusive content.",
    },
  ];
  return (
    <>
      <h1>Stripe Test</h1>
      {subs.map((sub, index) => (
        <Card
          key={index}
          PlanType={sub.type}
          Price={parseFloat(sub.price.replace("$", ""))}
          Description={sub.description}
        />
      ))}
    </>
  );
};

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/success" element={<Success />} />
      <Route path="/cancel" element={<Cancel />} />
    </Routes>
  </Router>
);

export default App;
