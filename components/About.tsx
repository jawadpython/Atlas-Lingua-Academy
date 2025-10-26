'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Section divider from previous section */}
      <div className="curve-divider"></div>
      
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-20 w-24 h-24 bg-gold/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 left-20 w-32 h-32 bg-navy/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-navy mb-6">{t('about.title')}</h2>
          <div className="w-32 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto rounded-full"></div>
          <p className="text-xl text-navy/70 mt-6 max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100, y: 50 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional language learning classroom at Atlas Lingua Academy"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent"></div>
            </div>
            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold/30 rounded-2xl"></div>
            <div className="absolute -top-2 -left-2 w-full h-full border border-gold/50 rounded-2xl"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100, y: 50 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <p className="text-xl text-navy/80 leading-relaxed">
                {t('about.description1')}
              </p>
              <p className="text-xl text-navy/80 leading-relaxed">
                {t('about.description2')}
              </p>
            </div>
            
            {/* Key features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card rounded-xl p-4 text-center">
                <div className="text-2xl mb-2">🎯</div>
                <h4 className="font-semibold text-navy">{t('about.personalized')}</h4>
                <p className="text-sm text-navy/70">{t('about.personalized.desc')}</p>
              </div>
              <div className="glass-card rounded-xl p-4 text-center">
                <div className="text-2xl mb-2">🏆</div>
                <h4 className="font-semibold text-navy">{t('about.professional')}</h4>
                <p className="text-sm text-navy/70">{t('about.professional.desc')}</p>
              </div>
            </div>
            
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 15px 30px rgba(31, 41, 55, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-navy to-navy-light text-white px-10 py-4 rounded-xl font-semibold hover:from-gold hover:to-gold-light hover:text-navy transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {t('about.learnMore')}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
