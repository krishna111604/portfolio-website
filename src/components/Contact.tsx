import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Instagram } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "krishna111604@gmail.com",
      href: "mailto:krishna111604@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9392956418",
      href: "tel:+919392956418",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Hyderabad, India",
      href: null,
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com",
      color: "text-foreground",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com",
      color: "text-blue-400",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://instagram.com",
      color: "text-pink-400",
    },
  ];

  return (
    <section id="contact" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Spotlight effect */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto text-center"
        >
          {/* Section title - "Final Scene" theme */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="text-6xl md:text-8xl font-orbitron font-black text-gradient mb-6">
              CONTACT_PROTOCOL
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground font-space-grotesk">
              Initialize communication sequence
            </p>
            <div className="h-1 w-32 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mt-6" />
          </motion.div>

          {/* Contact cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              >
                {info.href ? (
                  <a
                    href={info.href}
                    className="block holographic-card p-8 rounded-2xl hover:border-primary/50 transition-all group"
                  >
                    <motion.div
                      className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-primary/30"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      <info.icon className="w-8 h-8 text-primary" />
                    </motion.div>
                    <p className="text-sm text-muted-foreground font-orbitron tracking-wider mb-2">
                      {info.label}
                    </p>
                    <p className="text-foreground font-medium group-hover:text-primary transition-colors">
                      {info.value}
                    </p>
                  </a>
                ) : (
                  <div className="holographic-card p-8 rounded-2xl">
                    <motion.div
                      className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-primary/30"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <info.icon className="w-8 h-8 text-primary" />
                    </motion.div>
                    <p className="text-sm text-muted-foreground font-orbitron tracking-wider mb-2">
                      {info.label}
                    </p>
                    <p className="text-foreground font-medium">{info.value}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mb-12"
          >
            <p className="text-sm text-muted-foreground font-orbitron tracking-wider mb-6">
              SOCIAL_NETWORK
            </p>
            <div className="flex justify-center gap-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{
                    duration: 0.5,
                    delay: 1 + index * 0.1,
                    type: "spring",
                  }}
                  className={`w-16 h-16 rounded-full bg-muted/30 border border-border flex items-center justify-center ${social.color} hover:border-current transition-all group`}
                >
                  <social.icon className="w-8 h-8" />
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-current"
                    initial={{ scale: 1, opacity: 0 }}
                    whileHover={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Closing statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="holographic-card p-8 rounded-2xl max-w-3xl mx-auto"
          >
            <motion.div
              className="flex items-center justify-center gap-3 mb-4"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-3 h-3 bg-primary rounded-full" />
              <p className="text-sm text-primary font-orbitron tracking-widest">
                SYSTEM READY
              </p>
              <div className="w-3 h-3 bg-primary rounded-full" />
            </motion.div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you're looking to collaborate on innovative AI projects, discuss 
              creative technology solutions, or explore new opportunities — the communication 
              channel is open. Let's build something extraordinary together.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Grain texture overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIvPjwvc3ZnPg==')]" />
    </section>
  );
};

export default Contact;
