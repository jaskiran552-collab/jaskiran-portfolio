import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const Skills = () => {
  const skills = [
    { name: "React.js", level: 90, icon: "⚛️" },
    { name: "JavaScript (ES6+)", level: 85, icon: "🟨" },
    { name: "Tailwind CSS", level: 88, icon: "🎨" },
    { name: "Git & GitHub", level: 80, icon: "📦" },
    { name: "Context API", level: 82, icon: "🔄" },
    { name: "useState/useRef", level: 85, icon: "🪝" },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-primary bg-clip-text text-transparent">Skills</span> 🚀
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 shadow-card border-2 hover:border-primary transition-smooth">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{skill.icon}</span>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{skill.name}</h3>
                    </div>
                    <span className="text-primary font-bold">{skill.level}%</span>
                  </div>
                  <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                      className="absolute inset-y-0 left-0 gradient-primary rounded-full"
                    />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12"
          >
            <Card className="p-8 shadow-card border-2 border-primary/50 bg-gradient-to-br from-primary/5 to-accent/5">
              <h3 className="text-2xl font-bold mb-4 text-center">
                Always <span className="gradient-primary bg-clip-text text-transparent">Learning</span>
              </h3>
              <p className="text-muted-foreground text-center max-w-2xl mx-auto">
                I'm constantly exploring new technologies and best practices to stay current in the 
                ever-evolving world of web development. Currently diving deeper into TypeScript, 
                Next.js, and advanced React patterns.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
