import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Layers, MessageSquare, Lightbulb, Users, Target } from "lucide-react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const technicalSkills = [
    { name: "Python", level: 90, icon: Code2 },
    { name: "JavaScript / TypeScript", level: 85, icon: Code2 },
    { name: "React", level: 80, icon: Layers },
    { name: "Deep Learning", level: 85, icon: Lightbulb },
    { name: "Linux", level: 75, icon: Code2 },
    { name: "HTML & CSS", level: 90, icon: Layers },
  ];

  const professionalSkills = [
    { name: "Communication", icon: MessageSquare },
    { name: "Product Thinking", icon: Target },
    { name: "Team Collaboration", icon: Users },
  ];

  return (
    <section id="skills" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Ambient effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section title */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16 text-center"
          >
            <h2 className="text-5xl md:text-7xl font-orbitron font-black text-gradient mb-4">
              SKILL_MATRIX
            </h2>
            <div className="h-1 w-32 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          </motion.div>

          {/* Technical Skills */}
          <div className="mb-16">
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-2xl md:text-3xl font-orbitron font-bold text-primary mb-8"
            >
              TECHNICAL_CAPABILITIES
            </motion.h3>

            <div className="grid md:grid-cols-2 gap-6">
              {technicalSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="group holographic-card p-6 rounded-xl cursor-pointer relative overflow-hidden"
                >
                  {/* Hover scan effect */}
                  <motion.div
                    className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-primary/20 to-transparent"
                    initial={{ y: "100%" }}
                    whileHover={{ y: "0%" }}
                    transition={{ duration: 0.3 }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <skill.icon className="w-6 h-6 text-primary" />
                        <span className="font-orbitron font-bold text-foreground">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-primary font-orbitron text-sm">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="relative h-2 bg-muted/30 rounded-full overflow-hidden">
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-secondary rounded-full"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.7 + index * 0.1 }}
                      />
                      <motion.div
                        className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-transparent via-white/50 to-transparent"
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                          delay: index * 0.2,
                        }}
                      />
                    </div>
                  </div>

                  {/* Corner indicators */}
                  <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Professional Skills */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="text-2xl md:text-3xl font-orbitron font-bold text-secondary mb-8"
            >
              PROFESSIONAL_ATTRIBUTES
            </motion.h3>

            <div className="grid md:grid-cols-3 gap-6">
              {professionalSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  whileHover={{ y: -10, rotateZ: 2 }}
                  transition={{ duration: 0.5, delay: 1.3 + index * 0.1 }}
                  className="holographic-card p-8 rounded-xl text-center group cursor-pointer"
                >
                  <motion.div
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center border border-secondary/30"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.8 }}
                  >
                    <skill.icon className="w-8 h-8 text-secondary" />
                  </motion.div>
                  <h4 className="font-orbitron font-bold text-foreground text-lg">
                    {skill.name}
                  </h4>
                  
                  {/* Status indicator */}
                  <motion.div
                    className="mt-4 flex items-center justify-center gap-2"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-2 h-2 bg-secondary rounded-full" />
                    <span className="text-xs text-muted-foreground font-orbitron">
                      OPTIMIZED
                    </span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
