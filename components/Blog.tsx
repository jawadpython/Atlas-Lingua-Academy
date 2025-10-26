'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';

const blogPosts = [
  {
    id: 1,
    title: 'How to Stay Motivated When Learning a New Language',
    date: 'Jan 15, 2025',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    preview: 'Discover effective strategies to maintain motivation throughout your language learning journey...',
  },
  {
    id: 2,
    title: 'Top 5 French Phrases for Business Meetings',
    date: 'Jan 10, 2025',
    image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    preview: 'Master these essential French expressions to excel in professional settings...',
  },
  {
    id: 3,
    title: 'Spanish Learning: From Beginner to Intermediate in 90 Days',
    date: 'Jan 5, 2025',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    preview: 'A step-by-step guide to accelerate your Spanish learning progress...',
  },
];

export default function Blog() {
  const { t } = useLanguage();

  return (
    <section id="blog" className="py-24 bg-white relative overflow-hidden">
      {/* Section divider from previous section */}
      <div className="curve-divider"></div>
      
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-28 h-28 bg-gold/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 left-20 w-36 h-36 bg-navy/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-navy mb-6">{t('blog.title')}</h2>
          <div className="w-32 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto rounded-full"></div>
          <p className="text-xl text-navy/70 mt-6 max-w-2xl mx-auto">
            {t('blog.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 120, x: index % 2 === 0 ? -80 : 80, rotateX: 15 }}
              whileInView={{ opacity: 1, y: 0, x: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 1, 
                delay: index * 0.2,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -15, 
                scale: 1.03,
                rotateY: 3,
                transition: { duration: 0.4 }
              }}
              className="group relative"
            >
              <div className="glass-card rounded-2xl overflow-hidden hover-lift relative">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={`${post.title} - Atlas Lingua Academy blog post`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent"></div>
                  
                  {/* Date badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <p className="text-sm font-semibold text-navy">{post.date}</p>
                  </div>
                </div>
                
                <div className="p-8 relative z-10">
                  <h3 className="text-2xl font-display font-bold text-navy mb-4 group-hover:text-gold transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-navy/80 mb-6 leading-relaxed">{post.preview}</p>
                  
                  <motion.a
                    whileHover={{ scale: 1.05, x: 5 }}
                    href="#"
                    className="inline-flex items-center text-gold font-semibold hover:text-navy transition-colors duration-300 group"
                  >
                    Read More 
                    <motion.span
                      className="ml-2 group-hover:translate-x-1 transition-transform duration-300"
                    >
                      →
                    </motion.span>
                  </motion.a>
                </div>
                
                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
