import { Heart } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
            © {new Date().getFullYear()} Jaskiran Kaur — Built with{" "}
            <Heart className="w-4 h-4 fill-primary text-primary inline animate-pulse" />
            using{" "}
            <span className="gradient-primary bg-clip-text text-transparent font-semibold">
              React.js & Tailwind CSS
            </span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
