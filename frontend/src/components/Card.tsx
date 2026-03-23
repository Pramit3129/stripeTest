import React from "react";

type CardProps = {
  PlanType: string;
  Price: number;
  Description: string;
};

const Card = ({ PlanType, Price, Description }: CardProps) => {
  const handleSubscribe = async () => {
    console.log(`Subscribed to ${PlanType} plan for $${Price.toFixed(2)}`);
    const env = (
      import.meta as ImportMeta & { env: Record<string, string | undefined> }
    ).env;
    let priceId;
    if (PlanType === "PRO") {
      priceId = env.VITE_PRO_MONTHLY_PRICE_ID;
    } else if (PlanType === "PREMIUM") {
      priceId = env.VITE_PREMIUM_YEARLY_PRICE_ID;
    }

    const backendUrl = env.VITE_BACKEND_URL;
    if (!priceId || !backendUrl) {
      console.error(
        "Missing VITE_BACKEND_URL or plan price id in frontend env.",
      );
      return;
    }

    const link = `${backendUrl.replace(/\/$/, "")}/create-checkout-session`;
    try {
      const response = await fetch(link, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ priceId }),
      });

      const data: { url?: string } = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Error creating checkout session:", error);
    }
  };

  return (
    <div>
      <div>
        <h1>Subscription Plans</h1>
        <h2>{PlanType}</h2>
        <p>{Description}</p>
        <p>${Price.toFixed(2)}</p>
      </div>
      <button onClick={handleSubscribe}>Choose Plan</button>
    </div>
  );
};

export default Card;
