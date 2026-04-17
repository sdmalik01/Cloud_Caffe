'use client';
import { useState } from 'react';
import { CartProvider } from '@/lib/cartContext';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import SuggestionStrip from '@/components/SuggestionStrip';
import MenuGrid from '@/components/MenuGrid';
import ChatFAB from '@/components/ChatFAB';
import Chatbot from '@/components/Chatbot';
import { getTimeSuggestions, getTrendingItems, getRecommendedItems } from '@/lib/suggestionEngine';

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);

  const timeSuggestions = getTimeSuggestions();
  const trendingItems = getTrendingItems(5);
  const recommendedItems = getRecommendedItems(5);

  const toggleChat = () => setChatOpen(prev => !prev);

  return (
    <CartProvider>
      <div className="min-h-screen">
        {/* Navigation */}
        <Navbar onChatToggle={toggleChat} chatOpen={chatOpen} />

        {/* Hero */}
        <HeroSection />

        {/* AI Suggestion Strips */}
        <section className="bg-bg-dark py-4" id="suggestions-section">
          <SuggestionStrip
            title={timeSuggestions.title}
            subtitle={timeSuggestions.subtitle}
            items={timeSuggestions.items}
            icon={timeSuggestions.segment === 'morning' ? '☀️' : timeSuggestions.segment === 'midday' ? '⚡' : timeSuggestions.segment === 'evening' ? '🌅' : '🌙'}
          />

          <SuggestionStrip
            title="Trending Today"
            subtitle="Most loved by our customers"
            items={trendingItems}
            icon="🔥"
          />

          <SuggestionStrip
            title="Recommended for You"
            subtitle="Highest rated items across our menu"
            items={recommendedItems}
            icon="✨"
          />
        </section>

        {/* Menu Grid */}
        <MenuGrid />

        {/* Footer */}
        <footer className="bg-primary text-white py-12 px-4" id="footer">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">☕</span>
                  <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                    BrewMind
                  </span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                  AI-powered café experience. Every sip, perfectly personalized.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-semibold mb-3 text-accent" style={{ fontFamily: 'var(--font-accent)' }}>
                  Quick Links
                </h4>
                <ul className="space-y-2 text-white/50 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                  <li><span className="hover:text-white transition-colors cursor-pointer">Home</span></li>
                  <li><span className="hover:text-white transition-colors cursor-pointer">Menu</span></li>
                  <li><span className="hover:text-white transition-colors cursor-pointer">Specials</span></li>
                  <li><span className="hover:text-white transition-colors cursor-pointer">About</span></li>
                </ul>
              </div>

              {/* Hours */}
              <div>
                <h4 className="font-semibold mb-3 text-accent" style={{ fontFamily: 'var(--font-accent)' }}>
                  Opening Hours
                </h4>
                <ul className="space-y-2 text-white/50 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                  <li>Mon – Sat: 8:00 AM – 9:00 PM</li>
                  <li>Sunday: 9:00 AM – 6:00 PM</li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-semibold mb-3 text-accent" style={{ fontFamily: 'var(--font-accent)' }}>
                  Get in Touch
                </h4>
                <ul className="space-y-2 text-white/50 text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                  <li>📍 123 Coffee Lane, Bengaluru</li>
                  <li>📞 +91 98765 43210</li>
                  <li>✉️ hello@brewmind.cafe</li>
                </ul>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-white/30 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
                © 2026 BrewMind AI Café. All rights reserved.
              </p>
              <p className="text-white/30 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
                Made with ☕ and AI
              </p>
            </div>
          </div>
        </footer>

        {/* Chatbot FAB & Panel */}
        <ChatFAB onClick={toggleChat} isOpen={chatOpen} />
        <Chatbot isOpen={chatOpen} onClose={() => setChatOpen(false)} />
      </div>
    </CartProvider>
  );
}
