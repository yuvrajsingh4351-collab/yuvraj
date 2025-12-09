import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";

const footerLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: SiGithub, href: "#", label: "GitHub" },
  { icon: SiLinkedin, href: "#", label: "LinkedIn" },
  { icon: SiX, href: "#", label: "X" },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      className="relative border-t border-gray-800/50 bg-black/80 backdrop-blur-sm"
      data-testid="footer"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent" />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="text-center md:text-left">
            <motion.a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#hero");
              }}
              className="inline-block font-display text-2xl font-bold tracking-wider text-white hover:text-neon-purple transition-colors"
              whileHover={{ scale: 1.05 }}
              data-testid="footer-logo"
            >
              <span className="text-neon-purple">Y</span>UVRAJ
            </motion.a>
            <p className="font-body text-gray-400 mt-2 text-sm">
              Web Developer crafting digital experiences
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {footerLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="font-body text-sm text-gray-400 hover:text-neon-cyan transition-colors"
                data-testid={`footer-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="flex justify-center md:justify-end gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="p-2 text-gray-400 hover:text-neon-purple transition-colors"
                aria-label={link.label}
                data-testid={`footer-social-${link.label.toLowerCase()}`}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800/50 text-center">
          <p className="font-body text-sm text-gray-500 flex items-center justify-center gap-1 flex-wrap">
            <span>&copy; {new Date().getFullYear()} Yuvraj. Made with</span>
            <Heart size={14} className="text-neon-magenta fill-neon-magenta" />
            <span>and lots of</span>
            <span className="text-neon-cyan font-mono">&lt;code/&gt;</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
