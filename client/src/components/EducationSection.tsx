import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar, Award } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering",
    institution: "Technical University",
    period: "2016 - 2020",
    description:
      "Specialized in software development and web technologies. Graduated with honors. Active member of the coding club and participated in multiple hackathons.",
    achievements: ["Dean's List", "Best Project Award", "Hackathon Winner"],
  },
  {
    degree: "Higher Secondary Education",
    field: "Science Stream",
    institution: "Senior Secondary School",
    period: "2014 - 2016",
    description:
      "Focused on Mathematics, Physics, and Computer Science. Developed foundational programming skills and problem-solving abilities.",
    achievements: ["School Topper", "Science Olympiad"],
  },
  {
    degree: "Online Certifications",
    field: "Web Development",
    institution: "Various Platforms",
    period: "2020 - Present",
    description:
      "Continuous learning through online platforms. Completed certifications in React, Node.js, and modern web development practices.",
    achievements: ["React Certified", "Full Stack Certificate"],
  },
];

export function EducationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="education"
      ref={ref}
      className="relative py-24 md:py-32 px-4"
      data-testid="education-section"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider mb-4"
            data-testid="education-title"
          >
            <span className="text-white">MY </span>
            <span className="text-neon-magenta neon-text-magenta">EDUCATION</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-magenta mx-auto mb-6" />
          <p className="font-body text-gray-400 text-lg max-w-2xl mx-auto">
            Academic background and continuous learning journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative"
              data-testid={`education-card-${index}`}
            >
              <div className="h-full p-6 rounded-md border border-gray-800 bg-black/40 backdrop-blur-sm hover:border-neon-magenta/50 transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-magenta/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-md" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-md bg-neon-magenta/10 border border-neon-magenta/30">
                      <GraduationCap className="w-6 h-6 text-neon-magenta" />
                    </div>
                    <div className="flex items-center gap-1 text-gray-400">
                      <Calendar size={14} />
                      <span className="font-body text-sm">{edu.period}</span>
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white mb-1 tracking-wide">
                    {edu.degree}
                  </h3>
                  <p className="font-body text-neon-cyan font-medium mb-2">{edu.field}</p>
                  <p className="font-body text-gray-400 text-sm mb-4">{edu.institution}</p>

                  <p className="font-body text-gray-400 text-sm leading-relaxed mb-4">
                    {edu.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {edu.achievements.map((achievement) => (
                      <span
                        key={achievement}
                        className="inline-flex items-center gap-1 px-2 py-1 text-xs font-body font-medium text-neon-magenta bg-neon-magenta/10 border border-neon-magenta/30 rounded-full"
                      >
                        <Award size={12} />
                        {achievement}
                      </span>
                    ))}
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
