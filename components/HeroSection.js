'use client';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const scrollToMenu = () => {
    document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="hero-section">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-[#3a2320] to-[#2a1a18]" />
      
      {/* Animated coffee bean patterns */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              y: [0, -20, 0],
              rotate: [0, 10, 0],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.8,
            }}
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
          >
            ☕
          </motion.div>
        ))}
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium tracking-wider mb-6 border border-accent/30"
            style={{
              background: 'rgba(198, 142, 90, 0.15)',
              color: '#C68E5A',
              fontFamily: 'var(--font-accent)',
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            ✨ AI-Powered Café Experience
          </motion.span>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-display)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Brew Your
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-[#d4a06e] to-accent">
            Perfect Day
          </span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ fontFamily: 'var(--font-body)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Discover handcrafted beverages, AI-curated recommendations, and a café
          experience that knows you. Every sip, perfectly personalized.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button
            onClick={scrollToMenu}
            className="group relative px-8 py-4 bg-accent hover:bg-accent-light text-white font-semibold rounded-full text-lg overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(198,142,90,0.4)] cursor-pointer"
            style={{ fontFamily: 'var(--font-accent)' }}
            id="hero-cta"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore Menu
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17l9.2-9.2M17 17V7H7" />
              </svg>
            </span>
          </button>

          <button
            onClick={scrollToMenu}
            className="px-8 py-4 text-white/70 hover:text-white font-medium rounded-full text-lg border border-white/20 hover:border-white/40 transition-all duration-300 cursor-pointer"
            style={{ fontFamily: 'var(--font-accent)' }}
            id="hero-secondary-cta"
          >
            Today&apos;s Specials
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="flex items-center justify-center gap-8 sm:gap-16 mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {[
            { value: '25+', label: 'Menu Items' },
            { value: '4.8', label: 'Avg Rating' },
            { value: '10K+', label: 'Happy Cups' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div
                className="text-2xl sm:text-3xl font-bold text-accent"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {value}
              </div>
              <div
                className="text-xs sm:text-sm text-white/40 mt-1 tracking-wider uppercase"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
          <motion.div
            className="w-1.5 h-3 bg-accent rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
