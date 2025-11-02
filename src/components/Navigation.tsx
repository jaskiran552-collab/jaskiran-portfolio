import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { motion, easeOut } from "framer-motion"; // ✅ Added easeOut import

const Navigation = () => {
  const { theme, toggleTheme } = useTheme();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  // ✅ Fixed easing type for Framer Motion
  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: easeOut },
    },
  };

  return (
    <motion.nav
      variants={navVariants}
      initial="hidden"
      animate="show"
      className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl border-b border-border/30 shadow-lg"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-extrabold bg-gradient-to-r from-fuchsia-500 via-purple-500 to-violet-400 bg-clip-text text-transparent"
          >
            JK
          </motion.h1>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-12">
            {[
              { id: "about", label: "About" },
              { id: "projects", label: "Projects" },
              { id: "skills", label: "Skills" },
              { id: "experience", label: "Experience" },
              { id: "resume", label: "Resume" },
              { id: "contact", label: "Contact" },
            ].map((link) => (
              <motion.button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
                className="relative text-lg font-medium text-foreground transition-all duration-300 group"
              >
                {link.label}
                {/* Hover underline animation */}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-fuchsia-500 to-purple-500 transition-all duration-500 group-hover:w-full"></span>
                {/* Subtle glow on hover */}
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-sm bg-fuchsia-500/20 transition-all duration-500"></span>
              </motion.button>
            ))}
          </div>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full hover:bg-gradient-to-r from-fuchsia-500/20 to-purple-500/20 transition-all duration-500"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5 text-fuchsia-400" />
            ) : (
              <Sun className="h-5 w-5 text-yellow-400" />
            )}
          </Button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
