# Atlas Lingua Academy Website

A premium, modern website for Atlas Lingua Academy - a private language academy located in Rabat, Morocco.

## 🎯 Project Overview

This is a complete Next.js 14 website designed for a high-end language academy targeting adult learners and corporate clients. The design emphasizes elegance, professionalism, and trustworthiness.

## 🚀 Features

- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Smooth Animations**: Framer Motion animations throughout the site
- **Bilingual Support**: English and French language switching
- **Modern UI**: Clean, professional design with custom color palette
- **Contact Form**: Functional contact form with success messaging
- **Testimonials Carousel**: Auto-sliding testimonials section
- **Blog Section**: Article cards with engaging previews
- **Interactive Map**: Google Maps integration showing academy location
- **WhatsApp Integration**: Floating WhatsApp button for instant contact
- **Back to Top**: Smooth scroll to top button

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Image Optimization**: Next.js Image component
- **Internationalization**: next-i18next (prepared)

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Courses.tsx         # Courses section
│   ├── Testimonials.tsx    # Testimonials carousel
│   ├── Blog.tsx            # Blog section
│   ├── Contact.tsx         # Contact form & map
│   ├── Footer.tsx          # Footer
│   ├── BackToTop.tsx       # Back to top button
│   └── WhatsAppButton.tsx  # WhatsApp floating button
├── public/
│   └── locales/            # Translation files
│       ├── en/
│       │   └── common.json
│       └── fr/
│           └── common.json
└── package.json
```

## 🎨 Design System

- **Background**: Ivory (#FFF8F0)
- **Primary Color**: Navy (#1F2937)
- **Accent Color**: Gold (#FBBF24)
- **Typography**: Poppins font family
- **Spacing**: Consistent padding and margins
- **Shadows**: Subtle shadows for depth

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm installed

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📱 Sections

1. **Navbar**: Sticky navigation with language switcher
2. **Hero**: Eye-catching hero section with CTA buttons
3. **About**: Philosophy and mission statement
4. **Courses**: Three language courses (English, French, Spanish)
5. **Testimonials**: Auto-sliding testimonials carousel
6. **Blog**: Latest blog posts and insights
7. **Contact**: Contact form and Google Maps
8. **Footer**: Company info and social links

## ✨ Key Features Implementation

- **Framer Motion**: Scroll animations, hover effects, and transitions
- **Responsive Grid**: Mobile-first responsive layouts
- **Form Handling**: Contact form with validation
- **Image Optimization**: Next.js Image component for performance
- **Smooth Scrolling**: Native CSS smooth scroll behavior
- **Accessibility**: Semantic HTML and ARIA labels

## 🌐 Internationalization

The site is prepared for i18n with translation files in:
- `public/locales/en/common.json` - English
- `public/locales/fr/common.json` - French

Language switching is implemented in the Navbar component.

## 📞 Contact Information

- **Address**: 123 Avenue Hassan II, Rabat, Morocco
- **Phone**: +212 (0) 537 123 456
- **Email**: info@atlaslingua.ma
- **WhatsApp**: +212615076815
- **Hours**: Mon - Sat: 9:00 AM - 7:00 PM

## 🎯 Future Enhancements

- Integrate EmailJS or Google Sheets API for form submission
- Add dynamic blog post pages
- Implement course detail pages
- Add student dashboard
- Integrate payment system
- Add live chat functionality
- Implement email newsletter signup

## 📄 License

© 2025 Atlas Lingua Academy. All rights reserved.

## 👨‍💻 Development

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS.
