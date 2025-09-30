import express from "express";
import cors from "cors";
import dialogflow from "@google-cloud/dialogflow";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

// ---------- MongoDB ----------
mongoose.connect("mongodb://127.0.0.1:27017/healthbot")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const querySchema = new mongoose.Schema({
  message: String,
  language: String,
  intent: String,
  response: String,
  createdAt: { type: Date, default: Date.now }
});
const Query = mongoose.model("Query", querySchema);

// ---------- Dialogflow ----------
const sessionClient = new dialogflow.SessionsClient({
  keyFilename: path.join(__dirname, "dialogflow-key.json")
});
const projectId = "jobbuddy-473602"; // Replace with your Dialogflow Project ID

// ---------- API Route ----------
app.post("/api/message", async (req, res) => {
  try {
    const { message, language } = req.body;
    if (!message) return res.status(400).json({ reply: "Empty message" });

    const sessionPath = sessionClient.projectAgentSessionPath(
      projectId,
      Math.random().toString(36).substring(7)
    );

    const request = {
      session: sessionPath,
      queryInput: {
        text: { text: message, languageCode: language || "en" }
      }
    };

    const responses = await sessionClient.detectIntent(request);
    const result = responses[0].queryResult;

    const botResponse = result.fulfillmentText || 
      "⚠️ Sorry, I don't have info on that. Please consult a doctor.";

    console.log("User message:", message);
    console.log("Detected intent:", result.intent?.displayName || "None");
    console.log("Bot reply:", botResponse);

    await Query.create({
      message,
      language,
      intent: result.intent?.displayName || "None",
      response: botResponse
    });

    res.json({ reply: botResponse });
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: "Server error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
