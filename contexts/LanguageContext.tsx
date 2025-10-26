'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation data
const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.courses': 'Courses',
    'nav.testimonials': 'Testimonials',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'Master Languages,',
    'hero.subtitle': 'Master Opportunities',
    'hero.description': 'Professional language training for adults and organizations in Rabat',
    'hero.explore': 'Explore Courses',
    'hero.trial': 'Book a Free Trial',
    
    // About
    'about.title': 'Our Philosophy',
    'about.subtitle': 'We believe in empowering individuals through language mastery, creating bridges between cultures and opportunities',
    'about.description1': 'At Atlas Lingua Academy, we believe that language mastery opens doors to unlimited opportunities. Our mission is to help adults and professionals communicate confidently in a globalized world.',
    'about.description2': 'We combine proven teaching methodologies with personalized attention to ensure your success. Whether you\'re looking to advance your career, expand your business globally, or simply pursue a personal goal, we\'re here to guide you every step of the way.',
    'about.personalized': 'Personalized',
    'about.personalized.desc': 'Tailored approach',
    'about.professional': 'Professional',
    'about.professional.desc': 'Industry-focused',
    'about.learnMore': 'Learn More About Us',
    
    // Courses
    'courses.title': 'Our Courses',
    'courses.subtitle': 'Choose from our comprehensive language programs designed for professional success',
    'courses.learnMore': 'Learn More',
    'courses.levels': 'Levels',
    'courses.duration': 'Duration',
    
    // Testimonials
    'testimonials.title': 'What Our Students Say',
    'testimonials.subtitle': 'Hear from our successful students who have transformed their careers through language mastery',
    
    // Blog
    'blog.title': 'Latest Insights',
    'blog.subtitle': 'Stay updated with expert tips, strategies, and insights for your language learning journey',
    'blog.readMore': 'Read More',
    
    // Contact
    'contact.title': 'Get in Touch',
    'contact.subtitle': 'Ready to start your language learning journey? We\'re here to help you succeed',
    'contact.form.title': 'Send us a message',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.course': 'Course Interest',
    'contact.form.message': 'Message',
    'contact.form.send': 'Send Message',
    'contact.info.title': 'Contact Information',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Phone',
    'contact.info.address': 'Address',
    'contact.info.hours': 'Hours',
    
    // Footer
    'footer.description': 'Empowering professionals and organizations in Rabat with world-class language education.',
    'footer.quickLinks': 'Quick Links',
    'footer.connect': 'Connect With Us',
    'footer.copyright': '© 2025 Atlas Lingua Academy. All rights reserved.',
    
    // Common
    'common.backToTop': 'Back to Top',
    'common.bookTrial': 'Book Free Trial',
  },
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'À Propos',
    'nav.courses': 'Cours',
    'nav.testimonials': 'Témoignages',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'Maîtrisez les Langues,',
    'hero.subtitle': 'Maîtrisez les Opportunités',
    'hero.description': 'Formation linguistique professionnelle pour adultes et organisations à Rabat',
    'hero.explore': 'Explorer les Cours',
    'hero.trial': 'Réserver un Essai Gratuit',
    
    // About
    'about.title': 'Notre Philosophie',
    'about.subtitle': 'Nous croyons en l\'autonomisation des individus grâce à la maîtrise des langues, créant des ponts entre les cultures et les opportunités',
    'about.description1': 'Chez Atlas Lingua Academy, nous croyons que la maîtrise des langues ouvre des portes à des opportunités illimitées. Notre mission est d\'aider les adultes et les professionnels à communiquer en toute confiance dans un monde globalisé.',
    'about.description2': 'Nous combinons des méthodologies d\'enseignement éprouvées avec une attention personnalisée pour assurer votre succès. Que vous cherchiez à faire progresser votre carrière, à étendre votre entreprise à l\'échelle mondiale, ou simplement à poursuivre un objectif personnel, nous sommes là pour vous guider à chaque étape.',
    'about.personalized': 'Personnalisé',
    'about.personalized.desc': 'Approche sur mesure',
    'about.professional': 'Professionnel',
    'about.professional.desc': 'Axé sur l\'industrie',
    'about.learnMore': 'En Savoir Plus Sur Nous',
    
    // Courses
    'courses.title': 'Nos Cours',
    'courses.subtitle': 'Choisissez parmi nos programmes linguistiques complets conçus pour le succès professionnel',
    'courses.learnMore': 'En Savoir Plus',
    'courses.levels': 'Niveaux',
    'courses.duration': 'Durée',
    
    // Testimonials
    'testimonials.title': 'Ce Que Disent Nos Étudiants',
    'testimonials.subtitle': 'Écoutez nos étudiants qui ont transformé leur carrière grâce à la maîtrise des langues',
    
    // Blog
    'blog.title': 'Dernières Perspectives',
    'blog.subtitle': 'Restez à jour avec les conseils d\'experts, stratégies et perspectives pour votre parcours d\'apprentissage des langues',
    'blog.readMore': 'Lire Plus',
    
    // Contact
    'contact.title': 'Contactez-Nous',
    'contact.subtitle': 'Prêt à commencer votre parcours d\'apprentissage des langues ? Nous sommes là pour vous aider à réussir',
    'contact.form.title': 'Envoyez-nous un message',
    'contact.form.name': 'Nom',
    'contact.form.email': 'Email',
    'contact.form.course': 'Intérêt de Cours',
    'contact.form.message': 'Message',
    'contact.form.send': 'Envoyer le Message',
    'contact.info.title': 'Informations de Contact',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Téléphone',
    'contact.info.address': 'Adresse',
    'contact.info.hours': 'Heures',
    
    // Footer
    'footer.description': 'Autonomiser les professionnels et les organisations à Rabat avec une éducation linguistique de classe mondiale.',
    'footer.quickLinks': 'Liens Rapides',
    'footer.connect': 'Connectez-Vous Avec Nous',
    'footer.copyright': '© 2025 Atlas Lingua Academy. Tous droits réservés.',
    
    // Common
    'common.backToTop': 'Retour en Haut',
    'common.bookTrial': 'Réserver Essai Gratuit',
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    // Load language preference from localStorage
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'fr')) {
      setLanguage(savedLanguage);
    }
  }, []);

  const handleSetLanguage = (lang: string) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return (translations as any)[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
