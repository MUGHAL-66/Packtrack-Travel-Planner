import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Victoria Sterling',
      role: 'CEO, Sterling Enterprises',
      image: 'https://images.unsplash.com/photo-1494790108755-2616c9e59c0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w2Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHdvbWFuJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzU3ODQ4MjcyfDA&ixlib=rb-4.1.0&q=80&w=150',
      rating: 5,
      quote: 'PackTrack transformed how I approach luxury travel. Every detail was meticulously planned, and the experience exceeded my highest expectations. The level of personalization and attention to detail is unmatched.'
    },
    {
      id: 2,
      name: 'Alexander Chen',
      role: 'Travel Photographer',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w2Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG1hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc1Nzg0ODI3NXww&ixlib=rb-4.1.0&q=80&w=150',
      rating: 5,
      quote: 'As someone who travels professionally, I appreciate the sophisticated approach PackTrack brings to trip planning. Their platform makes complex itineraries feel effortless and elegant.'
    },
    {
      id: 3,
      name: 'Isabella Rodriguez',
      role: 'Art Curator',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w2Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHdvbWFufGVufDF8fHx8MTc1Nzg0ODI3N3ww&ixlib=rb-4.1.0&q=80&w=150',
      rating: 5,
      quote: 'The attention to cultural nuances and hidden gems in each destination is remarkable. PackTrack doesn\'t just plan trips; they curate experiences that resonate with your soul.'
    },
    {
      id: 4,
      name: 'Marcus Thompson',
      role: 'Investment Banker',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w2Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG1hbnxlbnwxfHx8fDE3NTc4NDgyNzl8MA&ixlib=rb-4.1.0&q=80&w=150',
      rating: 5,
      quote: 'Time is my most valuable asset, and PackTrack respects that. Their efficient planning process and flawless execution allow me to focus on what matters most - enjoying the journey.'
    },
    {
      id: 5,
      name: 'Sophia Williams',
      role: 'Fashion Designer',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w2Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHdvbWFuJTIwZmFzaGlvbnxlbnwxfHx8fDE3NTc4NDgyODF8MA&ixlib=rb-4.1.0&q=80&w=150',
      rating: 5,
      quote: 'The aesthetic and functionality of PackTrack perfectly matches my approach to design - beautiful, purposeful, and incredibly refined. Every interaction feels luxurious.'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-[var(--beige-soft)] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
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
            <span className="text-[var(--gold-champagne)] tracking-wider">CLIENT TESTIMONIALS</span>
            <div className="w-12 h-px bg-[var(--gold-champagne)]"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6 text-[var(--navy-deep)] leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
            What Our Clients Say
          </h2>
          <p className="text-xl text-[var(--muted-foreground)] max-w-3xl mx-auto leading-relaxed">
            Discover why discerning travelers choose PackTrack for their luxury journey planning.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 glass p-3 rounded-full hover:bg-[var(--gold-champagne)] hover:text-[var(--navy-deep)] transition-luxury group z-10"
          >
            <ChevronLeft className="h-6 w-6 text-[var(--navy-deep)] group-hover:text-[var(--navy-deep)]" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 glass p-3 rounded-full hover:bg-[var(--gold-champagne)] hover:text-[var(--navy-deep)] transition-luxury group z-10"
          >
            <ChevronRight className="h-6 w-6 text-[var(--navy-deep)] group-hover:text-[var(--navy-deep)]" />
          </button>

          {/* Testimonial Cards */}
          <div className="relative h-96 flex items-center">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: index === currentTestimonial ? 1 : 0,
                  scale: index === currentTestimonial ? 1 : 0.8,
                  x: index === currentTestimonial ? 0 : index < currentTestimonial ? -100 : 100
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className={`absolute inset-0 flex items-center justify-center ${
                  index === currentTestimonial ? 'z-10' : 'z-0'
                }`}
              >
                <div className="glass p-12 rounded-3xl text-center max-w-2xl">
                  {/* Quote Icon */}
                  <Quote className="h-12 w-12 text-[var(--gold-champagne)] mx-auto mb-6" />

                  {/* Rating */}
                  <div className="flex items-center justify-center space-x-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-[var(--gold-champagne)] fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-xl text-[var(--navy-deep)] mb-8 leading-relaxed italic" style={{ fontFamily: 'var(--font-playfair)' }}>
                    "{testimonial.quote}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center justify-center space-x-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-[var(--gold-champagne)]"
                    />
                    <div className="text-left">
                      <div className="text-lg text-[var(--navy-deep)]" style={{ fontFamily: 'var(--font-playfair)' }}>
                        {testimonial.name}
                      </div>
                      <div className="text-[var(--muted-foreground)]">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-luxury ${
                  index === currentTestimonial
                    ? 'bg-[var(--gold-champagne)]'
                    : 'bg-[var(--navy-deep)]/20 hover:bg-[var(--navy-deep)]/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="flex items-center justify-center space-x-8 mt-16 opacity-60"
        >
          <div className="text-center">
            <div className="text-2xl text-[var(--navy-deep)]" style={{ fontFamily: 'var(--font-playfair)' }}>4.9/5</div>
            <div className="text-sm text-[var(--muted-foreground)]">Average Rating</div>
          </div>
          <div className="w-px h-8 bg-[var(--navy-deep)]/20"></div>
          <div className="text-center">
            <div className="text-2xl text-[var(--navy-deep)]" style={{ fontFamily: 'var(--font-playfair)' }}>50K+</div>
            <div className="text-sm text-[var(--muted-foreground)]">Happy Clients</div>
          </div>
          <div className="w-px h-8 bg-[var(--navy-deep)]/20"></div>
          <div className="text-center">
            <div className="text-2xl text-[var(--navy-deep)]" style={{ fontFamily: 'var(--font-playfair)' }}>99%</div>
            <div className="text-sm text-[var(--muted-foreground)]">Satisfaction Rate</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}