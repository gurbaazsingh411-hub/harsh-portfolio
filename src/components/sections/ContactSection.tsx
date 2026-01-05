import { motion } from "framer-motion";
import { Mail, Linkedin, ExternalLink } from "lucide-react";

const ContactSection = () => {
  const contactLines = [
    { label: "Email", value: "harshyadav0682025@gmail.com", icon: Mail },
    { label: "LinkedIn", value: "linkedin.com/in/harshyadav", icon: Linkedin },
    { label: "Status", value: "Open for Internships & Learning", icon: null },
  ];

  return (
    <section id="contact" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex items-center gap-4 mb-12"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-3 h-3 rounded-full bg-accent led-active" />
          <h2 className="text-2xl md:text-3xl font-mono font-bold text-foreground">
            Contact<span className="text-primary">.connect()</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            className="terminal-window"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="terminal-header">
              <div className="terminal-dot bg-destructive" />
              <div className="terminal-dot bg-warning" />
              <div className="terminal-dot bg-accent" />
              <span className="ml-4 text-xs font-mono text-muted-foreground">
                contact_info.sh
              </span>
            </div>

            <div className="p-6 font-mono">
              {contactLines.map((line, index) => (
                <motion.div
                  key={line.label}
                  className="flex items-start gap-2 mb-4"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <span className="text-primary">{">"}</span>
                  <span className="text-muted-foreground">{line.label}:</span>
                  {line.label === "Email" ? (
                    <a
                      href={`mailto:${line.value}`}
                      className="text-foreground hover:text-primary transition-colors flex items-center gap-1"
                    >
                      {line.value}
                      <Mail size={14} className="text-primary" />
                    </a>
                  ) : line.label === "LinkedIn" ? (
                    <a
                      href={`https://${line.value}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-primary transition-colors flex items-center gap-1"
                    >
                      {line.value}
                      <ExternalLink size={14} className="text-primary" />
                    </a>
                  ) : (
                    <span className="text-accent">{line.value}</span>
                  )}
                </motion.div>
              ))}

              <motion.div
                className="mt-8 pt-6 border-t border-border"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <a
                  href="mailto:harshyadav0682025@gmail.com"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-mono text-sm rounded hover:bg-primary/90 transition-all trace-glow"
                >
                  Let's Build Something
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    →
                  </motion.span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs text-muted-foreground">
            {"</"} Signal → Silicon {"/> "}
            <span className="text-primary">2025</span>
          </p>
        </motion.footer>
      </div>
    </section>
  );
};

export default ContactSection;
