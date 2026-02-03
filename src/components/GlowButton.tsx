import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlowButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'default' | 'lg';
  className?: string;
  onClick?: () => void;
}

const GlowButton = ({ 
  children, 
  variant = 'primary', 
  size = 'default',
  className = '',
  onClick 
}: GlowButtonProps) => {
  const baseStyles = "relative font-mono font-medium rounded-lg transition-all duration-300 overflow-hidden";
  
  const variants = {
    primary: "bg-neon-green text-black hover:bg-neon-green/90",
    secondary: "bg-transparent border border-neon-green/50 text-neon-green hover:bg-neon-green/10"
  };

  const sizes = {
    default: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base"
  };

  return (
    <motion.button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Glow effect */}
      {variant === 'primary' && (
        <motion.div
          className="absolute inset-0 bg-neon-green blur-xl opacity-50"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 0.7 }}
          transition={{ duration: 0.3 }}
        />
      )}
      
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
        whileHover={{ translateX: "200%" }}
        transition={{ duration: 0.6 }}
      />
      
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default GlowButton;
