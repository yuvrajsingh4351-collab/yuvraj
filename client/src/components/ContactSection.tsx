import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, Send, MapPin, Loader2 } from "lucide-react";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "yuvrajsingh4351@gmail.com",
    href: "mailto:yuvrajsingh4351@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "8709732464",
    href: "tel:+918709732464",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India",
    href: null,
  },
];

const socialLinks = [
  { icon: SiGithub, href: "#", label: "GitHub" },
  { icon: SiLinkedin, href: "#", label: "LinkedIn" },
  { icon: SiX, href: "#", label: "X" },
];

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormValues) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });
      form.reset();
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    mutation.mutate(data);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-24 md:py-32 px-4"
      data-testid="contact-section"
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
            data-testid="contact-title"
          >
            <span className="text-white">GET IN </span>
            <span className="text-neon-cyan neon-text-cyan">TOUCH</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-6" />
          <p className="font-body text-gray-400 text-lg max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Let's connect!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-white mb-6 tracking-wide">
                  Contact Info
                </h3>
                <div className="space-y-4">
                  {contactInfo.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                      className="group"
                    >
                      {item.href ? (
                        <a
                          href={item.href}
                          className="flex items-center gap-4 p-4 rounded-md border border-gray-800 bg-black/40 hover:border-neon-cyan/50 transition-all duration-300"
                          data-testid={`contact-info-${item.label.toLowerCase()}`}
                        >
                          <div className="p-3 rounded-md bg-neon-cyan/10 border border-neon-cyan/30 group-hover:neon-glow-cyan transition-all">
                            <item.icon className="w-5 h-5 text-neon-cyan" />
                          </div>
                          <div>
                            <p className="font-body text-sm text-gray-400">{item.label}</p>
                            <p className="font-body text-white font-medium">{item.value}</p>
                          </div>
                        </a>
                      ) : (
                        <div
                          className="flex items-center gap-4 p-4 rounded-md border border-gray-800 bg-black/40"
                          data-testid={`contact-info-${item.label.toLowerCase()}`}
                        >
                          <div className="p-3 rounded-md bg-neon-purple/10 border border-neon-purple/30">
                            <item.icon className="w-5 h-5 text-neon-purple" />
                          </div>
                          <div>
                            <p className="font-body text-sm text-gray-400">{item.label}</p>
                            <p className="font-body text-white font-medium">{item.value}</p>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-white mb-4 tracking-wide">
                  Follow Me
                </h3>
                <div className="flex gap-4">
                  {socialLinks.map((link, index) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                      className="p-3 rounded-md border border-gray-800 bg-black/40 text-gray-400 hover:text-neon-purple hover:border-neon-purple/50 transition-all duration-300"
                      aria-label={link.label}
                      data-testid={`social-${link.label.toLowerCase()}`}
                    >
                      <link.icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="relative p-8 rounded-md border border-gray-800 bg-black/40 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-neon-cyan/5 rounded-md" />

              <div className="relative z-10">
                <h3 className="font-display text-2xl font-bold text-white mb-6 tracking-wide">
                  Send a Message
                </h3>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-body text-gray-300">Name</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Your name"
                              className="bg-black/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-neon-purple focus:ring-neon-purple/20"
                              data-testid="contact-input-name"
                            />
                          </FormControl>
                          <FormMessage className="text-neon-magenta" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-body text-gray-300">Email</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="email"
                              placeholder="your@email.com"
                              className="bg-black/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-neon-purple focus:ring-neon-purple/20"
                              data-testid="contact-input-email"
                            />
                          </FormControl>
                          <FormMessage className="text-neon-magenta" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-body text-gray-300">Message</FormLabel>
                          <FormControl>
                            <Textarea
                              {...field}
                              placeholder="Your message..."
                              rows={5}
                              className="bg-black/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-neon-purple focus:ring-neon-purple/20 resize-none"
                              data-testid="contact-input-message"
                            />
                          </FormControl>
                          <FormMessage className="text-neon-magenta" />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      disabled={mutation.isPending || isSubmitted}
                      className="w-full relative group bg-neon-purple border-neon-purple text-white font-body text-lg tracking-wider py-6 overflow-visible disabled:opacity-70"
                      data-testid="contact-submit"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {mutation.isPending ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Sending...
                          </>
                        ) : isSubmitted ? (
                          <>Message Sent!</>
                        ) : (
                          <>
                            <Send size={20} />
                            Send Message
                          </>
                        )}
                      </span>
                      <div className="absolute inset-0 bg-neon-purple opacity-50 blur-lg group-hover:opacity-75 transition-opacity" />
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
