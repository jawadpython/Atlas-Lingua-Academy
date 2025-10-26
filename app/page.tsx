import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Courses from '@/components/Courses';
import Testimonials from '@/components/Testimonials';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import WhatsAppButton from '@/components/WhatsAppButton';
import StickyCTA from '@/components/StickyCTA';
import PageTransition from '@/components/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      <main className="relative">
        <Navbar />
        <Hero />
        <About />
        <Courses />
        <Testimonials />
        <Blog />
        <Contact />
        <Footer />
        <BackToTop />
        <WhatsAppButton />
        <StickyCTA />
      </main>
    </PageTransition>
  );
}
