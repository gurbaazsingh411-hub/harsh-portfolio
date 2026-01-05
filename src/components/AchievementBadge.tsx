import { motion } from "framer-motion";

interface AchievementBadgeProps {
  icon: string;
  title: string;
  delay?: number;
}

const AchievementBadge = ({ icon, title, delay = 0 }: AchievementBadgeProps) => {
  return (
    <motion.div
      className="flex items-center gap-3 p-4 bg-card border border-border rounded hover:border-primary transition-colors group"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.02 }}
    >
      {/* LED indicator */}
      <motion.div
        className="w-4 h-4 rounded-full bg-accent led-active led-blink flex-shrink-0"
        whileHover={{ scale: 1.2 }}
      />
      
      {/* Medal icon */}
      <span className="text-2xl">{icon}</span>
      
      {/* Title */}
      <span className="font-mono text-sm text-foreground group-hover:text-primary transition-colors">
        {title}
      </span>
    </motion.div>
  );
};

export default AchievementBadge;
