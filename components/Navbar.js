'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/cartContext';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function Navbar({ onChatToggle, chatOpen }) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    let lastScroll = 0;
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 60);
      lastScroll = currentScroll;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, link) => {
    e.preventDefault();
    if (link === 'Queue') {
      router.push('/queue');
      setMobileMenuOpen(false);
      return;
    }

    if (pathname !== '/') {
      router.push(link === 'Menu' || link === 'Specials' ? '/#menu-section' : '/');
      setMobileMenuOpen(false);
      return;
    }

    if (link === 'Menu' || link === 'Specials') {
      document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const onLogoClick = (e) => {
    e.preventDefault();
    if (pathname !== '/') {
      router.push('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass py-2 shadow-lg'
            : 'bg-transparent py-4'
        }`}
        id="main-navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={onLogoClick} className="flex items-center gap-2 group cursor-pointer">
            <span className="text-2xl">☕</span>
            <span
              className={`font-display text-xl font-bold transition-colors duration-300 ${
                scrolled ? 'text-white' : 'text-primary'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              BrewMind
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Menu', 'Specials', 'Queue', 'About'].map((link) => (
              <button
                key={link}
                onClick={(e) => handleNavClick(e, link)}
                className={`text-sm font-medium tracking-wide transition-all duration-200 hover:opacity-80 cursor-pointer ${
                  scrolled ? 'text-white/90 hover:text-white' : 'text-primary/80 hover:text-primary'
                }`}
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button
              className={`p-2 rounded-full transition-all duration-200 cursor-pointer ${
                scrolled
                  ? 'text-white/80 hover:text-white hover:bg-white/10'
                  : 'text-primary/70 hover:text-primary hover:bg-primary/5'
              }`}
              aria-label="Search"
              id="search-btn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>

            {/* Chat Toggle */}
            <button
              onClick={onChatToggle}
              className={`p-2 rounded-full transition-all duration-200 relative cursor-pointer ${
                scrolled
                  ? 'text-white/80 hover:text-white hover:bg-white/10'
                  : 'text-primary/70 hover:text-primary hover:bg-primary/5'
              }`}
              aria-label="Toggle chat"
              id="chat-toggle-btn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </button>

            {/* Cart */}
            <button
              className={`p-2 rounded-full transition-all duration-200 relative cursor-pointer ${
                scrolled
                  ? 'text-white/80 hover:text-white hover:bg-white/10'
                  : 'text-primary/70 hover:text-primary hover:bg-primary/5'
              }`}
              aria-label="Cart"
              id="cart-btn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center"
                    style={{ fontFamily: 'var(--font-accent)' }}
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-full transition-all duration-200 cursor-pointer ${
                scrolled
                  ? 'text-white/80 hover:text-white'
                  : 'text-primary/70 hover:text-primary'
              }`}
              aria-label="Menu"
              id="mobile-menu-btn"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {mobileMenuOpen ? (
                  <>
                    <path d="M18 6L6 18" />
                    <path d="M6 6l12 12" />
                  </>
                ) : (
                  <>
                    <path d="M3 12h18" />
                    <path d="M3 6h18" />
                    <path d="M3 18h18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-[280px] bg-bg z-50 shadow-2xl md:hidden"
            >
              <div className="p-6">
                <div className="flex items-center gap-2 mb-8">
                  <span className="text-3xl">☕</span>
                  <span className="font-bold text-2xl text-primary" style={{ fontFamily: 'var(--font-display)' }}>
                    BrewMind
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  {['Home', 'Menu', 'Specials', 'Queue', 'About'].map((link, i) => (
                    <motion.button
                      key={link}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      onClick={(e) => handleNavClick(e, link)}
                      className="text-left py-3 px-4 rounded-xl text-primary/80 hover:text-primary hover:bg-secondary/50 transition-all font-medium cursor-pointer"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {link}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
