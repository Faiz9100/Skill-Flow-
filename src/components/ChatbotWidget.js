import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hi! I'm your AI career assistant. How can I help you today?"
    }
  ]);
  const [input, setInput] = useState("");
  const quickActions = [
    "Show trending skills",
    "Career path suggestions",
    "Find mentors",
    "Salary insights"
  ];
  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { type: "user", text: input }]);
    setTimeout(() => {
      const responses = [
        "Based on current market trends, Full Stack Development is highly in demand with average salaries of \u20B96-12 LPA.",
        "I can help you find the perfect learning path. What are your interests?",
        "Great question! Let me connect you with our mentorship team.",
        "The top trending skills right now are React, Python, and Cloud Computing."
      ];
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: responses[Math.floor(Math.random() * responses.length)] }
      ]);
    }, 1e3);
    setInput("");
  };
  return <>
      {
    /* Chat Button */
  }
      <motion.div
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    className="chatbot-widget-container"
  >
        <Button
    onClick={() => setIsOpen(!isOpen)}
    className="chatbot-toggle-btn"
    size="icon"
  >
          {isOpen ? <X className="chatbot-icon" /> : <MessageCircle className="chatbot-icon" />}
        </Button>
      </motion.div>

      {
    /* Chat Window */
  }
      <AnimatePresence>
        {isOpen && <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 20, scale: 0.95 }}
    transition={{ duration: 0.2 }}
    className="chatbot-window"
  >
            <Card className="chatbot-card">
              {
    /* Header */
  }
              <div className="chatbot-header">
                <div className="chatbot-header-content">
                  <Sparkles className="chatbot-header-icon" />
                  <h3 className="chatbot-title">AI Career Assistant</h3>
                </div>
                <p className="chatbot-subtitle">Always here to help you succeed</p>
              </div>

              {
    /* Messages */
  }
              <div className="chatbot-messages">
                {messages.map((message, index) => <div
    key={index}
    className={`message-wrapper ${message.type === "user" ? "user" : "bot"}`}
  >
                    <div
    className={`message-bubble ${message.type === "user" ? "user" : "bot"}`}
  >
                      <p className="message-text">{message.text}</p>
                    </div>
                  </div>)}
              </div>

              {
    /* Quick Actions */
  }
              <div className="chatbot-input-area">
                <div className="quick-actions">
                  {quickActions.map((action, index) => <Button
    key={index}
    variant="outline"
    size="sm"
    className="quick-action-btn"
    onClick={() => setInput(action)}
  >
                      {action}
                    </Button>)}
                </div>

                {
    /* Input */
  }
                <div className="input-wrapper">
                  <Input
    placeholder="Ask me anything..."
    value={input}
    onChange={(e) => setInput(e.target.value)}
    onKeyPress={(e) => e.key === "Enter" && handleSend()}
    className="chat-input"
  />
                  <Button
    onClick={handleSend}
    size="icon"
    className="send-btn"
  >
                    <Send className="send-icon" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>}
      </AnimatePresence>
    </>;
}
