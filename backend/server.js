const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;

  // For now: just echo back a fake AI response
  const userMessage = (messages.length > 0 && messages[messages.length - 1].content) || "Hi!";
  const reply = `Echo from AI: ${userMessage}`;

  res.json({
    message: {
      content: reply,
    },
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
