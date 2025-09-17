import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Calendar, User, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

export function BlogSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const blogPosts = [
    {
      id: 1,
      title: 'The Ultimate Guide to Luxury Travel in Southeast Asia',
      excerpt: 'Discover hidden gems, exclusive resorts, and cultural experiences that define luxury travel in this exotic region.',
      image: 'https://images.unsplash.com/photo-1520285774798-2f1616131a68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB0cmF2ZWwlMjBibG9nJTIwbGlmZXN0eWxlfGVufDF8fHx8MTc1Nzg0Nzk3NHww&ixlib=rb-4.1.0&q=80&w=1080',
      author: 'Sarah Mitchell',
      date: 'January 15, 2025',
      category: 'Destinations',
      readTime: '8 min read'
    },
    {
      id: 2,
      title: 'Planning the Perfect European Grand Tour',
      excerpt: 'From Paris to Rome, Vienna to Barcelona - create an unforgettable journey through Europe\'s most captivating cities.',
      image: 'https://images.unsplash.com/photo-1683874022998-401ac10b5c62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyJTIwbHV4dXJ5fGVufDF8fHx8MTc1Nzg0Nzk3MHww&ixlib=rb-4.1.0&q=80&w=1080',
      author: 'James Harrison',
      date: 'January 12, 2025',
      category: 'Travel Tips',
      readTime: '12 min read'
    },
    {
      id: 3,
      title: 'Sustainable Luxury: Eco-Conscious Travel That Doesn\'t Compromise',
      excerpt: 'Explore how to maintain luxury standards while making environmentally responsible travel choices.',
      image: 'https://images.unsplash.com/photo-1587018741090-8d31e1d260bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2lzcyUyMGFscHMlMjBsdXh1cnklMjBtb3VudGFpbnxlbnwxfHx8fDE3NTc4NDc5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      author: 'Emma Rodriguez',
      date: 'January 10, 2025',
      category: 'Sustainability',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Business Class vs First Class: A Luxury Traveler\'s Guide',
      excerpt: 'Compare amenities, services, and value to make the best choice for your next long-haul flight.',
      image: 'https://images.unsplash.com/photo-1713778816725-2dcf3355562f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB0cmF2ZWwlMjBhaXJwbGFuZSUyMGJ1c2luZXNzJTIwY2xhc3N8ZW58MXx8fHwxNTc4NDc5Njl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      author: 'Michael Chen',
      date: 'January 8, 2025',
      category: 'Travel Tips',
      readTime: '10 min read'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(blogPosts.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(blogPosts.length / 3)) % Math.ceil(blogPosts.length / 3));
  };

  const getVisiblePosts = () => {
    const startIndex = currentSlide * 3;
    return blogPosts.slice(startIndex, startIndex + 3);
  };

  return (
    <section id="blog" className="py-20 gradient-luxury">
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
            <span className="text-[var(--gold-champagne)] tracking-wider">TRAVEL INSIGHTS</span>
            <div className="w-12 h-px bg-[var(--gold-champagne)]"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6 text-white leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
            Latest from Our Blog
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Expert insights, destination guides, and luxury travel tips to inspire your next adventure.
          </p>
        </motion.div>

        {/* Blog Slider */}
        <div className="relative">
          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex space-x-4">
              <button
                onClick={prevSlide}
                className="glass p-3 rounded-full hover:bg-[var(--gold-champagne)] hover:text-[var(--navy-deep)] transition-luxury group"
              >
                <ArrowLeft className="h-5 w-5 text-white group-hover:text-[var(--navy-deep)]" />
              </button>
              <button
                onClick={nextSlide}
                className="glass p-3 rounded-full hover:bg-[var(--gold-champagne)] hover:text-[var(--navy-deep)] transition-luxury group"
              >
                <ArrowRight className="h-5 w-5 text-white group-hover:text-[var(--navy-deep)]" />
              </button>
            </div>

            <div className="hidden md:flex space-x-2">
              {Array.from({ length: Math.ceil(blogPosts.length / 3) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-luxury ${
                    index === currentSlide
                      ? 'bg-[var(--gold-champagne)]'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Blog Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {getVisiblePosts().map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="glass rounded-2xl overflow-hidden hover-glow transition-luxury group cursor-pointer"
              >
                {/* Featured Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-[var(--gold-champagne)] text-[var(--navy-deep)] px-3 py-1 rounded-full text-xs">
                    {post.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl mb-3 text-white group-hover:text-[var(--gold-champagne)] transition-colors leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
                    {post.title}
                  </h3>

                  <p className="text-gray-300 mb-4 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Meta Information */}
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                    <span>{post.readTime}</span>
                  </div>

                  {/* Read More Button */}
                  <Button
                    variant="ghost"
                    className="text-[var(--gold-champagne)] hover:text-white hover:bg-[var(--gold-champagne)]/20 transition-luxury p-0 group/button"
                  >
                    Read More
                    <ChevronRight className="ml-1 h-4 w-4 group-hover/button:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button 
              size="lg" 
              className="bg-[var(--gold-champagne)] text-[var(--navy-deep)] hover:bg-[var(--gold-champagne)]/90 transition-luxury hover-glow px-8"
            >
              View All Articles
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}