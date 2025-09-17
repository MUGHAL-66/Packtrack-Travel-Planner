import React, { useState, useEffect } from 'react';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';

export function AuthModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentForm, setCurrentForm] = useState<'login' | 'signup'>('login');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#login') {
        setCurrentForm('login');
        setIsOpen(true);
      } else if (hash === '#signup') {
        setCurrentForm('signup');
        setIsOpen(true);
      }
    };

    // Check initial hash
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    // Clear the hash when closing
    if (window.location.hash === '#login' || window.location.hash === '#signup') {
      window.history.pushState('', document.title, window.location.pathname);
    }
  };

  const switchToLogin = () => {
    setCurrentForm('login');
    window.location.hash = '#login';
  };

  const switchToSignup = () => {
    setCurrentForm('signup');
    window.location.hash = '#signup';
  };

  return (
    <>
      <LoginForm
        isOpen={isOpen && currentForm === 'login'}
        onClose={handleClose}
        onSwitchToSignup={switchToSignup}
      />
      <SignupForm
        isOpen={isOpen && currentForm === 'signup'}
        onClose={handleClose}
        onSwitchToLogin={switchToLogin}
      />
    </>
  );
}