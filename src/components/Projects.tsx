import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "Spotify Clone",
      description: "A fully responsive music streaming app built with React, featuring playlist management and real-time audio controls.",
      tech: ["React", "Context API", "Tailwind CSS"],
      github: "#",
      demo: "#",
      gradient: "from-green-400 to-emerald-600",
    },
    {
      title: "3D Portfolio",
      description: "An interactive 3D portfolio website using Three.js and React, showcasing creative web development skills.",
      tech: ["React", "Three.js", "Framer Motion"],
      github: "#",
      demo: "#",
      gradient: "from-purple-400 to-pink-600",
    },
    {
      title: "Lyric Finder App",
      description: "Search and discover song lyrics with a clean UI. Features real-time search and artist information integration.",
      tech: ["React", "REST API", "useState"],
      github: "#",
      demo: "#",
      gradient: "from-blue-400 to-cyan-600",
    },
    {
      title: "Task Manager Pro",
      description: "A productivity app with drag-and-drop functionality, categories, and priority management for efficient task tracking.",
      tech: ["React", "useRef", "Local Storage"],
      github: "#",
      demo: "#",
      gradient: "from-orange-400 to-red-600",
    },
    {
      title: "Weather Dashboard",
      description: "Real-time weather application with location-based forecasts, interactive maps, and beautiful data visualizations.",
      tech: ["React", "Weather API", "Charts.js"],
      github: "#",
      demo: "#",
      gradient: "from-teal-400 to-blue-600",
    },
    {
      title: "E-Commerce Store",
      description: "Modern shopping platform with cart functionality, product filters, and smooth checkout experience.",
      tech: ["React", "Context API", "Stripe"],
      github: "#",
      demo: "#",
      gradient: "from-pink-400 to-rose-600",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Projects I've <span className="gradient-primary bg-clip-text text-transparent">Built</span> 💻
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of my recent work and side projects showcasing various skills and technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden shadow-card border-2 hover:border-primary transition-smooth group h-full flex flex-col">
                <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                  <motion.div
                    className="absolute inset-0 bg-black/20"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="text-white text-6xl opacity-50"
                    >
                      💻
                    </motion.div>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-smooth">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 gradient-primary hover:opacity-90 transition-smooth"
                      asChild
                    >
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
