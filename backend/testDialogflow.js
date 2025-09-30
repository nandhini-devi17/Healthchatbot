import dialogflow from "@google-cloud/dialogflow";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sessionClient = new dialogflow.SessionsClient({
  keyFilename: path.join(__dirname, "dialogflow-key.json")
});

const projectId = "jobbuddy-473602"; // your project id
const sessionId = "test-session";
const sessionPath = sessionClient.projectAgentSessionPath(projectId, sessionId);

async function detectIntent(message) {
  const request = {
    session: sessionPath,
    queryInput: {
      text: { text: message, languageCode: "en" }
    }
  };

  const responses = await sessionClient.detectIntent(request);
  const result = responses[0].queryResult;
  console.log("Detected intent:", result.intent?.displayName);
  console.log("Bot reply:", result.fulfillmentText);
}

detectIntent("I have fever");
