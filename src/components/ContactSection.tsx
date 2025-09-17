import React, { useState } from 'react';
import { Send, Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { motion } from 'motion/react';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
      description: '24/7 Premium Support'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['hello@packtrack.com', 'support@packtrack.com'],
      description: 'Response within 2 hours'
    },
    {
      icon: MapPin,
      title: 'Office',
      details: ['123 Luxury Avenue', 'Manhattan, NY 10001'],
      description: 'Visit our flagship location'
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Mon - Fri: 9:00 - 18:00', 'Sat - Sun: 10:00 - 16:00'],
      description: 'Extended holiday hours'
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1746475470697-f40519dab2bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhaXJwb3J0JTIwbG91bmdlJTIwdHJhdmVsfGVufDF8fHx8MTc1Nzg0Nzk3NHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Luxury Airport Lounge"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--navy-deep)]/90 via-[var(--navy-deep)]/80 to-[var(--navy-deep)]/70"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-12 h-px bg-[var(--gold-champagne)]"></div>
            <span className="text-[var(--gold-champagne)] tracking-wider">GET IN TOUCH</span>
            <div className="w-12 h-px bg-[var(--gold-champagne)]"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6 text-white leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
            Contact Us
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Ready to plan your next luxury adventure? Our travel experts are here to help create your perfect journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl mb-6 text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
                Send us a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm text-gray-300 mb-2">
                      Full Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-[var(--gold-champagne)] focus:ring-[var(--gold-champagne)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-[var(--gold-champagne)] focus:ring-[var(--gold-champagne)]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm text-gray-300 mb-2">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-[var(--gold-champagne)] focus:ring-[var(--gold-champagne)]"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-gray-300 mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your dream destination..."
                    rows={6}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-[var(--gold-champagne)] focus:ring-[var(--gold-champagne)] resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[var(--gold-champagne)] text-[var(--navy-deep)] hover:bg-[var(--gold-champagne)]/90 transition-luxury hover-glow group"
                >
                  Send Message
                  <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="glass p-6 rounded-xl hover-glow transition-luxury"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-[var(--gold-champagne)] rounded-xl mb-4">
                    <info.icon className="h-6 w-6 text-[var(--navy-deep)]" />
                  </div>
                  <h4 className="text-lg text-white mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
                    {info.title}
                  </h4>
                  <div className="space-y-1 mb-2">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-gray-300">
                        {detail}
                      </p>
                    ))}
                  </div>
                  <p className="text-sm text-[var(--gold-champagne)]">
                    {info.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-xl"
            >
              <h4 className="text-lg text-white mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                Follow Our Journey
              </h4>
              <p className="text-gray-300 mb-4">
                Stay connected for travel inspiration and exclusive offers.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="flex items-center justify-center w-10 h-10 bg-white/10 rounded-lg hover:bg-[var(--gold-champagne)] hover:text-[var(--navy-deep)] transition-luxury text-white"
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-xl text-center"
            >
              <h4 className="text-lg text-white mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
                Ready to Start Planning?
              </h4>
              <p className="text-gray-300 mb-4">
                Schedule a complimentary consultation with our travel experts.
              </p>
              <Button
                size="sm"
                className="bg-transparent border border-[var(--gold-champagne)] text-[var(--gold-champagne)] hover:bg-[var(--gold-champagne)] hover:text-[var(--navy-deep)] transition-luxury"
              >
                Book Consultation
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}