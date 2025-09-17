import React, { useState, useEffect } from 'react';
import { Plane, Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'My Trips', href: '#trips' },
    { name: 'Blog', href: '#blog' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-luxury ${
      isScrolled 
        ? 'gradient-luxury backdrop-blur-xl border-b border-[var(--gold-champagne)]/20' 
        : 'gradient-luxury'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-gold p-2 rounded-xl">
              <Plane className="h-6 w-6 text-[var(--navy-deep)]" />
            </div>
            <span className="text-2xl font-bold text-white hover:text-[var(--gold-champagne)] transition-luxury" style={{ fontFamily: 'var(--font-playfair)' }}>
              PackTrack
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-white hover:text-[var(--gold-champagne)] transition-luxury relative group px-3 py-2 hover:scale-105"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[var(--gold-champagne)] transition-all duration-300 group-hover:w-full group-hover:shadow-[0_0_10px_rgba(212,175,55,0.5)]"></span>
                </a>
              ))}
            </div>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant="ghost" 
              className="text-white hover:text-[var(--gold-champagne)] hover:bg-white/10 transition-luxury hover:scale-105"
              onClick={() => window.location.href = '#login'}
            >
              Login
            </Button>
            <Button 
              className="bg-[var(--gold-champagne)] text-[var(--navy-deep)] hover:bg-[var(--gold-champagne)]/90 transition-luxury hover-glow hover:scale-105 btn-luxury"
              onClick={() => window.location.href = '#signup'}
            >
              Sign Up
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-[var(--gold-champagne)] transition-luxury"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass rounded-xl mt-2 mb-4 p-4">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-white hover:text-[var(--gold-champagne)] block px-3 py-2 transition-luxury hover:bg-white/10 rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="flex flex-col space-y-2 pt-4">
                <Button 
                  variant="ghost" 
                  className="text-white hover:text-[var(--gold-champagne)] justify-start hover:bg-white/10"
                  onClick={() => {
                    window.location.href = '#login';
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Login
                </Button>
                <Button 
                  className="bg-[var(--gold-champagne)] text-[var(--navy-deep)] hover:bg-[var(--gold-champagne)]/90"
                  onClick={() => {
                    window.location.href = '#signup';
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}