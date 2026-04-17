'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { processMessage, getInitialChips, getWelcomeMessage } from '@/lib/intentEngine';
import { useCart } from '@/lib/cartContext';

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 bg-primary/30 rounded-full"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}

function MessageBubble({ message, isUser }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
    >
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xs mr-2 flex-shrink-0 mt-1">
          ☕
        </div>
      )}
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
          isUser
            ? 'bg-primary text-white rounded-br-md'
            : 'bg-secondary text-text-primary rounded-bl-md'
        }`}
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {message.text}

        {/* Inline mini cards for menu items */}
        {message.items && message.items.length > 0 && (
          <div className="mt-3 space-y-2">
            {message.items.map((item) => (
              <ChatItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function ChatItemCard({ item }) {
  const { addItem } = useCart();

  const categoryEmojis = {
    hot_coffee: '☕',
    cold_coffee: '🧊',
    snacks: '🥐',
    desserts: '🍰',
    specials: '⭐',
  };

  return (
    <div className="bg-white rounded-xl p-3 flex items-center gap-3 shadow-sm border border-primary/5">
      <div className="w-12 h-12 rounded-lg bg-primary/10 overflow-hidden flex-shrink-0">
        <img 
          src={item.imageUrl} 
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-primary truncate" style={{ fontFamily: 'var(--font-display)' }}>
          {item.name}
        </p>
        <p className="text-sm font-bold text-accent" style={{ fontFamily: 'var(--font-accent)' }}>
          ₹{item.price}
        </p>
      </div>
      <button
        onClick={() => addItem(item)}
        className="px-3 py-1.5 bg-accent text-white text-xs font-semibold rounded-full hover:bg-accent-light transition-colors cursor-pointer flex-shrink-0"
        style={{ fontFamily: 'var(--font-accent)' }}
      >
        Add +
      </button>
    </div>
  );
}

export default function Chatbot({ isOpen, onClose }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chips, setChips] = useState([]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const hasInitialized = useRef(false);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Initialize with welcome message
  useEffect(() => {
    if (isOpen && !hasInitialized.current) {
      hasInitialized.current = true;
      const welcomeText = getWelcomeMessage();
      setMessages([{ id: 'welcome', text: welcomeText, isUser: false, items: [] }]);
      setChips(getInitialChips());
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 400);
    }
  }, [isOpen]);

  const handleSend = useCallback((text) => {
    const userMessage = text || inputValue.trim();
    if (!userMessage) return;

    // Add user message
    const userMsg = { id: Date.now(), text: userMessage, isUser: true, items: [] };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);
    setChips([]);

    // Simulate thinking delay (300-600ms)
    const delay = 300 + Math.random() * 300;
    setTimeout(() => {
      const response = processMessage(userMessage);
      const botMsg = {
        id: Date.now() + 1,
        text: response.text,
        isUser: false,
        items: response.items || [],
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
      setChips(response.chips || []);
    }, delay);
  }, [inputValue]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Mobile backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-40 md:hidden"
            onClick={onClose}
          />

          {/* Chat Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed z-50 
              inset-0 md:inset-auto 
              md:bottom-24 md:right-6 
              md:w-[380px] md:h-[520px] 
              bg-white md:rounded-2xl 
              overflow-hidden flex flex-col"
            style={{ boxShadow: 'var(--shadow-panel)' }}
            id="chatbot-panel"
          >
            {/* Header */}
            <div className="bg-primary px-4 py-3.5 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-lg">
                  ☕
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm" style={{ fontFamily: 'var(--font-accent)' }}>
                    BrewMind
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-success rounded-full" style={{ animation: 'pulse-dot 2s ease-in-out infinite' }} />
                    <span className="text-white/60 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
                      AI Assistant
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white transition-colors p-1 cursor-pointer"
                aria-label="Close chat"
                id="chat-close-btn"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M18 6L6 18" />
                  <path d="M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1 bg-bg/50">
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} isUser={msg.isUser} />
              ))}
              {isTyping && (
                <div className="flex items-center">
                  <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xs mr-2">
                    ☕
                  </div>
                  <div className="bg-secondary rounded-2xl rounded-bl-md">
                    <TypingIndicator />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestion Chips */}
            <AnimatePresence>
              {chips.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 py-2 border-t border-primary/5 bg-white"
                >
                  <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {chips.map((chip) => (
                      <motion.button
                        key={chip.label}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSend(chip.triggerText)}
                        className="flex-shrink-0 px-3 py-1.5 bg-secondary hover:bg-accent/10 text-primary text-xs font-medium rounded-full border border-primary/10 hover:border-accent/30 transition-all cursor-pointer whitespace-nowrap"
                        style={{ fontFamily: 'var(--font-accent)' }}
                      >
                        {chip.label}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div className="p-3 border-t border-primary/5 bg-white flex-shrink-0">
              <div className="flex items-center gap-2 bg-bg rounded-full px-4 py-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything about our menu..."
                  className="flex-1 bg-transparent outline-none text-sm text-text-primary placeholder:text-text-muted"
                  style={{ fontFamily: 'var(--font-body)' }}
                  id="chat-input"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim()}
                  className="w-8 h-8 bg-accent hover:bg-accent-light disabled:opacity-40 disabled:hover:bg-accent text-white rounded-full flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                  aria-label="Send message"
                  id="chat-send-btn"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
