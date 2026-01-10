import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      title: "EVENTOS",
      subtitle: "Event Organizer Platform",
      description: "Stylish event management frontend with interactive UI, modern design patterns, and seamless user experience.",
      tags: ["Frontend", "React", "UI/UX"],
      gradient: "from-primary/80 to-secondary/80",
    },
    {
      title: "Healthcare Chatbot",
      subtitle: "AI Medical Assistant",
      description: "AI-driven conversational medical assistant leveraging natural language processing for patient interaction.",
      tags: ["AI/ML", "NLP", "Healthcare"],
      gradient: "from-secondary/80 to-primary/80",
    },
    {
      title: "Deep Face Detector",
      subtitle: "Face Recognition System",
      description: "Advanced deep learning face recognition project using convolutional neural networks for accurate detection.",
      tags: ["Deep Learning", "Computer Vision", "Python"],
      gradient: "from-primary/80 to-purple-500/80",
    },
    {
      title: "Plagiarism Detector",
      subtitle: "Text Analysis Tool",
      description: "Intelligent text analysis system with backend integration for detecting content similarity and originality.",
      tags: ["NLP", "Backend", "Analysis"],
      gradient: "from-purple-500/80 to-secondary/80",
    },
    {
      title: "Knight's Vision",
      subtitle: "Filmmaker Platform",
      description: "Concept platform designed for filmmakers to collaborate, share, and bring creative visions to life.",
      tags: ["Concept", "Creative Tech", "Platform"],
      gradient: "from-secondary/80 to-pink-500/80",
    },
    {
      title: "Dragon AI",
      subtitle: "Creative Planning Assistant",
      description: "AI planning assistant built for creators and film professionals to streamline production workflows.",
      tags: ["AI", "Planning", "Creative Tools"],
      gradient: "from-pink-500/80 to-primary/80",
    },
  ];

  return (
    <section id="projects" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background grid effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          {/* Section title */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16 text-center"
          >
            <h2 className="text-5xl md:text-7xl font-orbitron font-black text-gradient mb-4">
              PROJECT_ARCHIVE
            </h2>
            <p className="text-xl text-muted-foreground font-space-grotesk">
              Featured work and experimental systems
            </p>
            <div className="h-1 w-32 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mt-4" />
          </motion.div>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="group relative"
              >
                <motion.div
                  className="holographic-card rounded-2xl overflow-hidden h-full cursor-pointer"
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Poster-style header */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
                      animate={{
                        scale: hoveredIndex === index ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.4 }}
                    />
                    
                    {/* Scan line effect */}
                    {hoveredIndex === index && (
                      <motion.div
                        className="absolute inset-x-0 h-px bg-white/50"
                        initial={{ y: 0 }}
                        animate={{ y: "192px" }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                    )}

                    {/* Corner brackets */}
                    <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-white/50" />
                    <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-white/50" />
                    <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-white/50" />
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-white/50" />

                    {/* Title overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <h3 className="text-3xl font-orbitron font-black text-white drop-shadow-lg">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <p className="text-sm text-primary font-orbitron tracking-wider mb-2">
                        {project.subtitle}
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-xs font-orbitron text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <motion.div
                      className="flex gap-3 pt-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary/20 hover:bg-primary/30 border border-primary/50 rounded-lg text-primary text-sm font-orbitron transition-colors">
                        <ExternalLink className="w-4 h-4" />
                        VIEW
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-secondary/20 hover:bg-secondary/30 border border-secondary/50 rounded-lg text-secondary text-sm font-orbitron transition-colors">
                        <Github className="w-4 h-4" />
                        CODE
                      </button>
                    </motion.div>
                  </div>

                  {/* Status indicator */}
                  <motion.div
                    className="absolute top-4 right-4 flex items-center gap-2 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full"
                    animate={{ opacity: hoveredIndex === index ? 0 : 1 }}
                  >
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <span className="text-xs text-primary font-orbitron">ACTIVE</span>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
