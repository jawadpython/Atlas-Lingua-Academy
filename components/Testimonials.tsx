'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const testimonials = [
  {
    id: 1,
    name: 'Ahmed Alami',
    course: 'English for Professionals',
    text: 'Atlas Lingua Academy transformed my career. The personalized approach helped me achieve fluency in just 6 months.',
    image: '👨‍💼',
    flag: '🇲🇦',
    rating: 5,
  },
  {
    id: 2,
    name: 'Fatima Zahra',
    course: 'French Excellence',
    text: 'Excellent instructors and modern teaching methods. I now feel confident conducting business in French.',
    image: '👩‍💼',
    flag: '🇲🇦',
    rating: 5,
  },
  {
    id: 3,
    name: 'Youssef Benali',
    course: 'Spanish Mastery',
    text: 'The best investment I made for my professional development. Highly recommended!',
    image: '👨‍💻',
    flag: '🇲🇦',
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000); // Increased to 6 seconds for better readability
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-ivory-gradient relative overflow-hidden">
      {/* Section divider from previous section */}
      <div className="wave-divider"></div>
      
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-40 h-40 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-32 h-32 bg-navy/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-navy mb-6">{t('testimonials.title')}</h2>
          <div className="w-32 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto rounded-full"></div>
          <p className="text-xl text-navy/70 mt-6 max-w-2xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 100, scale: 0.8 }}
              animate={{ 
                opacity: index === currentIndex ? 1 : 0, 
                y: index === currentIndex ? 0 : 100,
                scale: index === currentIndex ? 1 : 0.8
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className={`text-center ${index === currentIndex ? 'block' : 'hidden'}`}
            >
              <div className="glass-card rounded-3xl p-12 relative overflow-hidden">
                {/* Quote decoration */}
                <div className="absolute top-8 left-8 text-6xl text-gold/20 font-display">&ldquo;</div>
                <div className="absolute bottom-8 right-8 text-6xl text-gold/20 font-display transform rotate-180">&rdquo;</div>
                
                <motion.div 
                  className="text-8xl mb-8"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {testimonial.image}
                </motion.div>
                
                <p className="text-2xl text-navy/80 mb-8 italic leading-relaxed max-w-3xl mx-auto">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-3">
                    <h4 className="text-2xl font-display font-bold text-navy">{testimonial.name}</h4>
                    <span className="text-2xl">{testimonial.flag}</span>
                  </div>
                  <p className="text-lg text-gold font-semibold">{testimonial.course}</p>
                  <div className="flex items-center justify-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-gold text-xl">★</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Enhanced dots */}
          <div className="flex justify-center mt-12 space-x-4">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-gradient-to-r from-gold to-gold-light shadow-lg' 
                    : 'bg-navy/30 hover:bg-navy/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Partner Logos and Rating */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="mb-8">
            <p className="text-lg text-navy/70 mb-4">Trusted by leading organizations</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="text-2xl font-bold text-navy/50">OCP Group</div>
              <div className="text-2xl font-bold text-navy/50">Attijariwafa Bank</div>
              <div className="text-2xl font-bold text-navy/50">Maroc Telecom</div>
              <div className="text-2xl font-bold text-navy/50">BMCE Bank</div>
            </div>
          </div>
          
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <span className="text-3xl">⭐</span>
              <span className="text-2xl font-bold text-navy">4.9/5</span>
            </div>
            <p className="text-navy/70 font-semibold">Rated by 250+ students</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
