import React from 'react';
import { Plane, Mail, Phone, MapPin, Heart, Coffee } from 'lucide-react';

export function Footer() {
  const footerLinks = {
    about: [
      { name: 'Our Story', href: '#' },
      { name: 'Team', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Awards', href: '#' }
    ],
    quickLinks: [
      { name: 'Home', href: '#home' },
      { name: 'About Us', href: '#about' },
      { name: 'Services', href: '#services' },
      { name: 'My Trips', href: '#trips' },
      { name: 'Contact', href: '#contact' }
    ],
    blog: [
      { name: 'Travel Tips', href: '#' },
      { name: 'Destination Guides', href: '#' },
      { name: 'Luxury Travel', href: '#' },
      { name: 'Sustainability', href: '#' },
      { name: 'Travel News', href: '#' }
    ],
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'GDPR', href: '#' }
    ]
  };

  return (
    <footer className="gradient-luxury pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-[var(--gold-champagne)] p-2 rounded-xl">
                <Plane className="h-6 w-6 text-[var(--navy-deep)]" />
              </div>
              <span className="text-2xl text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
                PackTrack
              </span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Crafting extraordinary travel experiences with precision, elegance, and personalized service since 2020.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="h-4 w-4 text-[var(--gold-champagne)]" />
                <span className="text-sm">hello@packtrack.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="h-4 w-4 text-[var(--gold-champagne)]" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="h-4 w-4 text-[var(--gold-champagne)]" />
                <span className="text-sm">Manhattan, NY 10001</span>
              </div>
            </div>
          </div>

          {/* About Links */}
          <div>
            <h3 className="text-lg text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              About
            </h3>
            <ul className="space-y-3">
              {footerLinks.about.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[var(--gold-champagne)] transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[var(--gold-champagne)] transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog Posts */}
          <div>
            <h3 className="text-lg text-white mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>
              Blog Posts
            </h3>
            <ul className="space-y-3">
              {footerLinks.blog.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[var(--gold-champagne)] transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="glass p-8 rounded-2xl mb-12">
          <div className="text-center">
            <h3 className="text-2xl text-white mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
              Stay Inspired
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter for exclusive travel insights, luxury destination guides, and special offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:border-[var(--gold-champagne)] focus:ring-1 focus:ring-[var(--gold-champagne)] outline-none"
              />
              <button className="bg-[var(--gold-champagne)] text-[var(--navy-deep)] px-6 py-3 rounded-lg hover:bg-[var(--gold-champagne)]/90 transition-luxury hover-glow">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap justify-center md:justify-start gap-6">
              {footerLinks.support.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-400 hover:text-[var(--gold-champagne)] transition-colors text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="text-gray-400 text-sm">
              © 2025 PackTrack. All rights reserved.
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 text-gray-300">
            <span>Crafted with passion</span>
            <Heart className="h-4 w-4 text-red-400 fill-current" />
            <span>and precision</span>
            <Plane className="h-4 w-4 text-[var(--gold-champagne)]" />
            <Coffee className="h-4 w-4 text-[var(--gold-champagne)]" />
          </div>
        </div>
      </div>
    </footer>
  );
}