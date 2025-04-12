// server.js
const express = require('express');
const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

app.post('/api/chat', (req, res) => {
  // Logic for your AI chat here
  res.json({ message: 'AI chat response' });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
