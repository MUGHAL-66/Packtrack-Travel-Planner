import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { TripsSection } from './components/TripsSection';
import { BlogSection } from './components/BlogSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--beige-soft)]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TripsSection />
      <BlogSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <AuthModal />
    </div>
  );
}