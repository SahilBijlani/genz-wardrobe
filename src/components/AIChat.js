import React, { useState } from 'react';

function AIChat() {
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);

  const sendMessage = async (message, appendToken) => {
    try {
      const response = await fetch('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama3',
          prompt: message,
          stream: true, // Enable streaming
        }),
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');

        for (let i = 0; i < lines.length - 1; i++) {
          if (lines[i].trim() === '') continue;
          const json = JSON.parse(lines[i]);
          appendToken(json.response); // Append response token
        }

        buffer = lines[lines.length - 1];
      }
    } catch (error) {
      console.error('Streaming error:', error);
      appendToken('\n[Error getting response]');
    }
  };

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = { role: 'user', content: message };
    setChatHistory((prev) => [...prev, userMessage]);
    setMessage('');

    let newAssistantMsg = { role: 'assistant', content: '' };
    setChatHistory((prev) => [...prev, newAssistantMsg]);

    const appendToken = (token) => {
      setChatHistory((prev) => {
        const updated = [...prev];
        const last = updated[updated.length - 1];
        if (last.role === 'assistant') {
          last.content += token;
        }
        return [...updated];
      });
    };

    await sendMessage(message, appendToken);
  };

  const handleKeyDown = (e) => {
    // Handle "Enter" key to send the message
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Chat Icon */}
      <div
        onClick={() => setChatOpen(!chatOpen)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          backgroundColor: '#111827', // dark theme
          color: '#ffffff',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '26px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
          cursor: 'pointer',
          zIndex: 9999,
        }}
      >
        🤖
      </div>

      {/* Chat Box */}
      {chatOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '90px',
            right: '20px',
            width: '360px',
            maxHeight: '500px',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            zIndex: 9998,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {/* Header */}
          <div
            style={{
              backgroundColor: '#111827',
              color: 'white',
              padding: '12px 16px',
              fontWeight: 'bold',
              fontSize: '16px',
              borderTopLeftRadius: '16px',
              borderTopRightRadius: '16px',
            }}
          >
            Ask Our AI Assistant
          </div>

          {/* Chat History */}
          <div
            style={{
              flex: 1,
              padding: '12px',
              overflowY: 'auto',
              backgroundColor: '#f9fafb',
            }}
          >
            {chatHistory.map((msg, i) => (
              <div
                key={i}
                style={{
                  marginBottom: '12px',
                  display: 'flex',
                  justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: '18px',
                    maxWidth: '75%',
                    fontSize: '14px',
                    lineHeight: '1.4',
                    color: msg.role === 'user' ? '#fff' : '#111827',
                    backgroundColor: msg.role === 'user' ? '#4F46E5' : '#e5e7eb',
                  }}
                >
                  {msg.content}
                </div>
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div
            style={{
              borderTop: '1px solid #e5e7eb',
              display: 'flex',
              padding: '10px',
              backgroundColor: '#fff',
            }}
          >
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={1}
              placeholder="Type your message..."
              style={{
                flex: 1,
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '12px',
                fontSize: '14px',
                resize: 'none',
                outline: 'none',
              }}
            />
            <button
              onClick={handleSend}
              style={{
                marginLeft: '8px',
                backgroundColor: '#4F46E5',
                color: 'white',
                border: 'none',
                padding: '10px 14px',
                borderRadius: '12px',
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default AIChat;
