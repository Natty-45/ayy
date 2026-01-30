import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  inverted?: boolean;
}

const Logo: React.FC<LogoProps> = ({ inverted = false }) => {
  return (
    <div className="flex items-center gap-2 font-bold text-xl tracking-tighter cursor-pointer">
      <motion.div
        className={`w-8 h-8 rounded-tr-xl rounded-bl-xl flex items-center justify-center ${inverted ? 'bg-white text-brand-dark' : 'bg-brand-primary text-white'}`}
        whileHover={{ rotate: 180 }}
        transition={{ duration: 0.5 }}
      >
        A
      </motion.div>
      <span className={inverted ? 'text-white' : 'text-brand-dark'}>
        AYAAN <span className={inverted ? 'text-brand-primary' : 'text-brand-primary'}>DIGITAL</span>
      </span>
    </div>
  );
};

export default Logo;