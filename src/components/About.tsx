import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Code, Users, Sparkles } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { label: "AI/ML SPECIALIZATION", value: "ACTIVE", icon: Brain, color: "text-primary" },
    { label: "EXPERIENCE LEVEL", value: "INTERMEDIATE+", icon: Code, color: "text-secondary" },
    { label: "CREATIVE INTELLIGENCE", value: "OPTIMIZED", icon: Sparkles, color: "text-primary" },
    { label: "MISSION", value: "BUILD IMPACTFUL AI", icon: Users, color: "text-secondary" },
  ];

  return (
    <section id="about" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          {/* Section title */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="text-5xl md:text-7xl font-orbitron font-black text-gradient mb-4">
              CHARACTER_PROFILE
            </h2>
            <div className="h-1 w-32 bg-gradient-to-r from-primary to-secondary rounded-full" />
          </motion.div>

          {/* Character card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="holographic-card p-8 md:p-12 rounded-2xl"
          >
            {/* Scan line effect */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
              <motion.div
                className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                animate={{ y: ["0%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            </div>

            <div className="space-y-8 relative z-10">
              <div>
                <p className="text-sm text-muted-foreground font-orbitron tracking-widest mb-2">
                  IDENTIFICATION
                </p>
                <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                  Final-year B.Tech AIML Student
                </h3>
                <p className="text-lg text-muted-foreground">
                  Malla Reddy University • 2022–2026
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground font-orbitron tracking-widest mb-3">
                    CORE_COMPETENCIES
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Python Development",
                      "Machine Learning",
                      "Deep Learning",
                      "Frontend Engineering",
                      "UI/UX Design",
                    ].map((skill, index) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                        className="flex items-center gap-2 text-foreground"
                      >
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse-glow" />
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground font-orbitron tracking-widest mb-3">
                    ATTRIBUTES
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Team Collaboration",
                      "Strategic Communication",
                      "Product Thinking",
                      "Creative Problem-Solving",
                    ].map((skill, index) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                        className="flex items-center gap-2 text-foreground"
                      >
                        <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-glow" />
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground font-orbitron tracking-widest mb-4">
                  SYSTEM_STATUS
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                      className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 border border-primary/20"
                    >
                      <stat.icon className={`w-8 h-8 ${stat.color}`} />
                      <div>
                        <p className="text-xs text-muted-foreground">{stat.label}</p>
                        <p className={`font-orbitron font-bold ${stat.color}`}>
                          {stat.value}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="text-lg text-muted-foreground leading-relaxed pt-4"
              >
                Driven by a passion for AI tools, automation, and creative technology, 
                I specialize in building impactful AI systems that bridge innovation and 
                practical application. My mission is to craft intelligent solutions that 
                push the boundaries of what's possible.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
