import React from 'react';
import { Eye, Calendar, Clock, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';

export function TripsSection() {
  const trips = [
    {
      id: 1,
      destination: 'Santorini, Greece',
      image: 'https://images.unsplash.com/photo-1673912441324-9ee3bd0b6e82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxkaXZlcyUyMGx1eHVyeSUyMGJlYWNoJTIwcmVzb3J0fGVufDF8fHx8MTc1Nzg0Nzk2OXww&ixlib=rb-4.1.0&q=80&w=1080',
      daysLeft: 45,
      duration: '7 Days',
      packingProgress: 75,
      status: 'Planning Complete'
    },
    {
      id: 2,
      destination: 'Tokyo, Japan',
      image: 'https://images.unsplash.com/photo-1749849934727-bc57c0bd9dd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdWJhaSUyMGx1eHVyeSUyMHNreWxpbmUlMjBuaWdodHxlbnwxfHx8fDE3NTc4NDc5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      daysLeft: 120,
      duration: '10 Days',
      packingProgress: 25,
      status: 'Itinerary Building'
    },
    {
      id: 3,
      destination: 'Swiss Alps',
      image: 'https://images.unsplash.com/photo-1587018741090-8d31e1d260bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2lzcyUyMGFscHMlMjBsdXh1cnklMjBtb3VudGFpbnxlbnwxfHx8fDE3NTc4NDc5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      daysLeft: 85,
      duration: '5 Days',
      packingProgress: 50,
      status: 'Booking Flights'
    },
    {
      id: 4,
      destination: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1683874022998-401ac10b5c62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGVpZmZlbCUyMHRvd2VyJTIwbHV4dXJ5fGVufDF8fHx8MTc1Nzg0Nzk3MHww&ixlib=rb-4.1.0&q=80&w=1080',
      daysLeft: 200,
      duration: '14 Days',
      packingProgress: 15,
      status: 'Initial Planning'
    }
  ];

  return (
    <section id="trips" className="py-20 bg-[var(--beige-soft)]">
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
            <span className="text-[var(--gold-champagne)] tracking-wider">YOUR JOURNEY DASHBOARD</span>
            <div className="w-12 h-px bg-[var(--gold-champagne)]"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6 text-[var(--navy-deep)] leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
            My Trips
          </h2>
          <p className="text-xl text-[var(--muted-foreground)] max-w-3xl mx-auto leading-relaxed">
            Track all your upcoming adventures in one elegant dashboard. Monitor progress, countdowns, and preparations with luxury precision.
          </p>
        </motion.div>

        {/* Trips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {trips.map((trip, index) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="glass rounded-2xl overflow-hidden hover-glow transition-luxury group cursor-pointer"
            >
              {/* Trip Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={trip.image}
                  alt={trip.destination}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Countdown Overlay */}
                <div className="absolute top-4 right-4 glass px-3 py-2 rounded-lg">
                  <div className="flex items-center space-x-1 text-white">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">{trip.daysLeft} days</span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 left-4 bg-[var(--gold-champagne)] text-[var(--navy-deep)] px-3 py-1 rounded-full text-xs">
                  {trip.status}
                </div>
              </div>

              {/* Trip Details */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl text-[var(--navy-deep)] group-hover:text-[var(--gold-champagne)] transition-colors" style={{ fontFamily: 'var(--font-playfair)' }}>
                    {trip.destination}
                  </h3>
                  <div className="flex items-center text-[var(--muted-foreground)] text-sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    {trip.duration}
                  </div>
                </div>

                {/* Progress Section */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--muted-foreground)]">Packing Progress</span>
                    <span className="text-[var(--navy-deep)]">{trip.packingProgress}%</span>
                  </div>
                  <Progress value={trip.packingProgress} className="h-2" />
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-[var(--muted-foreground)]">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Ready to travel</span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-[var(--gold-champagne)] text-[var(--gold-champagne)] hover:bg-[var(--gold-champagne)] hover:text-[var(--navy-deep)] transition-luxury"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View Trip
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dashboard Preview Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="glass p-8 rounded-2xl inline-block">
            <h3 className="text-2xl mb-4 text-[var(--navy-deep)]" style={{ fontFamily: 'var(--font-playfair)' }}>
              Experience the Full Dashboard
            </h3>
            <p className="text-[var(--muted-foreground)] mb-6 max-w-md">
              Unlock advanced trip management features, collaborative planning, and real-time updates.
            </p>
            <Button className="bg-[var(--gold-champagne)] text-[var(--navy-deep)] hover:bg-[var(--gold-champagne)]/90 transition-luxury hover-glow px-8">
              Access Full Dashboard
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}