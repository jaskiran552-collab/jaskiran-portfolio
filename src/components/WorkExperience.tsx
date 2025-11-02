import { motion, easeOut } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Card } from "@/components/ui/card";

const experiences = [
  {
    id: 1,
    role: "React.js Developer",
    company: "Accenture | Comcast XTO",
    period: "Dec 2024 – Present",
    description:
      "Working on dynamic React.js interfaces, optimizing UI performance, and building modular components for enterprise-scale web apps.",
  },
  {
    id: 2,
    role: "Frontend Intern",
    company: "Freelance / Personal Projects",
    period: "May 2024 – Nov 2024",
    description:
      "Developed responsive websites using Vite, Tailwind, and Framer Motion. Focused on modern animations and user-friendly interactions.",
  },
  {
    id: 3,
    role: "UI/UX Enthusiast",
    company: "Self-Learning Journey",
    period: "2023 – 2024",
    description:
      "Explored UI/UX principles, color theory, and accessibility to design visually appealing and intuitive user interfaces.",
  },
];

const WorkExperience = () => {
  // ✅ Fixed easing for Framer Motion (TypeScript-safe)
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: easeOut },
    },
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden z-20">
      <div className="container mx-auto px-4">
        {/* 🌟 Section Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work{" "}
            <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A quick look at my professional journey and growth 🚀
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Middle Line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            transition={{ duration: 1.5, ease: easeOut }}
            viewport={{ once: false, amount: 0.2 }}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-purple-500 via-violet-600 to-fuchsia-500 rounded-full"
          />

          {/* Experience Cards */}
          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={exp.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.3 }}
                className={`relative flex flex-col md:flex-row items-center mb-16 ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Connector dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 bg-purple-500 w-5 h-5 rounded-full border-4 border-background shadow-md shadow-fuchsia-400" />

                {/* Card Content */}
                <div
                  className={`md:w-1/2 ${
                    isLeft ? "md:pr-10" : "md:pl-10"
                  } w-full flex ${
                    isLeft
                      ? "justify-end md:text-right"
                      : "justify-start md:text-left"
                  }`}
                >
                  <Card className="p-6 bg-background/70 border border-purple-400/30 shadow-lg hover:shadow-purple-400/10 transition-all duration-500 w-[90%] md:w-[80%]">
                    <div className="flex items-center gap-2 mb-2 text-primary font-semibold">
                      <Briefcase className="w-5 h-5" />
                      {exp.role}
                    </div>
                    <h4 className="text-lg font-bold text-purple-400">
                      {exp.company}
                    </h4>
                    <p className="text-sm text-muted-foreground italic mb-2">
                      {exp.period}
                    </p>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </Card>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
