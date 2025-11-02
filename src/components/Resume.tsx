import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const Resume = () => {
  const [open, setOpen] = useState(false);
  const [clearing, setClearing] = useState(false);

  const handleOpen = () => {
    setClearing(true);
    setTimeout(() => {
      setOpen(true);
      setClearing(false);
    }, 1800); // wait for the drift-out animation to finish
  };

  return (
    <section
      id="resume"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-purple-950/25 to-background"
    >
      {/* Infinite scrolling background */}
      <div className="absolute inset-0 overflow-hidden select-none pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={
              clearing
                ? {
                    x: i % 2 === 0 ? "-60vw" : "60vw",
                    opacity: 0,
                    filter: "blur(8px)",
                  }
                : {
                    x: i % 2 === 0 ? ["0%", "-30%"] : ["-30%", "0%"],
                    opacity: [0.12, 0.16, 0.12],
                  }
            }
            transition={{
              duration: clearing ? 1.6 : 40, // very slow and smooth looping
              repeat: clearing ? 0 : Infinity,
              repeatType: "loop",
              ease: clearing ? "easeInOut" : "linear",
            }}
            className={`flex whitespace-nowrap text-[5rem] md:text-[7rem] font-extrabold uppercase tracking-tighter ${
              i % 3 === 0
                ? "text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-pink-500"
                : i % 3 === 1
                ? "text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-500 to-indigo-400"
                : "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-fuchsia-500"
            } opacity-[0.12]`}
            style={{
              top: `${i * 12.5}%`,
              position: "absolute",
            }}
          >
            {"JASKIRAN KAUR ".repeat(25)}
          </motion.div>
        ))}
      </div>

      {/* Center CTA */}
      {!open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="z-10 flex flex-col items-center text-center"
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-violet-500 drop-shadow-[0_0_12px_hsl(260,60%,60%)] mb-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            My Resume
          </motion.h2>

          <Button
            size="lg"
            onClick={handleOpen}
            className="gradient-primary text-lg px-10 shadow-card hover:opacity-90 transition-smooth hover:scale-105"
          >
            Open Resume
          </Button>
        </motion.div>
      )}

      {/* Resume Display */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="resume"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center z-20"
          >
            {/* Close Button */}
            <Button
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 bg-transparent hover:bg-fuchsia-600/20 rounded-full transition-all duration-300"
            >
              <X className="w-6 h-6 text-fuchsia-400" />
            </Button>

            {/* Resume */}
            <motion.div
              initial={{ y: 60, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="w-full max-w-5xl h-[90vh] border-2 border-border shadow-card rounded-xl overflow-hidden"
            >
              <iframe
                src="/Jaskiran_Kaur_Resume.pdf#toolbar=0&navpanes=0&scrollbar=0"
                className="w-full h-full"
                title="Jaskiran Kaur Resume"
              ></iframe>
            </motion.div>

            <a
              href="/Jaskiran_Kaur_Resume.pdf"
              download="Jaskiran_Kaur_Resume.pdf"
              className="mt-8"
            >
              <Button className="gradient-accent flex items-center gap-2 hover:scale-105 transition-transform duration-300">
                <Download className="w-5 h-5" /> Download Resume
              </Button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Resume;
