'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import DarkModeToggle from './DarkModeToggle';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'courses', 'testimonials', 'blog', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#home', label: t('nav.home') },
    { href: '#about', label: t('nav.about') },
    { href: '#courses', label: t('nav.courses') },
    { href: '#testimonials', label: t('nav.testimonials') },
    { href: '#blog', label: t('nav.blog') },
    { href: '#contact', label: t('nav.contact') },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="text-2xl font-display font-bold text-navy cursor-pointer"
            >
              Atlas Lingua<span className="text-gold"> Academy</span>
            </motion.div>
          </div>

          {/* Desktop Menu */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden md:flex items-center space-x-8"
          >
            {navItems.map((item, index) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;
              
              return (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -2,
                    color: "#FBBF24"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`transition-colors font-medium relative group ${
                    isActive 
                      ? 'nav-link-active' 
                      : 'text-navy hover:text-gold'
                  }`}
                >
                  {item.label}
                  <motion.div
                    className="absolute -bottom-1 left-0 h-0.5 bg-gold"
                    initial={{ width: 0 }}
                    animate={{ width: isActive ? "100%" : 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              );
            })}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="relative"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/90 hover:bg-white text-navy transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span className="text-lg">
                  {language === 'en' ? '🇬🇧' : '🇫🇷'}
                </span>
                <span className="font-semibold">
                  {language === 'en' ? 'EN' : 'FR'}
                </span>
                <motion.span
                  animate={{ rotate: isLanguageMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-sm"
                >
                  ▼
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {isLanguageMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50"
                  >
                    <motion.button
                      whileHover={{ backgroundColor: '#F3F4F6' }}
                      onClick={() => {
                        setLanguage('en');
                        setIsLanguageMenuOpen(false);
                      }}
                      className={`w-full px-4 py-3 text-left flex items-center space-x-3 transition-colors ${
                        language === 'en' ? 'bg-gold/10 text-gold' : 'text-navy'
                      }`}
                    >
                      <span className="text-lg">🇬🇧</span>
                      <span className="font-medium">English</span>
                      {language === 'en' && <span className="ml-auto text-gold">✓</span>}
                    </motion.button>
                    <motion.button
                      whileHover={{ backgroundColor: '#F3F4F6' }}
                      onClick={() => {
                        setLanguage('fr');
                        setIsLanguageMenuOpen(false);
                      }}
                      className={`w-full px-4 py-3 text-left flex items-center space-x-3 transition-colors ${
                        language === 'fr' ? 'bg-gold/10 text-gold' : 'text-navy'
                      }`}
                    >
                      <span className="text-lg">🇫🇷</span>
                      <span className="font-medium">Français</span>
                      {language === 'fr' && <span className="ml-auto text-gold">✓</span>}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
            
            {/* Dark Mode Toggle */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <DarkModeToggle />
            </motion.div>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-navy p-2 rounded-lg hover:bg-white/20 transition-colors"
          >
            <motion.svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              animate={{ rotate: isMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </motion.svg>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ 
            height: isMenuOpen ? "auto" : 0,
            opacity: isMenuOpen ? 1 : 0
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="md:hidden overflow-hidden"
        >
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: isMenuOpen ? 0 : -20 }}
            transition={{ duration: 0.3 }}
            className="pb-4 space-y-2"
          >
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: isMenuOpen ? 1 : 0, 
                  x: isMenuOpen ? 0 : -20 
                }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 px-4 text-navy hover:text-gold hover:bg-white/20 rounded-lg transition-all duration-300"
              >
                {item.label}
              </motion.a>
            ))}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: isMenuOpen ? 1 : 0, 
                y: isMenuOpen ? 0 : 20 
              }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="flex space-x-2 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setLanguage('en')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  language === 'en' 
                    ? 'bg-gradient-to-r from-navy to-navy-light text-white shadow-lg' 
                    : 'bg-white/80 hover:bg-white text-navy'
                }`}
              >
                🇬🇧 EN
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setLanguage('fr')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  language === 'fr' 
                    ? 'bg-gradient-to-r from-navy to-navy-light text-white shadow-lg' 
                    : 'bg-white/80 hover:bg-white text-navy'
                }`}
              >
                🇫🇷 FR
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.nav>
  );
}
