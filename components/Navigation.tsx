import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { Division } from '../types';

interface NavigationProps {
  currentDivision: Division;
}

const Navigation: React.FC<NavigationProps> = ({ currentDivision }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isSoftware = currentDivision === Division.SOFTWARE;

  const navLinks = [
    { name: 'Home', path: isSoftware ? '/software' : '/' },
    { name: 'Services', path: isSoftware ? '/software/services' : '/services' },
    { name: 'Work', path: isSoftware ? '/software/work' : '/work' },
    { name: 'Pricing', path: isSoftware ? '/software/pricing' : '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  const bgColor = isSoftware ? 'bg-brand-dark' : 'bg-white';
  const textColor = isSoftware ? 'text-white' : 'text-brand-dark';
  const hoverColor = isSoftware ? 'hover:text-brand-accent' : 'hover:text-brand-primary';

  return (
    <nav className={`fixed w-full z-50 transition-colors duration-500 ${bgColor} ${isSoftware ? 'border-b border-white/10' : 'border-b border-brand-dark/10'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to={isSoftware ? '/software' : '/'}>
            <Logo inverted={isSoftware} />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors ${textColor} ${hoverColor}`}
              >
                {link.name}
              </Link>
            ))}
            
            <Link to={isSoftware ? '/' : '/software'}>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                        isSoftware 
                        ? 'bg-white text-brand-dark hover:bg-brand-light' 
                        : 'bg-brand-dark text-white hover:bg-brand-primary'
                    }`}
                >
                    {isSoftware ? 'Switch to Marketing' : 'Switch to Software'}
                    <ArrowRight size={14} />
                </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className={textColor}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden ${bgColor}`}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${textColor} ${hoverColor}`}
                >
                  {link.name}
                </Link>
              ))}
               <Link to={isSoftware ? '/' : '/software'} onClick={() => setIsOpen(false)}>
                <div className={`mt-4 mx-3 px-4 py-3 text-center rounded-lg font-bold ${
                     isSoftware 
                     ? 'bg-white text-brand-dark' 
                     : 'bg-brand-dark text-white'
                }`}>
                     {isSoftware ? 'Go to Marketing Agency' : 'Go to Software House'}
                </div>
               </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navigation;