'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      
      // Show CTA when user has scrolled past 50% of the page
      if (scrollTop > windowHeight * 0.5 && scrollTop < docHeight - windowHeight - 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100, scale: 0.8 }}
      animate={{ 
        opacity: isVisible ? 1 : 0, 
        y: isVisible ? 0 : 100,
        scale: isVisible ? 1 : 0.8
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`sticky-cta ${isVisible ? 'visible' : ''} md:hidden`}
    >
      <motion.button
        onClick={scrollToContact}
        className="bg-gradient-to-r from-gold to-gold-light text-navy px-6 py-4 rounded-full font-semibold shadow-2xl hover:shadow-gold/25 transition-all duration-300 flex items-center space-x-2"
        whileHover={{ 
          scale: 1.05,
          boxShadow: "0 20px 40px rgba(251, 191, 36, 0.4)"
        }}
        whileTap={{ scale: 0.95 }}
        animate={{ 
          boxShadow: [
            "0 10px 30px rgba(251, 191, 36, 0.3)",
            "0 15px 35px rgba(251, 191, 36, 0.4)",
            "0 10px 30px rgba(251, 191, 36, 0.3)"
          ]
        }}
        transition={{ 
          boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <span>📚</span>
        <span>Book Free Trial</span>
        <motion.span
          animate={{ x: [0, 3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          →
        </motion.span>
      </motion.button>
    </motion.div>
  );
}
