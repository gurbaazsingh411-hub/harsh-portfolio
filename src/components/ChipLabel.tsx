import { motion } from "framer-motion";

interface ChipLabelProps {
  text: string;
  subtitle?: string;
}

const ChipLabel = ({ text, subtitle }: ChipLabelProps) => {
  return (
    <motion.div
      className="relative inline-block"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      {/* IC chip container */}
      <div className="ic-chip px-6 py-4">
        {/* Pin indicators on sides */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 flex flex-col gap-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-2 h-1 bg-trace-dim rounded-sm" />
          ))}
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 flex flex-col gap-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-2 h-1 bg-trace-dim rounded-sm" />
          ))}
        </div>
        
        {/* Text content */}
        <div className="text-center pt-2">
          <h1 className="text-3xl md:text-5xl font-bold text-primary tracking-wide font-mono">
            {text}
          </h1>
          {subtitle && (
            <p className="text-sm md:text-base text-muted-foreground mt-2 font-mono tracking-wider">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      
      {/* Glow effect */}
      <div className="absolute inset-0 bg-primary/5 blur-xl -z-10 rounded" />
    </motion.div>
  );
};

export default ChipLabel;
