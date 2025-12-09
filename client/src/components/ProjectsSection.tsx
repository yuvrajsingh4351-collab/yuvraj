import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce platform with real-time inventory management, payment integration, and admin dashboard.",
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
    color: "#A020F0",
  },
  {
    title: "Real-Time Chat App",
    description:
      "WebSocket-based chat application with end-to-end encryption, file sharing, and video calling capabilities.",
    technologies: ["React", "Node.js", "Socket.io", "WebRTC"],
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
    color: "#00FFFF",
  },
  {
    title: "3D Portfolio Visualizer",
    description:
      "Interactive 3D experience showcasing projects in an immersive virtual gallery environment.",
    technologies: ["Three.js", "React", "GSAP", "WebGL"],
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
    color: "#FF00FF",
  },
  {
    title: "AI Content Generator",
    description:
      "AI-powered content creation tool using GPT models for blog posts, marketing copy, and social media content.",
    technologies: ["Next.js", "OpenAI", "TailwindCSS", "Vercel"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
    color: "#A020F0",
  },
  {
    title: "Task Management System",
    description:
      "Collaborative project management tool with Kanban boards, time tracking, and team analytics.",
    technologies: ["React", "Node.js", "MongoDB", "Redux"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
    color: "#00FFFF",
  },
  {
    title: "Crypto Dashboard",
    description:
      "Real-time cryptocurrency tracking dashboard with portfolio management and market analysis tools.",
    technologies: ["React", "Chart.js", "CoinGecko API", "Firebase"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80",
    liveUrl: "#",
    githubUrl: "#",
    color: "#FF00FF",
  },
];

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="projects"
      ref={ref}
      className="relative py-24 md:py-32 px-4"
      data-testid="projects-section"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider mb-4"
            data-testid="projects-title"
          >
            <span className="text-white">MY </span>
            <span className="text-neon-purple neon-text-purple">PROJECTS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-6" />
          <p className="font-body text-gray-400 text-lg max-w-2xl mx-auto">
            Featured works showcasing my skills and creativity
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative card-3d-tilt"
              data-testid={`project-card-${index}`}
            >
              <div className="relative h-full rounded-md border border-gray-800 bg-black/40 backdrop-blur-sm overflow-visible transition-all duration-300 group-hover:border-transparent">
                <div
                  className="absolute -inset-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${project.color}, transparent, ${project.color})`,
                    filter: "blur(4px)",
                  }}
                />

                <div className="relative z-10 h-full bg-black rounded-md overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url(${project.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                    <div
                      className={`absolute inset-0 flex items-center justify-center gap-4 bg-black/80 transition-opacity duration-300 ${
                        hoveredIndex === index ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <Button
                        size="icon"
                        variant="outline"
                        className="border-neon-cyan text-neon-cyan hover:bg-neon-cyan/10"
                        asChild
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View live site"
                          data-testid={`project-live-${index}`}
                        >
                          <ExternalLink size={20} />
                        </a>
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        className="border-neon-purple text-neon-purple hover:bg-neon-purple/10"
                        asChild
                      >
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View source code"
                          data-testid={`project-github-${index}`}
                        >
                          <Github size={20} />
                        </a>
                      </Button>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Code2 size={18} style={{ color: project.color }} />
                      <h3 className="font-display text-lg font-bold text-white tracking-wide">
                        {project.title}
                      </h3>
                    </div>

                    <p className="font-body text-gray-400 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs font-body font-medium text-gray-300 bg-gray-800/50 border border-gray-700 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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
