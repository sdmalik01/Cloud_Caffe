'use client';
import { useState, useEffect } from 'react';
import { CartProvider } from '@/lib/cartContext';
import Navbar from '@/components/Navbar';
import ChatFAB from '@/components/ChatFAB';
import Chatbot from '@/components/Chatbot';
import { motion } from 'framer-motion';

export default function QueuePage() {
  const [chatOpen, setChatOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  // Mock Data
  const [peopleAhead, setPeopleAhead] = useState(5);
  const [waitTime, setWaitTime] = useState(12);

  useEffect(() => {
    setMounted(true);
    // Simulate real-time updates
    const interval = setInterval(() => {
      setPeopleAhead(prev => (prev > 0 ? prev - 1 : 0));
      setWaitTime(prev => (prev > 0 ? prev - Math.floor(Math.random() * 3 + 1) : 0));
    }, 15000); // changes every 15 secs for demonstration
    return () => clearInterval(interval);
  }, []);

  const toggleChat = () => setChatOpen(prev => !prev);
  
  if (!mounted) return null;

  return (
    <CartProvider>
      <div className="min-h-screen bg-bg relative overflow-hidden flex flex-col">
        {/* Navigation */}
        <Navbar onChatToggle={toggleChat} chatOpen={chatOpen} />

        {/* Decorative Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

        {/* Main Content */}
        <main className="flex-1 pt-32 pb-16 px-4 max-w-4xl mx-auto w-full relative z-10 flex flex-col items-center justify-center">
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Live Digital Queue
            </h1>
            <p className="text-primary/70 text-lg md:text-xl font-medium" style={{ fontFamily: 'var(--font-body)' }}>
              Skip the wait. Know exactly when your coffee is ready.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 w-full max-w-3xl">
            
            {/* Status Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass p-8 md:p-12 rounded-3xl flex flex-col items-center justify-center relative overflow-hidden shadow-card"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none" />
              
              <div className="relative z-10 text-center">
                <motion.div 
                  className="w-48 h-48 rounded-full border-4 border-accent flex items-center justify-center mx-auto mb-6 relative"
                  animate={{ boxShadow: ['0 0 0px var(--color-accent)', '0 0 20px var(--color-accent)', '0 0 0px var(--color-accent)'] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <div className="absolute inset-2 border-2 border-dashed border-primary/20 rounded-full animate-[spin_10s_linear_infinite]" />
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold text-primary mb-1" style={{ fontFamily: 'var(--font-display)' }}>
                      {waitTime}<span className="text-2xl">m</span>
                    </span>
                    <span className="text-sm tracking-wider uppercase text-primary/60 font-semibold" style={{ fontFamily: 'var(--font-accent)' }}>
                      Est. Wait
                    </span>
                  </div>
                </motion.div>

                <h3 className="text-xl font-semibold text-primary mb-2" style={{ fontFamily: 'var(--font-accent)' }}>
                  {peopleAhead === 0 ? "It's your turn!" : `${peopleAhead} people ahead`}
                </h3>
                <div className="flex items-center justify-center gap-2 mt-4 text-sm text-primary/80 font-medium">
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  Live update active
                </div>
              </div>
            </motion.div>

            {/* Information Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white/60 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-card flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3" style={{ fontFamily: 'var(--font-display)' }}>
                  ☕ Current Status
                </h3>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                      🏃
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary/90" style={{ fontFamily: 'var(--font-accent)' }}>Current Traffic</h4>
                      <p className="text-sm text-primary/70 mt-1">Moderate traffic right now. Tables are opening up frequently.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent shrink-0">
                      ✨
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary/90" style={{ fontFamily: 'var(--font-accent)' }}>Pro Tip</h4>
                      <p className="text-sm text-primary/70 mt-1">Order ahead through our AI Chatbot to skip the line entirely.</p>
                    </div>
                  </li>
                </ul>
              </div>

              <button 
                onClick={toggleChat}
                className="w-full mt-8 bg-primary hover:bg-primary-light text-white transition-all py-4 rounded-xl font-medium shadow-md hover:shadow-lg flex justify-center items-center gap-2 cursor-pointer"
                style={{ fontFamily: 'var(--font-accent)' }}
              >
                <span>💬</span> Order Now with AI
              </button>
            </motion.div>

          </div>
        </main>

        {/* Chatbot Elements */}
        <ChatFAB onClick={toggleChat} isOpen={chatOpen} />
        <Chatbot isOpen={chatOpen} onClose={() => setChatOpen(false)} />
      </div>
    </CartProvider>
  );
}
