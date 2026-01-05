import { motion } from "framer-motion";
import ICChipSkill from "../ICChipSkill";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming & HDL",
      icon: "🧠",
      skills: [
        { name: "Python", usage: "Used in automation & data analysis" },
        { name: "C++", usage: "Applied in embedded systems programming" },
        { name: "Verilog", usage: "Digital Clock Design, HDL projects" },
      ],
    },
    {
      title: "Hardware & Embedded",
      icon: "🔌",
      skills: [
        { name: "Arduino UNO", usage: "IoT Power Monitoring System" },
        { name: "ESP32", usage: "Cloud-connected IoT solutions" },
        { name: "Sensors", usage: "IR, Power, Environmental sensors" },
      ],
    },
    {
      title: "Tools & Software",
      icon: "🛠",
      skills: [
        { name: "Multisim", usage: "Circuit simulation & analysis" },
        { name: "Tinkercad", usage: "3D modeling & circuit design" },
        { name: "Arduino IDE", usage: "Embedded development" },
      ],
    },
    {
      title: "Soft Skills",
      icon: "💬",
      skills: [
        { name: "Communication", usage: "Technical presentations & debates" },
        { name: "Teamwork", usage: "IEEE events & hackathons" },
        { name: "Analytical Thinking", usage: "Problem-solving approach" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex items-center gap-4 mb-12"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-3 h-3 rounded-full bg-primary animate-signal-pulse" />
          <h2 className="text-2xl md:text-3xl font-mono font-bold text-foreground">
            Skills<span className="text-primary">.modules</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              className="p-6 bg-card border border-border rounded"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="font-mono text-lg text-primary">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <ICChipSkill
                    key={skill.name}
                    name={skill.name}
                    usage={skill.usage}
                    delay={catIndex * 0.1 + skillIndex * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
