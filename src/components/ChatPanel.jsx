import { useState, useRef, useEffect } from 'react';
import { getChatResponse } from '../utils/aiEngine';
import './ChatPanel.css';

// Animated Cricket AI Bot Avatar SVG
function BotAvatar({ size = 32, animated = false }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={animated ? 'bot-avatar-anim' : ''}
        >
            {/* Head */}
            <rect x="6" y="9" width="20" height="15" rx="6" fill="url(#bh)" />
            {/* Antenna stem */}
            <line x1="16" y1="9" x2="16" y2="4" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" />
            {/* Antenna ball — blinks */}
            <circle cx="16" cy="3" r="2.2" fill="#facc15" className="bot-ant" />
            {/* Eye whites */}
            <ellipse cx="12" cy="15" rx="3" ry="3" fill="white" />
            <ellipse cx="20" cy="15" rx="3" ry="3" fill="white" />
            {/* Pupils */}
            <circle cx="12.5" cy="15" r="1.4" fill="#0f1119" />
            <circle cx="20.5" cy="15" r="1.4" fill="#0f1119" />
            {/* Eye shine */}
            <circle cx="13.2" cy="14.3" r="0.5" fill="white" />
            <circle cx="21.2" cy="14.3" r="0.5" fill="white" />
            {/* Smile */}
            <path d="M11 19.5 Q16 23 21 19.5" stroke="#4ade80" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            {/* Cricket ball beside */}
            <circle cx="28" cy="11" r="3.5" fill="url(#bb)" />
            <path d="M26 10 Q28 11.5 30 12" stroke="white" strokeWidth="0.7" strokeLinecap="round" opacity="0.8" />
            <path d="M26.5 12.5 Q28 11 29.5 9.5" stroke="white" strokeWidth="0.7" strokeLinecap="round" opacity="0.5" />
            <defs>
                <linearGradient id="bh" x1="6" y1="9" x2="26" y2="24" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#1e3a5f" />
                    <stop offset="1" stopColor="#0f1119" />
                </linearGradient>
                <linearGradient id="bb" x1="24.5" y1="7.5" x2="31.5" y2="14.5" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4ade80" />
                    <stop offset="1" stopColor="#facc15" />
                </linearGradient>
            </defs>
        </svg>
    );
}

export default function ChatPanel({ isOpen, onClose, matchId }) {
    const [messages, setMessages] = useState([
        {
            role: 'ai',
            text: "Hey! I'm your PlayWise 11 Cricket AI 🏏🤖 Ask me about any match, player stats, captain picks, or fantasy strategy!",
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        if (isOpen) inputRef.current?.focus();
    }, [isOpen]);

    const sendMessage = () => {
        if (!input.trim()) return;
        const userMsg = { role: 'user', text: input.trim(), timestamp: new Date() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        const response = getChatResponse(userMsg.text, matchId);
        const delay = 500 + Math.random() * 1000;

        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, { role: 'ai', text: response, timestamp: new Date() }]);
        }, delay);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <>
            {isOpen && <div className="chat-overlay" onClick={onClose} />}
            <div className={`chat-panel ${isOpen ? 'open' : ''}`}>
                {/* Header */}
                <div className="chat-header">
                    <div className="chat-header-info">
                        <div className="chat-avatar-wrap">
                            <BotAvatar size={36} animated />
                        </div>
                        <div>
                            <div className="chat-title">PlayWise AI Coach</div>
                            <div className="chat-subtitle">
                                <span className="chat-online-dot" />
                                {matchId ? `Analyzing match ${matchId}` : 'Online • Ready to help!'}
                            </div>
                        </div>
                    </div>
                    <button className="chat-close" onClick={onClose}>✕</button>
                </div>

                {/* Messages */}
                <div className="chat-messages">
                    {messages.map((msg, i) => (
                        <div key={i} className={`chat-msg ${msg.role}`}>
                            {msg.role === 'ai' && (
                                <div className="chat-msg-avatar-wrap">
                                    <BotAvatar size={26} />
                                </div>
                            )}
                            <div className="chat-msg-bubble">
                                <p>{msg.text}</p>
                                <span className="chat-msg-time">
                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="chat-msg ai">
                            <div className="chat-msg-avatar-wrap">
                                <BotAvatar size={26} animated />
                            </div>
                            <div className="chat-msg-bubble typing">
                                <span className="typing-dot" />
                                <span className="typing-dot" />
                                <span className="typing-dot" />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="chat-input-area">
                    <div className="chat-quick-actions">
                        <button className="chip" onClick={() => setInput('Match analysis')}>📊 Analysis</button>
                        <button className="chip" onClick={() => setInput('Captain tips')}>👑 Captain</button>
                        <button className="chip" onClick={() => setInput('Differentials')}>💎 Hidden Gems</button>
                        <button className="chip" onClick={() => setInput('Best XI for today')}>⚡ Best XI</button>
                    </div>
                    <div className="chat-input-row">
                        <input
                            ref={inputRef}
                            className="input-field chat-input"
                            type="text"
                            placeholder="Ask about any match or player..."
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <button className="btn btn-primary btn-icon chat-send" onClick={sendMessage}>➤</button>
                    </div>
                </div>
            </div>
        </>
    );
}
