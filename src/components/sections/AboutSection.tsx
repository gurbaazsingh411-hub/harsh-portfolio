import { motion } from "framer-motion";

const AboutSection = () => {
  const lines = [
    "> Initializing engineer profile...",
    "",
    "I am an Electronics and Communication Engineering student with a deep interest in digital system design and VLSI.",
    "",
    "My work focuses on understanding systems from the hardware level upward — sensors, controllers, logic, and architecture.",
    "",
    "I enjoy turning theoretical concepts into working circuits and embedded systems, and I actively participate in technical events, ideathons, and IEEE activities to sharpen my engineering mindset.",
    "",
    "> Status: Ready for new challenges_",
  ];

  return (
    <section id="about" className="py-20 md:py-32 circuit-grid relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex items-center gap-4 mb-12"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-3 h-3 rounded-full bg-accent led-active" />
          <h2 className="text-2xl md:text-3xl font-mono font-bold text-foreground">
            About<span className="text-primary">()</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Signal diagram animation */}
          <motion.div
            className="hidden md:block relative h-64"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <svg className="w-full h-full" viewBox="0 0 400 200">
              {/* Animated signal paths */}
              <motion.path
                d="M0 100 Q50 100, 50 50 T100 50 T150 100 T200 100 T250 50 T300 50 T350 100 T400 100"
                fill="none"
                stroke="hsl(var(--trace))"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <motion.path
                d="M0 150 L50 150 L50 120 L100 120 L100 150 L150 150 L150 120 L200 120 L200 150 L250 150 L250 120 L300 120 L300 150 L350 150 L350 120 L400 120"
                fill="none"
                stroke="hsl(var(--accent))"
                strokeWidth="1.5"
                opacity="0.6"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
              />
              
              {/* Node points */}
              {[50, 150, 250, 350].map((x, i) => (
                <motion.circle
                  key={i}
                  cx={x}
                  cy={i % 2 === 0 ? 50 : 100}
                  r="4"
                  fill="hsl(var(--primary))"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.2 }}
                />
              ))}
            </svg>
          </motion.div>

          {/* Console-style text */}
          <motion.div
            className="terminal-window"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="terminal-header">
              <div className="terminal-dot bg-destructive" />
              <div className="terminal-dot bg-warning" />
              <div className="terminal-dot bg-accent" />
              <span className="ml-4 text-xs font-mono text-muted-foreground">about_me.log</span>
            </div>
            
            <div className="p-6 font-mono text-sm leading-relaxed">
              {lines.map((line, index) => (
                <motion.p
                  key={index}
                  className={`mb-2 ${line.startsWith(">") ? "text-primary" : "text-foreground"}`}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {line || "\u00A0"}
                </motion.p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
