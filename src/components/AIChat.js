import React, { useState } from "react";
import axios from "axios";

const AIChat = () => {
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState("");

  const toggleChat = () => setShowChat(!showChat);

  const sendMessage = async () => {
    if (!userInput.trim()) return;
  
    const newMessage = { sender: "user", text: userInput };
    setMessages((prev) => [...prev, newMessage]);
  
    try {
      const response = await axios.post("http://localhost:11434/api/chat", {
        model: "mistral",
        stream: false, // ✅ Important!
        messages: [...messages, newMessage].map((msg) => ({
          role: msg.sender === "user" ? "user" : "assistant",
          content: msg.text,
        })),
      });
  
      console.log("Ollama Response:", response.data); // 🔍 Debug response
  
      const aiResponse = response.data.message.content.trim();
      setMessages((prev) => [...prev, { sender: "ai", text: aiResponse }]);
      setUserInput("");
    } catch (err) {
      console.error("API error:", err.response?.data || err.message || err);
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Oops! Something went wrong." },
      ]);
    }
  };
  

  return (
    <>
      <button
        onClick={toggleChat}
        className="btn btn-dark position-fixed bottom-0 end-0 m-4 rounded-circle shadow-lg"
        style={{ width: "60px", height: "60px", zIndex: 9999 }}
      >
        🤖
      </button>

      {showChat && (
        <div className="chatbox bg-white border rounded shadow-lg position-fixed bottom-0 end-0 m-4" style={{ width: "300px", maxHeight: "400px", zIndex: 9998 }}>
          <div className="p-2 bg-dark text-white d-flex justify-content-between align-items-center">
            <span>AI Assistant</span>
            <button className="btn-close btn-close-white" onClick={toggleChat}></button>
          </div>

          <div className="chat-messages p-2" style={{ overflowY: "auto", height: "250px" }}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`mb-2 ${msg.sender === "user" ? "text-end" : "text-start"}`}>
                <span className={`p-2 rounded d-inline-block ${msg.sender === "user" ? "bg-primary text-white" : "bg-light"}`}>
                  {msg.text}
                </span>
              </div>
            ))}
          </div>

          <div className="p-2 border-top d-flex">
            <input
              type="text"
              className="form-control"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Ask something..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button className="btn btn-primary ms-2" onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChat;
