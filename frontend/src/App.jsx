import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import './App.css';

const API_URL = 'http://127.0.0.1:8000/api/chat';

function App() {
  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([
    { 
      sender: 'bot', 
      content: "Hello! How can I assist you today?",
      timestamp: new Date().toISOString()
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messageListRef = useRef(null);

  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    setIsLoading(true);
    const currentUserMessage = userInput;
    setUserInput('');
    
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId,
          user_message: currentUserMessage,
        }),
      });

      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }

      const data = await response.json();
      setSessionId(data.session_id);
      setMessages(data.conversation_history);

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = { 
          sender: 'bot', 
          content: "Sorry, I'm having trouble connecting. Please try again.",
          timestamp: new Date().toISOString()
      };
      setMessages(prevMessages => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setSessionId(null);
    setMessages([
      { 
        sender: 'bot', 
        content: "Hello! I'm ready for a new conversation.",
        timestamp: new Date().toISOString()
      }
    ]);
    setUserInput('');
  };

  return (
    <>
      <div className="header">
        <h1>AI Support Bot</h1>
        <button onClick={handleNewChat} className="new-chat-btn">New Chat</button>
      </div>
      <div className="chat-container">
        <div className="message-list" ref={messageListRef}>
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              {msg.sender === 'bot' ? (
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              ) : (
                msg.content
              )}
              <span className="timestamp">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ))}
          {isLoading && <div className="message bot">...typing</div>}
        </div>
        <form onSubmit={handleSendMessage} className="chat-input-form">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Type your message..."
            disabled={isLoading}
          />
          <button type="submit" disabled={isLoading}>
            Send
          </button>
        </form>
      </div>
    </>
  );
}

export default App;