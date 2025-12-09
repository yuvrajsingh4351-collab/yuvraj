import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    title: "Senior Web Developer",
    company: "Tech Innovations Inc.",
    period: "2023 - Present",
    description:
      "Leading frontend development for enterprise applications. Architecting scalable solutions using React, Next.js, and TypeScript. Mentoring junior developers and establishing best practices.",
    technologies: ["React", "Next.js", "TypeScript", "Node.js"],
  },
  {
    title: "Full Stack Developer",
    company: "Digital Solutions Ltd.",
    period: "2021 - 2023",
    description:
      "Developed and maintained multiple client projects. Created responsive web applications with modern UI/UX designs. Implemented RESTful APIs and database architectures.",
    technologies: ["JavaScript", "React", "Node.js", "MongoDB"],
  },
  {
    title: "Frontend Developer",
    company: "Creative Web Agency",
    period: "2020 - 2021",
    description:
      "Built interactive websites and landing pages for various clients. Focused on performance optimization and cross-browser compatibility. Collaborated with designers to implement pixel-perfect designs.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
  },
];

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="relative py-24 md:py-32 px-4"
      data-testid="experience-section"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider mb-4"
            data-testid="experience-title"
          >
            <span className="text-white">WORK </span>
            <span className="text-neon-cyan neon-text-cyan">EXPERIENCE</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-6" />
          <p className="font-body text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey in web development
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-purple via-neon-cyan to-neon-magenta" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative pl-12 md:pl-0 pb-12 ${
                index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8 md:ml-[50%]"
              }`}
              data-testid={`experience-item-${index}`}
            >
              <div
                className={`absolute top-2 w-4 h-4 rounded-full bg-black border-2 border-neon-purple left-2 md:left-1/2 md:-translate-x-1/2 ${
                  index % 2 === 0 ? "" : ""
                }`}
                style={{
                  boxShadow: "0 0 15px #A020F0, 0 0 30px #A020F050",
                }}
              />

              <div
                className={`group relative p-6 rounded-md border border-gray-800 bg-black/40 backdrop-blur-sm hover:border-neon-purple/50 transition-all duration-300 ${
                  index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-md" />

                <div className="relative z-10">
                  <div
                    className={`flex items-center gap-2 mb-2 text-neon-cyan ${
                      index % 2 === 0 ? "md:justify-end" : ""
                    }`}
                  >
                    <Calendar size={16} />
                    <span className="font-body text-sm">{exp.period}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-1 tracking-wide">
                    {exp.title}
                  </h3>

                  <div
                    className={`flex items-center gap-2 mb-4 text-neon-purple ${
                      index % 2 === 0 ? "md:justify-end" : ""
                    }`}
                  >
                    <Briefcase size={16} />
                    <span className="font-body font-medium">{exp.company}</span>
                  </div>

                  <p
                    className={`font-body text-gray-400 leading-relaxed mb-4 ${
                      index % 2 === 0 ? "md:text-right" : ""
                    }`}
                  >
                    {exp.description}
                  </p>

                  <div
                    className={`flex flex-wrap gap-2 ${
                      index % 2 === 0 ? "md:justify-end" : ""
                    }`}
                  >
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-body font-medium text-neon-cyan bg-neon-cyan/10 border border-neon-cyan/30 rounded-full"
                      >
                        {tech}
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
