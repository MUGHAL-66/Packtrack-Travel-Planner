import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, X, Sparkles, Shield, Home, Crown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { motion } from 'motion/react';

interface SignupFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
}

export function SignupForm({ isOpen, onClose, onSwitchToLogin }: SignupFormProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    if (!acceptedTerms) {
      alert('Please accept the terms and conditions');
      return;
    }
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Signup attempt:', formData);
    setIsLoading(false);
    // Handle successful signup here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleBackToHome = () => {
    // Clear hash and close modal
    window.history.pushState('', document.title, window.location.pathname);
    onClose();
    // Scroll to top of landing page
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-6xl h-[95vh] sm:h-[750px] max-h-[750px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] bg-gradient-to-br from-white via-[var(--beige-soft)] to-white"
      >
        {/* Navigation Buttons */}
        <div className="absolute top-6 left-6 right-6 z-10 flex justify-between">
          <button
            onClick={handleBackToHome}
            className="p-3 rounded-full glass backdrop-blur-xl text-white hover:bg-white/30 transition-luxury group flex items-center space-x-2"
          >
            <Home className="h-5 w-5" />
            <span className="hidden md:block text-sm font-medium">Back to Home</span>
          </button>
          <button
            onClick={onClose}
            className="p-3 rounded-full glass backdrop-blur-xl text-white hover:bg-white/30 transition-luxury"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex h-full">
          {/* Left Side - Luxury Image */}
          <div className="hidden lg:block lg:w-3/5 relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1661954864180-e61dea14208a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwcml2YXRlJTIwamV0JTIwaW50ZXJpb3IlMjBnb2xkJTIwY2hhbXBhZ25lfGVufDF8fHx8MTc1Nzg0OTEyMHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Luxury Private Jet"
              className="w-full h-full object-cover scale-105 hover:scale-100 transition-all duration-[2s]"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--navy-deep)]/90 via-[var(--navy-deep)]/70 to-transparent"></div>
            
            {/* Floating elements */}
            <div className="absolute top-20 right-10">
              <motion.div
                animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="w-20 h-20 rounded-full glass-dark backdrop-blur-xl flex items-center justify-center"
              >
                <Crown className="h-8 w-8 text-[var(--gold-champagne)]" />
              </motion.div>
            </div>
            
            <div className="absolute bottom-32 left-10">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-16 h-16 rounded-2xl glass-dark backdrop-blur-xl flex items-center justify-center"
              >
                <Sparkles className="h-6 w-6 text-[var(--gold-champagne)]" />
              </motion.div>
            </div>
            
            {/* Overlay Content */}
            <div className="absolute inset-0 flex flex-col justify-center p-12 text-white">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-gold mb-6">
                  <Crown className="h-8 w-8 text-[var(--navy-deep)]" />
                </div>
                
                <h2 className="text-4xl mb-4 gradient-text" style={{ fontFamily: 'var(--font-playfair)' }}>
                  Begin Your
                </h2>
                <h3 className="text-3xl mb-6 text-white/90" style={{ fontFamily: 'var(--font-playfair)' }}>
                  Luxury Journey
                </h3>
                
                <p className="text-lg text-white/80 leading-relaxed mb-8">
                  Join thousands of discerning travelers who trust PackTrack for their extraordinary luxury travel experiences.
                </p>
                
                {/* Premium Benefits */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-3 rounded-xl glass-dark backdrop-blur-sm">
                    <div className="w-3 h-3 rounded-full bg-[var(--gold-champagne)]"></div>
                    <span className="text-white/90">Exclusive luxury destinations</span>
                  </div>
                  <div className="flex items-center space-x-4 p-3 rounded-xl glass-dark backdrop-blur-sm">
                    <div className="w-3 h-3 rounded-full bg-[var(--gold-champagne)]"></div>
                    <span className="text-white/90">Personalized concierge service</span>
                  </div>
                  <div className="flex items-center space-x-4 p-3 rounded-xl glass-dark backdrop-blur-sm">
                    <div className="w-3 h-3 rounded-full bg-[var(--gold-champagne)]"></div>
                    <span className="text-white/90">VIP access & experiences</span>
                  </div>
                  <div className="flex items-center space-x-4 p-3 rounded-xl glass-dark backdrop-blur-sm">
                    <div className="w-3 h-3 rounded-full bg-[var(--gold-champagne)]"></div>
                    <span className="text-white/90">24/7 premium support</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="w-full lg:w-2/5 flex flex-col justify-center p-8 lg:p-12 overflow-y-auto bg-gradient-to-br from-white via-[var(--beige-soft)]/50 to-white relative">
            {/* Decorative elements */}
            <div className="absolute top-10 right-10 w-32 h-32 bg-[var(--gold-champagne)]/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-10 w-24 h-24 bg-[var(--navy-deep)]/5 rounded-full blur-2xl"></div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="max-w-sm mx-auto w-full relative z-10"
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl gradient-gold mb-6">
                  <User className="h-6 w-6 text-[var(--navy-deep)]" />
                </div>
                <h1 className="text-4xl text-[var(--navy-deep)] mb-3" style={{ fontFamily: 'var(--font-playfair)' }}>
                  Create Account
                </h1>
                <p className="text-[var(--muted-foreground)] text-lg">
                  Start your luxury travel journey today
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[var(--gold-champagne)] z-10">
                      <User className="h-4 w-4" />
                    </div>
                    <Input
                      type="text"
                      name="firstName"
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="pl-12 pr-4 h-12 border-2 border-[var(--navy-deep)]/10 focus:border-[var(--gold-champagne)] focus:ring-4 focus:ring-[var(--gold-champagne)]/20 rounded-2xl bg-white/70 backdrop-blur-sm transition-luxury text-[var(--navy-deep)] placeholder:text-[var(--muted-foreground)] hover:border-[var(--gold-champagne)]/50"
                    />
                  </div>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[var(--gold-champagne)] z-10">
                      <User className="h-4 w-4" />
                    </div>
                    <Input
                      type="text"
                      name="lastName"
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="pl-12 pr-4 h-12 border-2 border-[var(--navy-deep)]/10 focus:border-[var(--gold-champagne)] focus:ring-4 focus:ring-[var(--gold-champagne)]/20 rounded-2xl bg-white/70 backdrop-blur-sm transition-luxury text-[var(--navy-deep)] placeholder:text-[var(--muted-foreground)] hover:border-[var(--gold-champagne)]/50"
                    />
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[var(--gold-champagne)] z-10">
                    <Mail className="h-5 w-5" />
                  </div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="pl-14 pr-4 h-12 border-2 border-[var(--navy-deep)]/10 focus:border-[var(--gold-champagne)] focus:ring-4 focus:ring-[var(--gold-champagne)]/20 rounded-2xl bg-white/70 backdrop-blur-sm transition-luxury text-[var(--navy-deep)] placeholder:text-[var(--muted-foreground)] hover:border-[var(--gold-champagne)]/50"
                  />
                </div>

                <div className="relative group">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[var(--gold-champagne)] z-10">
                    <Lock className="h-5 w-5" />
                  </div>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="pl-14 pr-12 h-12 border-2 border-[var(--navy-deep)]/10 focus:border-[var(--gold-champagne)] focus:ring-4 focus:ring-[var(--gold-champagne)]/20 rounded-2xl bg-white/70 backdrop-blur-sm transition-luxury text-[var(--navy-deep)] placeholder:text-[var(--muted-foreground)] hover:border-[var(--gold-champagne)]/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--gold-champagne)] transition-luxury z-10"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                <div className="relative group">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[var(--gold-champagne)] z-10">
                    <Lock className="h-5 w-5" />
                  </div>
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="pl-14 pr-12 h-12 border-2 border-[var(--navy-deep)]/10 focus:border-[var(--gold-champagne)] focus:ring-4 focus:ring-[var(--gold-champagne)]/20 rounded-2xl bg-white/70 backdrop-blur-sm transition-luxury text-[var(--navy-deep)] placeholder:text-[var(--muted-foreground)] hover:border-[var(--gold-champagne)]/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--gold-champagne)] transition-luxury z-10"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                <div className="flex items-start space-x-2 text-sm">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 rounded border-[var(--navy-deep)]/20 text-[var(--gold-champagne)] focus:ring-[var(--gold-champagne)]"
                  />
                  <label htmlFor="terms" className="text-[var(--muted-foreground)] leading-relaxed">
                    I agree to the{' '}
                    <a href="#" className="text-[var(--gold-champagne)] hover:text-[var(--gold-champagne)]/80 transition-colors">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#" className="text-[var(--gold-champagne)] hover:text-[var(--gold-champagne)]/80 transition-colors">
                      Privacy Policy
                    </a>
                  </label>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading || !acceptedTerms}
                  className="w-full h-14 gradient-gold text-[var(--navy-deep)] hover:shadow-[0_10px_40px_rgba(212,175,55,0.4)] transition-luxury rounded-2xl group btn-luxury relative overflow-hidden disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-3 border-[var(--navy-deep)]/20 border-t-[var(--navy-deep)] rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span className="relative z-10 flex items-center justify-center">
                        Create My Account
                        <Crown className="ml-3 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                      </span>
                    </>
                  )}
                </Button>

                {/* Social Login */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[var(--navy-deep)]/10"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-[var(--muted-foreground)]">Or sign up with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-12 border-2 border-[var(--navy-deep)]/15 hover:border-[var(--gold-champagne)] hover:bg-[var(--gold-champagne)]/5 hover:text-[var(--gold-champagne)] transition-luxury rounded-2xl bg-white/50 backdrop-blur-sm group"
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Google
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-12 border-2 border-[var(--navy-deep)]/15 hover:border-[var(--gold-champagne)] hover:bg-[var(--gold-champagne)]/5 hover:text-[var(--gold-champagne)] transition-luxury rounded-2xl bg-white/50 backdrop-blur-sm group"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Apple
                  </Button>
                </div>

                <div className="text-center text-sm text-[var(--muted-foreground)]">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={onSwitchToLogin}
                    className="text-[var(--gold-champagne)] hover:text-[var(--gold-champagne)]/80 transition-colors font-medium"
                  >
                    Sign in
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}