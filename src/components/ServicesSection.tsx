import React from 'react';
import { MapPin, Clock, Luggage, Map, Compass, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

export function ServicesSection() {
  const services = [
    {
      icon: Map,
      title: 'Trip Planning',
      description: 'Personalized itineraries crafted by travel experts, tailored to your preferences and desires.',
      features: ['Custom Itineraries', 'Expert Recommendations', 'Local Insights']
    },
    {
      icon: Clock,
      title: 'Countdown Timers',
      description: 'Track your upcoming adventures with elegant countdown timers and milestone notifications.',
      features: ['Visual Countdowns', 'Milestone Alerts', 'Departure Reminders']
    },
    {
      icon: Luggage,
      title: 'Packing Checklists',
      description: 'Smart packing lists that adapt to your destination, duration, and travel style.',
      features: ['Destination-Specific', 'Weather-Adaptive', 'Custom Categories']
    },
    {
      icon: MapPin,
      title: 'Destination Maps',
      description: 'Interactive maps with curated points of interest, hidden gems, and local experiences.',
      features: ['Offline Access', 'Curated POIs', 'Real-time Updates']
    },
    {
      icon: Compass,
      title: 'Travel Guidance',
      description: 'Expert advice and support throughout your journey, from planning to return.',
      features: ['24/7 Support', 'Local Contacts', 'Emergency Assistance']
    },
    {
      icon: Calendar,
      title: 'Event Planning',
      description: 'Coordinate special occasions and experiences during your travels with precision.',
      features: ['Special Events', 'Reservations', 'Experience Booking']
    }
  ];

  return (
    <section className="py-20 gradient-luxury">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="text-[var(--gold-champagne)] tracking-wider">OUR SERVICES</span>
            <div className="w-12 h-px bg-[var(--gold-champagne)]"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6 text-white leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
            What We Offer
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Experience travel planning reimagined. Our comprehensive suite of luxury services ensures every journey is flawlessly executed.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-2xl hover-glow transition-luxury group cursor-pointer"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-[var(--gold-champagne)] rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="h-8 w-8 text-[var(--navy-deep)]" />
              </div>

              <h3 className="text-2xl mb-4 text-white group-hover:text-[var(--gold-champagne)] transition-colors" style={{ fontFamily: 'var(--font-playfair)' }}>
                {service.title}
              </h3>

              <p className="text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-400">
                    <div className="w-1.5 h-1.5 bg-[var(--gold-champagne)] rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[var(--gold-champagne)]/30 transition-colors pointer-events-none"></div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="glass p-8 rounded-2xl inline-block">
            <h3 className="text-2xl mb-4 text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
              Ready to Start Your Journey?
            </h3>
            <p className="text-gray-300 mb-6">
              Join thousands of travelers who trust PackTrack for their luxury travel experiences.
            </p>
            <button className="bg-[var(--gold-champagne)] text-[var(--navy-deep)] px-8 py-3 rounded-lg hover:bg-[var(--gold-champagne)]/90 transition-luxury hover-glow">
              Get Started Today
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}