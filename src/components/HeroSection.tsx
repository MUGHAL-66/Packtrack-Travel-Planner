import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1683874022998-401ac10b5c62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyJTIwbHV4dXJ5fGVufDF8fHx8MTc1Nzg0Nzk3MHww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Paris",
      subtitle: "City of Lights"
    },
    {
      image: "https://images.unsplash.com/photo-1673912441324-9ee3bd0b6e82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMGJlYWNoJTIwcmVzb3J0fGVufDF8fHx8MTc1Nzg0Nzk2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Maldives",
      subtitle: "Tropical Paradise"
    },
    {
      image: "https://images.unsplash.com/photo-1749849934727-bc57c0bd9dd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdWJhaSUyMGx1eHVyeSUyMHNreWxpbmUlMjBuaWdodHxlbnwxfHx8fDE3NTc4NDc5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Dubai",
      subtitle: "Modern Luxury"
    },
    {
      image: "https://images.unsplash.com/photo-1587018741090-8d31e1d260bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2lzcyUyMGFscHMlMjBsdXh1cnklMjBtb3VudGFpbnxlbnwxfHx8fDE3NTc4NDc5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Swiss Alps",
      subtitle: "Mountain Majesty"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy-deep)]/80 via-[var(--navy-deep)]/60 to-transparent"></div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <div className="glass p-8 lg:p-12 rounded-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="flex items-center space-x-2 mb-6"
              >
                <Sparkles className="h-6 w-6 text-[var(--gold-champagne)]" />
                <span className="text-[var(--gold-champagne)] tracking-wider">LUXURY TRAVEL PLANNING</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-5xl lg:text-7xl mb-6 text-white leading-tight"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Plan Your Journey with{' '}
                <span className="text-[var(--gold-champagne)]">Ease & Luxury</span>
                <Sparkles className="inline-block h-8 w-8 ml-2 text-[var(--gold-champagne)]" />
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="text-xl text-gray-200 mb-8 leading-relaxed"
              >
                Transform your travel dreams into reality with our premium planning experience. 
                Curate unforgettable journeys with precision and elegance.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button 
                  size="lg" 
                  className="bg-[var(--gold-champagne)] text-[var(--navy-deep)] hover:bg-[var(--gold-champagne)]/90 transition-luxury hover-glow group px-8 py-4"
                >
                  Start Planning
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-[var(--gold-champagne)] text-[var(--gold-champagne)] hover:bg-[var(--gold-champagne)] hover:text-[var(--navy-deep)] transition-luxury px-8 py-4"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Learn More
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Content - Current Destination Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="hidden lg:block"
          >
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-2xl mb-2 text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
                Currently Featuring
              </h3>
              <h4 className="text-3xl text-[var(--gold-champagne)] mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
                {slides[currentSlide].title}
              </h4>
              <p className="text-gray-200 text-lg">
                {slides[currentSlide].subtitle}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-luxury ${
              index === currentSlide
                ? 'bg-[var(--gold-champagne)]'
                : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 right-8 text-white/70"
      >
        <div className="flex flex-col items-center space-y-2">
          <span className="text-sm tracking-wider">SCROLL</span>
          <div className="w-px h-8 bg-white/30"></div>
        </div>
      </motion.div>
    </section>
  );
}