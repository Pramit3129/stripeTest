import express from "express";
import Stripe from "stripe";
import cors from "cors";
import dotenv from "dotenv";

// 1. THIS MUST BE FIRST! Load the variables before using them.
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_WEBHOOK_SECRET!);

const app = express();
app.use(cors());

// ====================================================================
// 2. THE WEBHOOK MUST GO HERE!
// Before express.json(), so it can securely receive raw data.
// ====================================================================
// 1. Add "async" right here before (req, res)
app.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const payload = req.body;
    const signature = req.headers["stripe-signature"];

    // 🕵️ THE DIAGNOSTIC LOGS 🕵️
    console.log("--- WEBHOOK DIAGNOSTICS ---");
    console.log("1. Signature exists?", !!signature);
    console.log("2. Secret exists?", !!process.env.STRIPE_WEBHOOK_SECRET);
    console.log(
      "3. Payload type:",
      Buffer.isBuffer(payload) ? "Buffer (Good!)" : typeof payload,
    );
    console.log("---------------------------");

    if (!signature) {
      return res.status(400).send("Webhook Error: Missing signature");
    }

    let event;
    try {
      event = await stripe.webhooks.constructEventAsync(
        // Sometimes forcing the Buffer to a string fixes weird Node.js quirks!
        Buffer.isBuffer(payload) ? payload.toString("utf8") : payload,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!,
      );
    } catch (err:any) {
      console.log("⚠️ WEBHOOK ERROR:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === "checkout.session.completed") {
      console.log(`🎉 SUCCESS! Payment complete!`);
    }

    res.status(200).send();
  },
);

// ====================================================================
// 3. NOW WE PARSE JSON FOR THE REST OF THE APP
// ====================================================================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4. Checkout route (Needs express.json() to read req.body.priceId)
app.post("/create-checkout-session", async (req, res) => {
  const { priceId } = req.body;
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: "http://localhost:5173/success",
    cancel_url: "http://localhost:5173/cancel",
  });
  res.json({ url: session.url });
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
