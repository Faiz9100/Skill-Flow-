import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { chatWithGrok } from "../services/grok";
import { motion, AnimatePresence } from "motion/react";


export function AiChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "assistant", content: "Hi! I'm your AI tutor. Ask me anything about this lesson!" }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { role: "user", content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        // Prepare history for API (filter out UI-only messages if any)
        const history = messages.concat(userMsg).map(m => ({ role: m.role, content: m.content }));

        const responseContent = await chatWithGrok(history);

        setMessages(prev => [...prev, { role: "assistant", content: responseContent }]);
        setLoading(false);
    };

    return (
        <div className="ai-chatbot-container">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="ai-chatbot-window"
                    >
                        <Card className="ai-chatbot-card">
                            {/* Header */}
                            <div className="ai-chatbot-header">
                                <div className="header-title-wrapper">
                                    <Bot className="w-5 h-5" />
                                    <span className="header-title-text">AI Tutor</span>
                                </div>
                                <Button variant="ghost" size="sm" className="close-btn" onClick={() => setIsOpen(false)}>
                                    <X className="close-icon" />
                                </Button>
                            </div>

                            {/* Messages */}
                            <div className="messages-area">
                                {messages.map((msg, idx) => (
                                    <div key={idx} className={`message-row ${msg.role === 'user' ? 'user' : 'bot'}`}>
                                        <div className={`message-bubble-ai ${msg.role === 'user' ? 'user' : 'bot'}`}>
                                            {msg.content}
                                        </div>
                                    </div>
                                ))}
                                {loading && (
                                    <div className="typing-indicator-wrapper">
                                        <div className="typing-indicator-bubble">
                                            <div className="typing-dots">
                                                <span className="typing-dot" style={{ animationDelay: '0ms' }}></span>
                                                <span className="typing-dot" style={{ animationDelay: '150ms' }}></span>
                                                <span className="typing-dot" style={{ animationDelay: '300ms' }}></span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input */}
                            <form onSubmit={handleSend} className="input-form">
                                <div className="input-container">
                                    <Input
                                        value={input}
                                        onChange={e => setInput(e.target.value)}
                                        placeholder="Ask a question..."
                                        className="chat-input-field"
                                        disabled={loading}
                                    />
                                    <Button
                                        type="submit"
                                        size="sm"
                                        className="chat-send-btn"
                                        disabled={!input.trim() || loading}
                                    >
                                        <Send className="chat-send-icon" />
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            <Button
                onClick={() => setIsOpen(!isOpen)}
                className="ai-chatbot-toggle-btn"
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
            </Button>
        </div>
    );
}
