import { motion } from "framer-motion";
import WaveformBackground from "../WaveformBackground";
import TypewriterText from "../TypewriterText";
import ChipLabel from "../ChipLabel";
import { ChevronDown, Download } from "lucide-react";

const HeroSection = () => {
  const typewriterTexts = [
    "Designing Digital Systems",
    "Exploring VLSI",
    "Building Real-World Electronics",
  ];

  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center circuit-grid overflow-hidden">
      <WaveformBackground />
      
      {/* Scanline effect */}
      <div className="scanline" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center">
          {/* Typewriter text */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-xl md:text-2xl font-mono text-primary h-8">
              <TypewriterText texts={typewriterTexts} />
            </h2>
          </motion.div>

          {/* Name as IC chip */}
          <div className="mb-8">
            <ChipLabel 
              text="HARSH YADAV" 
              subtitle="Electronics & Communication Engineer"
            />
          </div>

          {/* Subline */}
          <motion.p
            className="text-muted-foreground font-mono text-sm md:text-base mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            Embedded Systems • Digital Design • IoT • Future VLSI Engineer
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <button
              onClick={scrollToProjects}
              className="group flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-mono text-sm rounded hover:bg-primary/90 transition-all trace-glow"
            >
              View Projects
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </button>
            
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 border border-border text-foreground font-mono text-sm rounded hover:border-primary hover:text-primary transition-all"
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="text-muted-foreground" size={24} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
