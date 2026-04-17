'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function ChatFAB({ onClick, isOpen }) {
  const [showNotification, setShowNotification] = useState(true);

  useEffect(() => {
    if (isOpen) setShowNotification(false);
  }, [isOpen]);

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 w-[60px] h-[60px] rounded-full bg-primary text-white flex items-center justify-center shadow-[0_6px_24px_rgba(75,46,43,0.4)] cursor-pointer"
      style={{ boxShadow: 'var(--shadow-fab)' }}
      aria-label={isOpen ? 'Close chat' : 'Open chat assistant'}
      id="chat-fab"
    >
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.span
            key="close"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-xl font-bold"
          >
            ✕
          </motion.span>
        ) : (
          <motion.div
            key="coffee"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            {/* Coffee cup icon */}
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-accent">
              <path d="M17 8h1a4 4 0 0 1 0 8h-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              {/* Steam lines */}
              <motion.path
                d="M7 2v2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ y: [0, -2, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0 }}
              />
              <motion.path
                d="M10 2v2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ y: [0, -2, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              />
              <motion.path
                d="M13 2v2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ y: [0, -2, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification dot */}
      <AnimatePresence>
        {showNotification && !isOpen && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-orange-500 rounded-full border-2 border-white"
            style={{ animation: 'pulse-dot 1.5s ease-in-out infinite' }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
}
