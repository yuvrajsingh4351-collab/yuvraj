import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Zap, Globe, Sparkles } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Clean Code", color: "text-neon-purple" },
  { icon: Zap, label: "Fast Performance", color: "text-neon-cyan" },
  { icon: Globe, label: "Web Focused", color: "text-neon-magenta" },
  { icon: Sparkles, label: "Creative", color: "text-neon-purple" },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 md:py-32 px-4"
      data-testid="about-section"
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
            data-testid="about-title"
          >
            <span className="text-white">ABOUT </span>
            <span className="text-neon-cyan neon-text-cyan">ME</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative p-8 rounded-md border border-neon-purple/30 bg-black/50 backdrop-blur-sm neon-border-purple">
              <div className="absolute -top-3 -left-3 w-6 h-6 border-l-2 border-t-2 border-neon-cyan" />
              <div className="absolute -top-3 -right-3 w-6 h-6 border-r-2 border-t-2 border-neon-cyan" />
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border-l-2 border-b-2 border-neon-cyan" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-r-2 border-b-2 border-neon-cyan" />

              <p
                className="font-body text-lg text-gray-300 leading-relaxed mb-6"
                data-testid="about-description"
              >
                I'm a passionate <span className="text-neon-purple font-semibold">Web Developer</span> with
                a deep love for creating immersive digital experiences. My journey in web development
                started with curiosity and evolved into a mission to build applications that not only
                function flawlessly but also captivate users with stunning visuals.
              </p>
              <p className="font-body text-lg text-gray-300 leading-relaxed mb-6">
                I specialize in modern web technologies including <span className="text-neon-cyan">React</span>,{" "}
                <span className="text-neon-cyan">Next.js</span>, and <span className="text-neon-cyan">Three.js</span>,
                bringing creative visions to life through clean, efficient code.
              </p>
              <p className="font-body text-lg text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me exploring the latest tech trends, experimenting with
                new frameworks, or pushing the boundaries of what's possible on the web.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="group relative p-6 rounded-md border border-gray-800 bg-black/30 backdrop-blur-sm hover:border-neon-purple/50 transition-all duration-300"
                data-testid={`about-highlight-${index}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-md" />
                <item.icon className={`${item.color} w-10 h-10 mb-4 group-hover:animate-glow-pulse`} />
                <p className="font-body text-white font-semibold tracking-wide">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
