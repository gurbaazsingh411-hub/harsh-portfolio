import { motion } from "framer-motion";

interface ProjectBlockDiagramProps {
  title: string;
  description: string;
  blocks: string[];
  tags: string[];
  delay?: number;
}

const ProjectBlockDiagram = ({ title, description, blocks, tags, delay = 0 }: ProjectBlockDiagramProps) => {
  return (
    <motion.div
      className="terminal-window"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      {/* Terminal header */}
      <div className="terminal-header">
        <div className="terminal-dot bg-destructive" />
        <div className="terminal-dot bg-warning" />
        <div className="terminal-dot bg-accent" />
        <span className="ml-4 text-xs font-mono text-muted-foreground">{title}</span>
      </div>
      
      <div className="p-6">
        {/* Block diagram */}
        <div className="flex items-center justify-center gap-2 mb-6 flex-wrap">
          {blocks.map((block, index) => (
            <div key={index} className="flex items-center">
              <motion.div
                className="ic-chip px-3 py-2"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: delay + 0.1 * index }}
                whileHover={{ borderColor: 'hsl(var(--primary))' }}
              >
                <span className="font-mono text-xs text-primary">{block}</span>
              </motion.div>
              
              {index < blocks.length - 1 && (
                <motion.div
                  className="flex items-center mx-1"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: delay + 0.1 * index + 0.15 }}
                >
                  <div className="w-4 h-0.5 bg-trace" />
                  <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-transparent border-l-trace" />
                </motion.div>
              )}
            </div>
          ))}
        </div>
        
        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <motion.span
              key={index}
              className="px-2 py-1 text-xs font-mono bg-secondary text-secondary-foreground rounded border border-border"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: delay + 0.3 + 0.05 * index }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectBlockDiagram;
