import { motion } from "framer-motion";
import { ArrowDown, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay"
      data-testid="hero-section"
    >
      <div className="scanlines absolute inset-0 pointer-events-none opacity-30" />
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body text-lg md:text-xl text-neon-cyan mb-4 tracking-[0.3em] uppercase"
          >
            Hello, I am
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-wider mb-6"
            data-testid="hero-title"
          >
            <span
              className="inline-block text-white neon-text-purple glitch-text"
              data-text="YUVRAJ"
            >
              YUVRAJ
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="h-px w-12 md:w-24 bg-gradient-to-r from-transparent to-neon-purple" />
            <p
              className="font-body text-xl md:text-2xl lg:text-3xl text-gray-300 tracking-[0.2em] uppercase"
              data-testid="hero-subtitle"
            >
              Web Developer
            </p>
            <div className="h-px w-12 md:w-24 bg-gradient-to-l from-transparent to-neon-cyan" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="font-body text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Crafting immersive digital experiences with cutting-edge web technologies.
            Transforming ideas into interactive realities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              onClick={scrollToContact}
              className="relative group bg-neon-purple border-neon-purple text-white px-8 py-6 font-body text-lg tracking-wider overflow-visible"
              data-testid="hero-cta-contact"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Mail size={20} />
                Get In Touch
              </span>
              <div className="absolute inset-0 bg-neon-purple opacity-50 blur-lg group-hover:opacity-75 transition-opacity" />
            </Button>

            <Button
              variant="outline"
              onClick={scrollToAbout}
              className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10 px-8 py-6 font-body text-lg tracking-wider"
              data-testid="hero-cta-about"
            >
              <Phone size={20} className="mr-2" />
              View My Work
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.button
            onClick={scrollToAbout}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-neon-purple hover:text-neon-cyan transition-colors"
            aria-label="Scroll down"
            data-testid="scroll-indicator"
          >
            <ArrowDown size={32} />
          </motion.button>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
