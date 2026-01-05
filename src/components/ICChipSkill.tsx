import { useState } from "react";
import { motion } from "framer-motion";

interface ICChipSkillProps {
  name: string;
  usage?: string;
  delay?: number;
}

const ICChipSkill = ({ name, usage, delay = 0 }: ICChipSkillProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className={`ic-chip px-4 py-3 cursor-pointer transition-all duration-300 ${
          isHovered ? 'border-primary' : ''
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Pin indicators */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-0.5 flex flex-col gap-1">
          {[...Array(3)].map((_, i) => (
            <div 
              key={i} 
              className={`w-1.5 h-0.5 rounded-sm transition-colors duration-300 ${
                isHovered ? 'bg-primary' : 'bg-trace-dim'
              }`} 
            />
          ))}
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-0.5 flex flex-col gap-1">
          {[...Array(3)].map((_, i) => (
            <div 
              key={i} 
              className={`w-1.5 h-0.5 rounded-sm transition-colors duration-300 ${
                isHovered ? 'bg-primary' : 'bg-trace-dim'
              }`} 
            />
          ))}
        </div>
        
        {/* LED indicator */}
        <motion.div
          className={`absolute top-1 right-1 w-2 h-2 rounded-full transition-all duration-300 ${
            isHovered ? 'bg-accent led-active' : 'bg-trace-dim'
          }`}
          animate={isHovered ? { scale: [1, 1.2, 1] } : {}}
          transition={{ repeat: Infinity, duration: 1 }}
        />
        
        <span className={`font-mono text-sm font-medium transition-colors duration-300 pt-1 block ${
          isHovered ? 'text-primary' : 'text-foreground'
        }`}>
          {name}
        </span>
      </motion.div>
      
      {/* Usage tooltip */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-3 py-2 bg-card border border-primary rounded text-xs font-mono whitespace-nowrap z-10"
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 5 }}
        transition={{ duration: 0.2 }}
        style={{ pointerEvents: 'none' }}
      >
        <span className="text-primary">→</span> {usage || `${name} module`}
        <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-primary" />
      </motion.div>
      
      {/* Glow effect on hover */}
      <motion.div
        className="absolute inset-0 bg-primary/10 blur-lg -z-10 rounded"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

export default ICChipSkill;
