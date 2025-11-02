import { motion } from "framer-motion";
import { Code2, Sparkles, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const techStack = [
    { name: "React", icon: "⚛️", color: "from-sky-400 to-blue-500" },
    { name: "JavaScript", icon: "🟨", color: "from-yellow-400 to-amber-500" },
    { name: "Tailwind CSS", icon: "🎨", color: "from-cyan-400 to-teal-500" },
    { name: "Git", icon: "📦", color: "from-orange-400 to-red-500" },
    { name: "VS Code", icon: "💻", color: "from-blue-400 to-indigo-500" },
    { name: "Vite", icon: "⚡", color: "from-purple-400 to-pink-500" },
  ];

  const EASING: [number, number, number, number] = [0.42, 0, 0.58, 1];
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.25 },
    },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASING },
    },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* 🌸 Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          exit="hidden"
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About{" "}
            <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My journey, philosophy, and the technologies I love working with ✨
          </p>
        </motion.div>

        {/* 💼 Journey & Philosophy Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          exit="hidden"
          viewport={{ once: false, amount: 0.3 }}
          className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto"
        >
          {/* My Journey */}
          <motion.div variants={fadeUp}>
            <Card className="p-8 shadow-card border-2 hover:border-primary transition-smooth h-full hover:shadow-lg hover:shadow-primary/10 duration-300">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                <Code2 className="text-primary" />
                My Journey
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I’m a passionate React.js developer who loves crafting beautiful,
                intuitive interfaces. My focus lies in React, Vite, and Tailwind —
                building sleek, performant apps with heart and precision.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My journey started with curiosity and grew into creativity. Every
                project teaches me something new — about design, users, and
                problem-solving.
              </p>
            </Card>
          </motion.div>

          {/* My Philosophy */}
          <motion.div variants={fadeUp}>
            <Card className="p-8 shadow-card border-2 hover:border-accent transition-smooth h-full hover:shadow-lg hover:shadow-accent/10 duration-300">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="text-accent" />
                My Philosophy
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                “Code is poetry written in logic.” For me, great software balances{" "}
                <strong>technical elegance</strong> and{" "}
                <strong>creative storytelling</strong> — merging structure with
                imagination.
              </p>
              <div className="flex items-center gap-2 text-primary font-semibold">
                <Heart className="fill-current" />
                <span>Building with passion, one component at a time.</span>
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* ⚙️ Tech Stack — Upgraded UI */}
        <motion.div
          initial="hidden"
          whileInView="show"
          exit="hidden"
          viewport={{ once: false, amount: 0.3 }}
          variants={container}
          className="mt-24 text-center"
        >
          <motion.h3
            variants={fadeUp}
            className="text-3xl font-semibold mb-12 bg-gradient-to-r from-fuchsia-400 via-purple-400 to-violet-500 bg-clip-text text-transparent"
          >
            Tech Stack
          </motion.h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 justify-items-center">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                variants={fadeUp}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  scale: 1.15,
                  rotate: 6,
                  y: -6,
                  transition: { type: "spring", stiffness: 180 },
                }}
                className={`relative group p-[1px] rounded-xl bg-gradient-to-br ${tech.color} shadow-md hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-500`}
              >
                <div className="bg-background rounded-xl p-5 flex flex-col items-center justify-center gap-2 w-[110px] h-[110px]">
                  <motion.span
                    className="text-4xl"
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 2 + index * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {tech.icon}
                  </motion.span>
                  <span className="font-semibold text-sm text-foreground">
                    {tech.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
