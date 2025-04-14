import axios from 'axios';
import { useState } from 'react';

function AIChat() {
  const [message, setMessage] = useState(''); // Stores the current message from the input field
  const [chatHistory, setChatHistory] = useState([]); // Stores the entire conversation history

  // Function to send the message and get the answer from the server
  const sendMessage = async (message) => {
    try {
      console.log('Sending message:', message);
  
      const response = await axios.post('http://127.0.0.1:11434/api/chat', {
        prompt: message,
        model: 'llama3',
      });
  
      console.log('Response received:', response.data);
  
      // Check for content in the response
      if (response.data && response.data.message && response.data.message.content) {
        return response.data.message.content;
      } else {
        console.error('No valid content in response:', response.data);
        return 'Sorry, I couldn\'t generate a response.';
      }
    } catch (error) {
      console.error('Error during message sending:', error);
      if (error.response) {
        console.error('Error response:', error.response.data);
      }
      return 'Error in response';
    }
  };
  
  
    // Function to handle when the user presses the Enter key
  const onKeyDown = async (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault(); // Prevent the default enter behavior (new line in input)
      
      // Create the new message object for the user
      const newMessage = {
        role: 'user',
        content: message,
      };

      // Update the chat history with the user's message
      setChatHistory((prevMessages) => [...prevMessages, newMessage]);

      // Reset the message input field
      setMessage('');

      try {
        // Get the response from the server
        const answer = await sendMessage(message);
        
        // Add the assistant's response to the chat history
        setChatHistory((prevMessages) => [
          ...prevMessages,
          { role: 'assistant', content: answer }
        ]);
      } catch (error) {
        console.error('Error sending message:', error);
      }
    }
  };

  return (
    <div>
      {/* Render chat history */}
      <div>
        {chatHistory.map((msg, index) => (
          <div key={index} className={msg.role}>
            <strong>{msg.role === 'user' ? 'You' : 'Assistant'}:</strong> {msg.content}
          </div>
        ))}
      </div>

      {/* Input field for new message */}
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Type a message"
      />
    </div>
  );
}

export default AIChat;
