import { motion } from "framer-motion";
import AchievementBadge from "../AchievementBadge";

const AchievementsSection = () => {
  const achievements = [
    { icon: "🏅", title: "Gold Medal – Hackathon" },
    { icon: "🏅", title: "Gold Medal – Technical Debate" },
    { icon: "🥈", title: "Second Place – College Ideathon" },
  ];

  return (
    <section className="py-20 md:py-32 circuit-grid relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex items-center gap-4 mb-12"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-3 h-3 rounded-full bg-warning led-warning led-blink" />
          <h2 className="text-2xl md:text-3xl font-mono font-bold text-foreground">
            Achievements<span className="text-primary">.unlock()</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <AchievementBadge
              key={achievement.title}
              icon={achievement.icon}
              title={achievement.title}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
