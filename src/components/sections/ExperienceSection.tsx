import { motion } from "framer-motion";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Junior Volunteer",
      organization: "IEEE GTBIT Student Branch",
      description:
        "Supported the organization of technical sessions and workshops, collaborating with core committee members to ensure smooth execution of IEEE student activities.",
    },
    {
      title: "Co-Manager",
      organization: "Sanchaar 3.0",
      description:
        "Co-managed a large-scale circuit design competition involving 70 participants, overseeing planning, evaluation, and coordination of multi-round technical challenges.",
    },
  ];

  return (
    <section id="experience" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex items-center gap-4 mb-12"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-3 h-3 rounded-full bg-accent led-active" />
          <h2 className="text-2xl md:text-3xl font-mono font-bold text-foreground">
            Experience<span className="text-primary">.timeline</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              {/* Timeline node */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 mt-6 trace-glow" />

              {/* Content card */}
              <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                <div className="terminal-window">
                  <div className="terminal-header">
                    <div className="terminal-dot bg-destructive" />
                    <div className="terminal-dot bg-warning" />
                    <div className="terminal-dot bg-accent" />
                  </div>
                  
                  <div className="p-6">
                    <h3 className="font-mono text-lg font-bold text-primary mb-1">
                      {exp.title}
                    </h3>
                    <p className="font-mono text-sm text-warning mb-4">
                      @ {exp.organization}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Spacer for opposite side */}
              <div className="hidden md:block md:w-[calc(50%-2rem)]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
