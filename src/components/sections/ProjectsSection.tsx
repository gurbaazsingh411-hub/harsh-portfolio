import { motion } from "framer-motion";
import ProjectBlockDiagram from "../ProjectBlockDiagram";

const ProjectsSection = () => {
  const projects = [
    {
      title: "IoT-Based Smart Power Management System",
      description:
        "Designed an IoT-enabled power monitoring system that detects abnormal energy consumption using sensors and ESP32. The system sends real-time data to the cloud and generates alerts, with future scope for AI-based predictive optimization to reduce energy wastage and improve equipment reliability.",
      blocks: ["Sensor", "ESP32", "Cloud", "Alert System"],
      tags: ["ESP32", "IoT", "Sensors", "Cloud", "Energy Optimization"],
    },
    {
      title: "Digital Clock Design (Digital Electronics)",
      description:
        "Designed a digital clock using counters, multiplexers, encoders/decoders, and arithmetic units to strengthen core digital electronics concepts and prepare for HDL and computer architecture applications.",
      blocks: ["Counter", "MUX", "Decoder", "Display"],
      tags: ["Digital Logic", "Counters", "MUX", "System Design"],
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-32 circuit-grid relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex items-center gap-4 mb-12"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-3 h-3 rounded-full bg-warning led-warning" />
          <h2 className="text-2xl md:text-3xl font-mono font-bold text-foreground">
            Projects<span className="text-primary">.build()</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectBlockDiagram
              key={project.title}
              title={project.title}
              description={project.description}
              blocks={project.blocks}
              tags={project.tags}
              delay={index * 0.2}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
