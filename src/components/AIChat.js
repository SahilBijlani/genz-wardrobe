import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const AIChat = () => {
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const chatRef = useRef(null);

  const toggleChat = () => setShowChat(!showChat);

  useEffect(() => {
    // Auto-scroll to the bottom when a message is added
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!userInput.trim()) return;

    const newMessage = { sender: "user", text: userInput };
    setMessages((prev) => [...prev, newMessage]);
    setUserInput("");

    try {
      setIsStreaming(true);
      const response = await fetch("https://jelly-alder-account.glitch.me/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "mistral",
          messages: [...messages, newMessage].map((msg) => ({
            role: msg.sender === "user" ? "user" : "assistant",
            content: msg.text,
          })),
          stream: true,
        }),
      });

      const reader = response.body.getReader();
      let aiText = "";
      const decoder = new TextDecoder("utf-8");

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter(Boolean);

        for (let line of lines) {
          if (line === "[DONE]") continue;

          const json = JSON.parse(line);
          const token = json.message?.content || "";
          aiText += token;

          setMessages((prev) => {
            const last = prev[prev.length - 1];
            if (last?.sender === "ai") {
              const updated = [...prev];
              updated[updated.length - 1].text = aiText;
              return updated;
            } else {
              return [...prev, { sender: "ai", text: token }];
            }
          });
        }
      }
    } catch (err) {
      console.error("Streaming error:", err);
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Something went wrong while streaming." },
      ]);
    } finally {
      setIsStreaming(false);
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
        <div
          className="chatbox bg-light border rounded-4 shadow-lg position-fixed bottom-0 end-0 m-4 d-flex flex-column"
          style={{ width: "400px", height: "500px", zIndex: 9998 }}
        >
          <div className="p-3 bg-dark text-white d-flex justify-content-between align-items-center rounded-top-4">
            <strong>Genz Wardrobe AI Assistant</strong>
            <button
              className="btn-close btn-close-white"
              onClick={toggleChat}
            ></button>
          </div>

          <div
            className="flex-grow-1 overflow-auto p-3"
            ref={chatRef}
            style={{ fontSize: "0.95rem", backgroundColor: "#f8f9fa" }}
          >
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`mb-2 d-flex ${
                  msg.sender === "user" ? "justify-content-end" : "justify-content-start"
                }`}
              >
                <div
                  className={`p-2 rounded-3 ${
                    msg.sender === "user"
                      ? "bg-primary text-white"
                      : "bg-secondary text-white"
                  }`}
                  style={{ maxWidth: "75%" }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-top d-flex align-items-center">
            <input
              type="text"
              className="form-control rounded-pill"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type your message..."
              disabled={isStreaming}
            />
            <button
              className="btn btn-primary ms-2 rounded-pill"
              onClick={sendMessage}
              disabled={isStreaming}
            >
              {isStreaming ? "..." : "Send"}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChat;
