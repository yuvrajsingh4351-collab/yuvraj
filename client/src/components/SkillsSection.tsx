import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiThreedotjs,
  SiTailwindcss,
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: SiHtml5, color: "#E34F26", level: 95 },
  { name: "CSS", icon: SiCss3, color: "#1572B6", level: 90 },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", level: 92 },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", level: 88 },
  { name: "React", icon: SiReact, color: "#61DAFB", level: 90 },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff", level: 85 },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933", level: 82 },
  { name: "Three.js", icon: SiThreedotjs, color: "#ffffff", level: 78 },
  { name: "TailwindCSS", icon: SiTailwindcss, color: "#06B6D4", level: 92 },
];

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-24 md:py-32 px-4"
      data-testid="skills-section"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider mb-4"
            data-testid="skills-title"
          >
            <span className="text-white">MY </span>
            <span className="text-neon-purple neon-text-purple">SKILLS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mb-6" />
          <p className="font-body text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies I work with to bring ideas to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group relative card-3d-tilt"
              data-testid={`skill-card-${skill.name.toLowerCase().replace('.', '-')}`}
            >
              <div className="relative p-6 rounded-md border border-gray-800 bg-black/40 backdrop-blur-sm overflow-visible group-hover:border-neon-purple/50 transition-all duration-300">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md neon-glow-purple" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="p-3 rounded-md bg-gray-900/50 group-hover:scale-110 transition-transform duration-300"
                      style={{ boxShadow: `0 0 20px ${skill.color}30` }}
                    >
                      <skill.icon
                        className="w-8 h-8 transition-all duration-300"
                        style={{ color: skill.color }}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-semibold text-white tracking-wide">
                        {skill.name}
                      </h3>
                      <p className="font-body text-sm text-gray-400">{skill.level}%</p>
                    </div>
                  </div>

                  <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                      className="absolute top-0 left-0 h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${skill.color}, ${skill.color}80)`,
                        boxShadow: `0 0 10px ${skill.color}50`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
