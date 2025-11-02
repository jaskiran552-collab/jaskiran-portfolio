import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

// ✅ Step 1: Place your "standard.jpg" inside the /public folder
// Example path: your-project/public/standard.jpg
const placeholder = "/standard.jpg";

const projects = [
  {
    title: "Crop Disease Detection (CNN Model)",
    description:
      "A deep learning–based web app using Convolutional Neural Networks to detect crop diseases from leaf images — built with React, Flask, and TensorFlow backend integration.",
    revealImage:
      "https://images.unsplash.com/photo-1590490360182-8b7da4b25b4a?auto=format&fit=crop&w=900&q=60",
  },
  {
    title: "E-Commerce Store",
    description:
      "A full-stack online shopping experience built with React, Context API, and Stripe integration. Includes product search, dynamic filtering, and a responsive UI.",
    revealImage:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=60",
  },
  {
    title: "Portfolio Website",
    description:
      "My personal animated portfolio designed using React, Vite, and Tailwind CSS with custom Framer Motion animations and smooth scroll transitions.",
    revealImage:
      "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=900&q=60",
  },
  {
    title: "Spotify Clone",
    description:
      "A modern Spotify-style music streaming interface with real API data, animated controls, and synchronized album playback experience.",
    revealImage:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=60",
  },
  {
    title: "MovieFinder App",
    description:
      "A React app that fetches real-time movie data from TMDB API — includes search, genre filtering, and detailed preview pages with dynamic routing.",
    revealImage:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=60",
  },
  {
    title: "Book Explorer",
    description:
      "A React-based book discovery app fetching data from the Google Books API, showing trending, new releases, and category-wise book previews.",
    revealImage:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=60",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* ✨ Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Projects I’ve{" "}
            <span className="bg-gradient-to-r from-fuchsia-500 via-purple-500 to-violet-500 bg-clip-text text-transparent">
              Built
            </span>{" "}
            💻
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hover to reveal the story behind every creation ✨
          </p>
        </motion.div>

        {/* 🧩 Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="relative overflow-hidden group shadow-card border-2 hover:border-primary transition-smooth cursor-pointer rounded-xl bg-background/70 backdrop-blur-md">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden rounded-t-xl">
                  {/* Standard placeholder (always visible until hover) */}
                  <motion.img
                    src={placeholder}
                    alt="Standard thumbnail"
                    className="absolute inset-0 w-full h-full object-cover"
                    whileHover={{
                      x: index % 2 === 0 ? "-100%" : "100%",
                    }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                  />

                  {/* Reveal Image */}
                  <motion.img
                    src={project.revealImage}
                    alt={`${project.title} preview`}
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ x: index % 2 === 0 ? "100%" : "-100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                  />
                </div>

                {/* Text Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-3 bg-gradient-to-r from-fuchsia-400 via-purple-400 to-violet-500 bg-clip-text text-transparent">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Gradient Glow Overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-violet-500 transition-all duration-700"></div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
