'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

const courses = [
  {
    id: 1,
    name: 'English for Professionals',
    icon: '🇬🇧',
    levels: 'Beginner to Advanced',
    duration: '3-12 months',
    description: 'Comprehensive English training for professional success',
    whoFor: 'Business professionals, executives, and career-focused individuals',
    features: ['Business communication', 'Presentation skills', 'Negotiation techniques', 'Cultural awareness'],
    price: 'From 2,500 MAD/month',
    schedule: 'Flexible scheduling available',
  },
  {
    id: 2,
    name: 'French Excellence',
    icon: '🇫🇷',
    levels: 'Beginner to Advanced',
    duration: '3-12 months',
    description: 'Master the language of culture and business',
    whoFor: 'Professionals working with French-speaking markets',
    features: ['Business French', 'Cultural etiquette', 'Professional writing', 'Speaking confidence'],
    price: 'From 2,500 MAD/month',
    schedule: 'Flexible scheduling available',
  },
  {
    id: 3,
    name: 'Spanish Mastery',
    icon: '🇪🇸',
    levels: 'Beginner to Advanced',
    duration: '3-12 months',
    description: 'Unlock opportunities across the Spanish-speaking world',
    whoFor: 'Professionals expanding into Latin American markets',
    features: ['Business Spanish', 'Regional variations', 'Cultural nuances', 'Professional networking'],
    price: 'From 2,500 MAD/month',
    schedule: 'Flexible scheduling available',
  },
];

export default function Courses() {
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const { t } = useLanguage();

  return (
    <section id="courses" className="py-24 bg-ivory-gradient relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-navy/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gold/3 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-navy mb-6">{t('courses.title')}</h2>
          <div className="w-32 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto rounded-full"></div>
          <p className="text-xl text-navy/70 mt-6 max-w-2xl mx-auto">
            {t('courses.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 100, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -15, 
                scale: 1.02,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              <div className="glass-card rounded-2xl p-8 hover-lift relative overflow-hidden">
                {/* Card background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-2xl"></div>
                
                {/* Icon with enhanced styling */}
                <motion.div 
                  className="text-8xl mb-6 text-center relative z-10"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  {course.icon}
                </motion.div>
                
                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-display font-bold text-navy mb-4 text-center group-hover:text-gold transition-colors duration-300">
                    {course.name}
                  </h3>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center justify-between py-2 px-4 bg-white/30 rounded-lg backdrop-blur-sm">
                      <span className="font-semibold text-navy/80">Levels:</span>
                      <span className="text-navy/70">{course.levels}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 px-4 bg-white/30 rounded-lg backdrop-blur-sm">
                      <span className="font-semibold text-navy/80">Duration:</span>
                      <span className="text-navy/70">{course.duration}</span>
                    </div>
                  </div>
                  
                  <p className="text-navy/80 mb-8 text-center leading-relaxed">
                    {course.description}
                  </p>
                  
                  <motion.button
                    whileHover={{ 
                      scale: 1.05, 
                      y: -3,
                      boxShadow: "0 15px 30px rgba(31, 41, 55, 0.3)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCourse(course)}
                    className="w-full bg-gradient-to-r from-navy to-navy-light text-white py-4 rounded-xl font-semibold hover:from-gold hover:to-gold-light hover:text-navy transition-all duration-300 shadow-lg hover:shadow-xl hover-bounce"
                  >
                    {t('courses.learnMore')}
                  </motion.button>
                </div>
                
                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Course Details Modal */}
        <AnimatePresence>
          {selectedCourse && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedCourse(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <span className="text-6xl">{selectedCourse.icon}</span>
                      <div>
                        <h3 className="text-3xl font-display font-bold text-navy">{selectedCourse.name}</h3>
                        <p className="text-gold font-semibold">{selectedCourse.price}</p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedCourse(null)}
                      className="text-gray-400 hover:text-gray-600 text-2xl"
                    >
                      ×
                    </motion.button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xl font-semibold text-navy mb-3">Who it&apos;s for</h4>
                      <p className="text-gray-700">{selectedCourse.whoFor}</p>
                    </div>

                    <div>
                      <h4 className="text-xl font-semibold text-navy mb-3">What you&apos;ll learn</h4>
                      <ul className="grid grid-cols-2 gap-2">
                        {selectedCourse.features.map((feature: string, index: number) => (
                          <li key={index} className="flex items-center space-x-2 text-gray-700">
                            <span className="text-gold">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-ivory p-4 rounded-lg">
                        <h5 className="font-semibold text-navy mb-2">Duration</h5>
                        <p className="text-gray-700">{selectedCourse.duration}</p>
                      </div>
                      <div className="bg-ivory p-4 rounded-lg">
                        <h5 className="font-semibold text-navy mb-2">Schedule</h5>
                        <p className="text-gray-700">{selectedCourse.schedule}</p>
                      </div>
                    </div>

                    <div className="flex space-x-4 pt-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 bg-gradient-to-r from-gold to-gold-light text-navy py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                      >
                        Book Free Trial
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 bg-navy text-white py-3 rounded-xl font-semibold hover:bg-navy-light transition-all duration-300"
                      >
                        Contact Us
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
