import { motion } from "framer-motion";
import { Code2, Sparkles, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const techStack = [
    { name: "React", icon: "⚛️" },
    { name: "JavaScript", icon: "🟨" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "Git", icon: "📦" },
    { name: "VS Code", icon: "💻" },
    { name: "Vite", icon: "⚡" },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-primary bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get to know more about my journey and what drives me as a developer
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 shadow-card border-2 hover:border-primary transition-smooth h-full">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                <Code2 className="text-primary" />
                My Journey
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I&apos;m a passionate React.js developer with a love for creating beautiful, intuitive user interfaces. 
                I specialize in building modern web applications using React, Vite, and Tailwind CSS, focusing on 
                clean code and exceptional user experiences.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My journey in web development has been driven by curiosity and a constant desire to learn. 
                I believe in writing clean, maintainable code and creating experiences that users love.
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 shadow-card border-2 hover:border-primary transition-smooth h-full">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="text-accent" />
                My Philosophy
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                "Code is poetry written in logic." I believe that great software is a blend of technical 
                excellence and creative thinking. Every project is an opportunity to learn something new 
                and push the boundaries of what's possible.
              </p>
              <div className="flex items-center gap-2 text-primary font-semibold">
                <Heart className="fill-current" />
                <span>Building with passion, one component at a time</span>
              </div>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          <h3 className="text-2xl font-semibold text-center mb-8">Tech Stack</h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Card className="p-4 shadow-card border-2 hover:border-primary transition-smooth cursor-pointer">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{tech.icon}</span>
                    <span className="font-semibold">{tech.name}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
