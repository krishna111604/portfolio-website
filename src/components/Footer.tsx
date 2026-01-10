import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative py-16 overflow-hidden border-t border-border">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-primary/10 blur-[80px]" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Credits roll animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center space-y-6"
        >
          {/* Main credit */}
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="space-y-2"
          >
            <p className="text-sm text-muted-foreground font-orbitron tracking-widest">
              CREATED BY
            </p>
            <h3 className="text-2xl md:text-3xl font-orbitron font-bold text-gradient">
              SURIBHOTLA KRISHNA VARDHAN
            </h3>
          </motion.div>

          {/* Tech stack */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-2"
          >
            <p className="text-sm text-muted-foreground font-orbitron tracking-widest">
              POWERED BY
            </p>
            <p className="text-foreground font-space-grotesk">
              React • TailwindCSS • Framer Motion
            </p>
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true }}
            className="pt-8 border-t border-border/50"
          >
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} All rights reserved
            </p>
          </motion.div>

          {/* Status indicator */}
          <motion.div
            animate={{
              opacity: [1, 0.3, 1],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="flex items-center justify-center gap-2 pt-4"
          >
            <div className="w-2 h-2 bg-primary rounded-full" />
            <span className="text-xs text-primary font-orbitron tracking-wider">
              SYSTEM ONLINE
            </span>
            <div className="w-2 h-2 bg-primary rounded-full" />
          </motion.div>
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-primary/30" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-primary/30" />
      </div>
    </footer>
  );
};

export default Footer;
