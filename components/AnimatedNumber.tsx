
import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  className?: string;
  formatter?: (val: number) => string;
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ 
  value, 
  className = "", 
  formatter = (val) => Math.floor(val).toLocaleString() 
}) => {
  const spring = useSpring(value, {
    mass: 1,
    stiffness: 100,
    damping: 30,
  });

  const display = useTransform(spring, (current) => formatter(current));

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return (
    <motion.span className={className}>
      {display}
    </motion.span>
  );
};

export default AnimatedNumber;
