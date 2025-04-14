app.post('/api/chat', async (req, res) => {
  const { message } = req.body;

  if (!message || message.trim() === '') {
    return res.status(400).json({ error: 'Message is required.' });
  }

  try {
    console.log('📝 Sending message to Ollama:', message);  // Log the incoming message

    const ollamaResponse = await axios.post('http://localhost:11434/api/chat', {
      model: 'llama3',  // or 'mistral', etc.
      messages: [{ role: 'user', content: message }],
      stream: false,
    });

    console.log('🧠 Raw Ollama Response:', ollamaResponse.data);  // Log the raw response

    const reply = ollamaResponse.data.message?.content;

    if (!reply) {
      console.error('Ollama response does not contain message content:', ollamaResponse.data);  // Log the empty response case
      return res.status(500).json({ error: 'Ollama gave no response message.' });
    }

    res.json({ reply });
  } catch (error) {
    console.error('🔥 Ollama error:', error.message);
    if (error.response) {
      console.error('Error response:', error.response.data);
    }
    res.status(500).json({ error: 'Failed to get response from Ollama' });
  }
});
