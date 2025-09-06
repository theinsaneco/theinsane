const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// WhatsApp webhook verification
app.get("/webhook", (req, res) => {
  const VERIFY_TOKEN = "Insane12345";
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("WEBHOOK VERIFIED");
    res.status(200).send(challenge);
  } else {
    res.status(403).send("Verification failed");
  }
});

// Handle incoming messages
app.post("/webhook", (req, res) => {
  console.log("Webhook received:", req.body);
  res.status(200).send("EVENT_RECEIVED");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});