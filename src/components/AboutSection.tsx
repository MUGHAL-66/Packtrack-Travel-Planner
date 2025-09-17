import React from 'react';
import { Download, Globe, Users, Award } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';

export function AboutSection() {
  const stats = [
    { icon: Globe, number: '150+', label: 'Destinations' },
    { icon: Users, number: '50K+', label: 'Happy Travelers' },
    { icon: Award, number: '25+', label: 'Awards Won' },
  ];

  return (
    <section id="about" className="py-20 bg-[var(--beige-soft)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="glass rounded-2xl overflow-hidden hover-glow transition-luxury">
                  <img
                    src="https://images.unsplash.com/photo-1741795854922-87217b375e79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB0cmF2ZWwlMjB3b3JsZCUyMG1hcCUyMHN1aXRjYXNlfGVufDF8fHx8MTc1Nzg0Nzk3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="World Map with Suitcase"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="glass rounded-2xl overflow-hidden hover-glow transition-luxury">
                  <img
                    src="https://images.unsplash.com/photo-1713778816725-2dcf3355562f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB0cmF2ZWwlMjBhaXJwbGFuZSUyMGJ1c2luZXNzJTIwY2xhc3N8ZW58MXx8fHwxNTc4NDc5Njl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Luxury Airplane"
                    className="w-full h-32 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="glass rounded-2xl overflow-hidden hover-glow transition-luxury">
                  <img
                    src="https://images.unsplash.com/photo-1520285774798-2f1616131a68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB0cmF2ZWwlMjBibG9nJTIwbGlmZXN0eWxlfGVufDF8fHx8MTc1Nzg0Nzk3NHww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Travel Planning"
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="glass rounded-2xl overflow-hidden hover-glow transition-luxury">
                  <img
                    src="https://images.unsplash.com/photo-1746475470697-f40519dab2bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBhaXJwb3J0JTIwbG91bmdlJTIwdHJhdmVsfGVufDF8fHx8MTc1Nzg0Nzk3NHww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Luxury Airport Lounge"
                    className="w-full h-36 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-8 -right-8 glass p-6 rounded-2xl">
              <div className="grid grid-cols-3 gap-4 text-center">
                {stats.map((stat, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <stat.icon className="h-6 w-6 text-[var(--gold-champagne)] mb-2" />
                    <div className="text-2xl text-[var(--navy-deep)]" style={{ fontFamily: 'var(--font-playfair)' }}>
                      {stat.number}
                    </div>
                    <div className="text-xs text-[var(--muted-foreground)]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center space-x-2 mb-4"
              >
                <div className="w-12 h-px bg-[var(--gold-champagne)]"></div>
                <span className="text-[var(--gold-champagne)] tracking-wider">ABOUT PACKTRACK</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                viewport={{ once: true }}
                className="text-4xl lg:text-5xl mb-6 text-[var(--navy-deep)] leading-tight"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Crafting Extraordinary Travel Experiences
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-4 text-lg text-[var(--muted-foreground)] leading-relaxed"
              >
                <p>
                  At PackTrack, we believe that every journey should be as exceptional as the destination itself. 
                  Our premium travel planning platform combines cutting-edge technology with personalized service 
                  to create unforgettable experiences.
                </p>
                <p>
                  Since our founding, we've helped thousands of discerning travelers discover the world's most 
                  beautiful destinations while ensuring every detail is meticulously planned and executed with luxury in mind.
                </p>
                <p>
                  From intimate getaways to grand adventures, we transform your travel dreams into reality, 
                  one extraordinary journey at a time.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button 
                size="lg" 
                className="bg-[var(--gold-champagne)] text-[var(--navy-deep)] hover:bg-[var(--gold-champagne)]/90 transition-luxury hover-glow group px-8"
              >
                <Download className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Download App
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-[var(--navy-deep)] text-[var(--navy-deep)] hover:bg-[var(--navy-deep)] hover:text-white transition-luxury px-8"
              >
                Learn Our Story
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}